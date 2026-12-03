import { describe, expect, it } from 'vitest';
import { CalcError, evaluate, formatResult } from './calc';

describe('evaluate: arithmetic', () => {
  it('respects operator precedence and brackets', () => {
    expect(evaluate('2+3*4')).toBe(14);
    expect(evaluate('(2+3)*4')).toBe(20);
    expect(evaluate('10-4-3')).toBe(3);
    expect(evaluate('8/4/2')).toBe(1);
  });

  it('handles powers, right-associatively', () => {
    expect(evaluate('2^3^2')).toBe(512);
    expect(evaluate('-2^2')).toBe(-4);
  });

  it('handles unary minus and percentages', () => {
    expect(evaluate('-5+2')).toBe(-3);
    expect(evaluate('50%')).toBe(0.5);
  });

  it('supports factorials and implicit multiplication', () => {
    expect(evaluate('5!')).toBe(120);
    expect(evaluate('2pi')).toBeCloseTo(2 * Math.PI);
    expect(evaluate('3(4+1)')).toBe(15);
  });

  it('accepts the display symbols × ÷ −', () => {
    expect(evaluate('6×7')).toBe(42);
    expect(evaluate('9÷3')).toBe(3);
    expect(evaluate('5−8')).toBe(-3);
  });
});

describe('evaluate: functions and angle mode', () => {
  it('uses degrees for trigonometry by default', () => {
    expect(evaluate('sin(30)')).toBeCloseTo(0.5);
    expect(evaluate('cos(60)')).toBeCloseTo(0.5);
    expect(evaluate('tan(45)')).toBeCloseTo(1);
  });

  it('uses radians when asked', () => {
    expect(evaluate('sin(pi/2)', 'rad')).toBeCloseTo(1);
  });

  it('returns inverse trigonometric results in the chosen unit', () => {
    expect(evaluate('asin(1)')).toBeCloseTo(90);
    expect(evaluate('acos(1)', 'rad')).toBeCloseTo(0);
  });

  it('computes logs and roots', () => {
    expect(evaluate('log(1000)')).toBeCloseTo(3);
    expect(evaluate('ln(e)')).toBeCloseTo(1);
    expect(evaluate('sqrt(144)')).toBe(12);
    expect(evaluate('abs(-7)')).toBe(7);
  });
});

describe('evaluate: errors', () => {
  it.each([
    ['1/0', /divide by zero/i],
    ['', /nothing to calculate/i],
    ['(2+3', /closing bracket/i],
    ['2+3)', /brackets/i],
    ['2+', /ends too early/i],
    ['foo(2)', /unknown word/i],
    ['sin 30', /needs brackets/i],
    ['2 & 3', /unknown symbol/i],
    ['(-1)!', /factorial/i],
    ['sqrt(-1)', /undefined/i],
  ])('rejects %s with a readable message', (input, message) => {
    expect(() => evaluate(input)).toThrow(CalcError);
    expect(() => evaluate(input)).toThrow(message);
  });

  it('never executes code: script-like input is just an error', () => {
    expect(() => evaluate('alert(1)')).toThrow(CalcError);
    expect(() => evaluate('process.exit()')).toThrow(CalcError);
  });
});

describe('formatResult', () => {
  it('drops floating point noise', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3');
    expect(formatResult(1 / 3)).toBe('0.3333333333');
  });

  it('uses exponent form for very large or small values', () => {
    expect(formatResult(1e15)).toBe('1e+15');
    expect(formatResult(0.0000001)).toBe('1e-7');
  });

  it('shows whole numbers without decimals', () => {
    expect(formatResult(42)).toBe('42');
    expect(formatResult(-0)).toBe('0');
  });
});
