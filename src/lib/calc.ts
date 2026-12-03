/**
 * A small, safe expression evaluator for the on-screen calculator. It never
 * uses `eval` or `Function`: input is tokenised and parsed by a recursive
 * descent parser, so a malformed or hostile string can only produce an error.
 *
 * Grammar (lowest to highest precedence):
 *   expr    := term (('+' | '-') term)*
 *   term    := unary (('*' | '/' | implicit) unary)*
 *   unary   := ('-' | '+') unary | power
 *   power   := postfix ('^' unary)?          (right-associative)
 *   postfix := primary ('!' | '%')*
 *   primary := number | constant | func '(' expr ')' | '(' expr ')'
 *
 * Trigonometry uses degrees unless `angle` is 'rad'.
 */

export type AngleMode = 'deg' | 'rad';

type Operator = '+' | '-' | '*' | '/' | '^' | '!' | '%' | '(' | ')';

type Token = { kind: 'num'; value: number } | { kind: 'id'; name: string } | { kind: 'op'; op: Operator };

const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E };

const FUNCTIONS: Record<string, (x: number, angle: AngleMode) => number> = {
  sin: (x, a) => Math.sin(toRad(x, a)),
  cos: (x, a) => Math.cos(toRad(x, a)),
  tan: (x, a) => Math.tan(toRad(x, a)),
  asin: (x, a) => fromRad(Math.asin(x), a),
  acos: (x, a) => fromRad(Math.acos(x), a),
  atan: (x, a) => fromRad(Math.atan(x), a),
  log: (x) => Math.log10(x),
  ln: (x) => Math.log(x),
  sqrt: (x) => Math.sqrt(x),
  abs: (x) => Math.abs(x),
};

function toRad(x: number, angle: AngleMode): number {
  return angle === 'deg' ? (x * Math.PI) / 180 : x;
}

function fromRad(x: number, angle: AngleMode): number {
  return angle === 'deg' ? (x * 180) / Math.PI : x;
}

export class CalcError extends Error {}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input.charAt(i);
    if (/\s/.test(ch)) {
      i += 1;
    } else if (/[0-9.]/.test(ch)) {
      const match = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(input.slice(i));
      if (!match) throw new CalcError('Check the number');
      tokens.push({ kind: 'num', value: Number(match[0]) });
      i += match[0].length;
    } else if (/[a-zA-Z]/.test(ch)) {
      const match = /^[a-zA-Z]+/.exec(input.slice(i));
      const name = match ? match[0].toLowerCase() : '';
      tokens.push({ kind: 'id', name });
      i += name.length;
    } else if ('+-*/^!%()'.includes(ch)) {
      tokens.push({ kind: 'op', op: ch as Operator });
      i += 1;
    } else if (ch === '×') {
      tokens.push({ kind: 'op', op: '*' });
      i += 1;
    } else if (ch === '÷') {
      tokens.push({ kind: 'op', op: '/' });
      i += 1;
    } else if (ch === '−') {
      tokens.push({ kind: 'op', op: '-' });
      i += 1;
    } else {
      throw new CalcError(`Unknown symbol “${ch}”`);
    }
  }
  return tokens;
}

class Parser {
  private pos = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly angle: AngleMode,
  ) {}

  parse(): number {
    if (this.tokens.length === 0) throw new CalcError('Nothing to calculate');
    const value = this.expr();
    if (this.pos < this.tokens.length) throw new CalcError('Check the brackets');
    return value;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private isOp(op: string): boolean {
    const t = this.peek();
    return t?.kind === 'op' && t.op === op;
  }

  private expr(): number {
    let value = this.term();
    while (this.isOp('+') || this.isOp('-')) {
      const op = (this.tokens[this.pos++] as { op: string }).op;
      const right = this.term();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }

  private term(): number {
    let value = this.unary();
    for (;;) {
      if (this.isOp('*') || this.isOp('/')) {
        const op = (this.tokens[this.pos++] as { op: string }).op;
        const right = this.unary();
        if (op === '/' && right === 0) throw new CalcError('Cannot divide by zero');
        value = op === '*' ? value * right : value / right;
      } else if (this.startsPrimary()) {
        // Implicit multiplication, e.g. 2π or 3(4 + 1).
        value *= this.unary();
      } else {
        return value;
      }
    }
  }

  private startsPrimary(): boolean {
    const t = this.peek();
    return t !== undefined && (t.kind === 'num' || t.kind === 'id' || (t.kind === 'op' && t.op === '('));
  }

  private unary(): number {
    if (this.isOp('-')) {
      this.pos += 1;
      return -this.unary();
    }
    if (this.isOp('+')) {
      this.pos += 1;
      return this.unary();
    }
    return this.power();
  }

  private power(): number {
    const base = this.postfix();
    if (this.isOp('^')) {
      this.pos += 1;
      return Math.pow(base, this.unary());
    }
    return base;
  }

  private postfix(): number {
    let value = this.primary();
    for (;;) {
      if (this.isOp('!')) {
        this.pos += 1;
        value = factorial(value);
      } else if (this.isOp('%')) {
        this.pos += 1;
        value /= 100;
      } else {
        return value;
      }
    }
  }

  private primary(): number {
    const t = this.peek();
    if (!t) throw new CalcError('The expression ends too early');

    if (t.kind === 'num') {
      this.pos += 1;
      return t.value;
    }

    if (t.kind === 'id') {
      this.pos += 1;
      if (t.name in CONSTANTS) return CONSTANTS[t.name] as number;
      const fn = FUNCTIONS[t.name];
      if (!fn) throw new CalcError(`Unknown word “${t.name}”`);
      if (!this.isOp('(')) throw new CalcError(`${t.name} needs brackets`);
      this.pos += 1;
      const arg = this.expr();
      this.expect(')');
      return fn(arg, this.angle);
    }

    if (this.isOp('(')) {
      this.pos += 1;
      const value = this.expr();
      this.expect(')');
      return value;
    }

    throw new CalcError('Check the expression');
  }

  private expect(op: ')'): void {
    if (!this.isOp(op)) throw new CalcError('Missing closing bracket');
    this.pos += 1;
  }
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new CalcError('Factorial needs a whole number from 0 to 170');
  let result = 1;
  for (let i = 2; i <= n; i += 1) result *= i;
  return result;
}

/** Evaluates an expression. Throws `CalcError` with a learner-friendly message. */
export function evaluate(input: string, angle: AngleMode = 'deg'): number {
  const value = new Parser(tokenize(input), angle).parse();
  if (!Number.isFinite(value)) throw new CalcError('The result is too large or undefined');
  return value;
}

/** Formats a result to at most 10 significant digits, without trailing zeros. */
export function formatResult(value: number): string {
  if (Object.is(value, -0)) return '0';
  const rounded = Number(value.toPrecision(10));
  if (Math.abs(rounded) >= 1e12 || (Math.abs(rounded) < 1e-6 && rounded !== 0)) {
    return rounded.toExponential(6).replace(/\.?0+e/, 'e');
  }
  return String(rounded);
}
