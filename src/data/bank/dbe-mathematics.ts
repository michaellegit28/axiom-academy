import { build, type Row } from './author';

/**
 * DBE NSC Mathematics practice: original questions written in the style of the
 * National Senior Certificate Mathematics papers (CAPS Grade 12 topics). They
 * are not copies of any past paper. Kept apart from the JAMB Gen Mocks, so they
 * do not count towards the JAMB blueprint.
 *
 * Row format: [id, topic, difficulty, prompt, [A, B, C, D], answerIndex, explanation]
 */
const ROWS: Row[] = [
  ['dbe-m-01', 'Exponents', 'medium', 'Simplify (3^(n+2) − 3^n) ÷ 3^(n+1).', ['8/3', '2', '3', '6'], 0, '3^(n+2) = 9 × 3^n, so the numerator is 9 × 3^n − 3^n = 8 × 3^n. Dividing by 3^(n+1) = 3 × 3^n leaves 8/3.'],
  ['dbe-m-02', 'Surds', 'medium', 'Simplify √72 − √18 + √8.', ['√62', '7√2', '3√2', '5√2'], 3, '√72 = 6√2, √18 = 3√2 and √8 = 2√2. So 6√2 − 3√2 + 2√2 = 5√2. Surds can only be combined after each is simplified, so √72 − √18 + √8 is not √62.'],
  ['dbe-m-03', 'Quadratic equations', 'medium', 'Solve x² − 4x − 12 = 0.', ['x = 6 or x = 2', 'x = −6 or x = −2', 'x = 6 or x = −2', 'x = −6 or x = 2'], 2, 'Factorise: (x − 6)(x + 2) = 0. Check: x² + 2x − 6x − 12 = x² − 4x − 12. So x = 6 or x = −2.'],
  ['dbe-m-04', 'Quadratic equations', 'hard', 'Solve 2x² − 3x − 1 = 0, giving exact answers.', ['x = (3 ± √11)/4', 'x = (3 ± √17)/4', 'x = (3 ± √17)/2', 'x = (−3 ± √17)/4'], 1, 'Here a = 2, b = −3 and c = −1. The discriminant is b² − 4ac = 9 + 8 = 17. Then x = (3 ± √17)/(2a) = (3 ± √17)/4.'],
  ['dbe-m-05', 'Inequalities', 'medium', 'For which values of x is (x − 1)(x + 4) ≤ 0?', ['−4 ≤ x ≤ 1', 'x ≤ −4 or x ≥ 1', '−1 ≤ x ≤ 4', '1 ≤ x ≤ 4'], 0, 'The critical values are x = 1 and x = −4. The graph of y = (x − 1)(x + 4) is an upward parabola, so it is at or below zero between the roots, inclusive.'],
  ['dbe-m-06', 'Straight lines', 'medium', 'Find the equation of the line through (2, −1) that is perpendicular to y = ½x + 4.', ['y = 2x − 5', 'y = −½x', 'y = ½x − 2', 'y = −2x + 3'], 3, 'The given gradient is ½, so the perpendicular gradient is −2. Then y + 1 = −2(x − 2), which gives y = −2x + 3. Check: at x = 2, y = −1.'],
  ['dbe-m-07', 'Functions', 'medium', 'Let f(x) = 6/(x + 2) − 1. For what value of x is f(x) = 0?', ['x = −2', 'x = 8', 'x = 4', 'x = 6'], 2, 'Set 6/(x + 2) = 1, so x + 2 = 6 and x = 4. The value x = −2 is the vertical asymptote, where f is undefined, not where it is zero.'],
  ['dbe-m-08', 'Exponential equations', 'medium', 'Solve 2^(x+1) = 32.', ['x = 16', 'x = 4', 'x = 5', 'x = 3'], 1, 'Write 32 = 2⁵. Then x + 1 = 5, so x = 4. Check: 2⁵ = 32.'],
  ['dbe-m-09', 'Finance', 'medium', 'R10 000 is invested at 8% per year, compounded annually. What is its value after 3 years?', ['R12 597.12', 'R12 400.00', 'R13 310.00', 'R11 664.00'], 0, 'A = 10 000(1.08)³ = 10 000 × 1.259712 = R12 597.12. Simple interest would give R12 400.00, and 1.10³ would give R13 310.00, which uses the wrong rate.'],
  ['dbe-m-10', 'Finance', 'hard', 'A car worth R250 000 depreciates by 15% per year on the reducing balance. What is its value after 2 years?', ['R212 500', 'R175 000', 'R187 500', 'R180 625'], 3, 'Each year the value is multiplied by 0.85. After 2 years: 250 000 × 0.85² = 250 000 × 0.7225 = R180 625. The value R212 500 is after one year only.'],
  ['dbe-m-11', 'Number patterns', 'hard', 'The sum of the first n terms of a sequence is Sₙ = 3n² − n. Find the 10th term.', ['63', '53', '56', '59'], 2, 'Tₙ = Sₙ − Sₙ₋₁. Sₙ₋₁ = 3n² − 7n + 4, so Tₙ = 6n − 4. Then T₁₀ = 60 − 4 = 56.'],
  ['dbe-m-12', 'Geometric sequences', 'medium', 'The 2nd term of a geometric sequence is 6 and the 4th term is 54. All terms are positive. Find the first term.', ['18', '2', '3', '6'], 1, 'ar = 6 and ar³ = 54. Dividing gives r² = 9, so r = 3 because the terms are positive. Then a = 6 ÷ 3 = 2.'],
  ['dbe-m-13', 'Differential calculus', 'medium', 'Given f(x) = x³ − 3x² − 9x + 5, find the value of x for which f′(x) = 0 and x < 0.', ['x = −1', 'x = 3', 'x = 1', 'x = −3'], 0, 'f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1). The roots are 3 and −1. Only x = −1 is negative.'],
  ['dbe-m-14', 'Differential calculus', 'medium', 'Find the gradient of the curve y = 2x³ − 4x at x = 2.', ['16', '24', '12', '20'], 3, 'dy/dx = 6x² − 4. At x = 2, the gradient is 6(4) − 4 = 20.'],
  ['dbe-m-15', 'Trigonometry', 'hard', 'Given cos θ = −5/13 and sin θ < 0, find tan θ.', ['5/12', '−5/12', '12/5', '−12/5'], 2, 'Both sin θ and cos θ are negative, so θ is in the third quadrant. With hypotenuse 13 and adjacent side −5, the opposite side is −12. Then tan θ = (−12)/(−5) = 12/5.'],
  ['dbe-m-16', 'Trigonometry', 'medium', 'Evaluate sin 150° + cos 210°.', ['−(1 + √3)/2', '(1 − √3)/2', '(1 + √3)/2', '(√3 − 1)/2'], 1, 'sin 150° = sin 30° = ½. cos 210° = −cos 30° = −√3/2. The sum is ½ − √3/2 = (1 − √3)/2.'],
  ['dbe-m-17', 'Trigonometry', 'medium', 'Solve 2 sin x − 1 = 0 for 0° ≤ x ≤ 360°.', ['x = 30° or x = 150°', 'x = 30° or x = 330°', 'x = 60° or x = 120°', 'x = 150° or x = 210°'], 0, 'sin x = ½. Sine is positive in the first and second quadrants, so x = 30° or x = 150°.'],
  ['dbe-m-18', 'Euclidean geometry', 'medium', 'In triangle ABC, DE is parallel to BC, with D on AB and E on AC. AD = 3, DB = 6 and AE = 4. Find EC.', ['4.5', '6', '12', '8'], 3, 'Since DE ∥ BC, the sides are in proportion: AD/DB = AE/EC. So 3/6 = 4/EC, which gives EC = 8.'],
  ['dbe-m-19', 'Analytical geometry', 'hard', 'Find the y-coordinates where the circle (x − 2)² + (y + 3)² = 25 cuts the y-axis.', ['y = −3 ± √29', 'y = −3 ± 5', 'y = −3 ± √21', 'y = 3 ± √21'], 2, 'On the y-axis, x = 0. Then 4 + (y + 3)² = 25, so (y + 3)² = 21 and y = −3 ± √21.'],
  ['dbe-m-20', 'Analytical geometry', 'medium', 'Find the distance between A(−1, 2) and B(5, −6).', ['√28', '10', '14', '2√7'], 1, 'The horizontal difference is 6 and the vertical difference is −8. The distance is √(6² + 8²) = √100 = 10.'],
  ['dbe-m-21', 'Probability', 'hard', 'A bag contains 3 red, 2 blue and 5 green balls. Two balls are drawn at random, one after the other, without replacement. What is the probability that both are green?', ['2/9', '1/4', '5/18', '4/25'], 0, 'The first ball is green with probability 5/10 and the second with probability 4/9. The product is 20/90 = 2/9. With replacement the answer would be (½)(½) = 1/4, which is not correct here.'],
  ['dbe-m-22', 'Statistics', 'medium', 'Find the interquartile range of 2, 4, 6, 8, 10, 12, 14, 16.', ['6', '10', '12', '8'], 3, 'The lower half is 2, 4, 6, 8, so Q1 = 5. The upper half is 10, 12, 14, 16, so Q3 = 13. The interquartile range is 13 − 5 = 8.'],
  ['dbe-m-23', 'Statistics', 'medium', 'The mean of 4, 7, 9, 10 and x is 8. Find x.', ['12', '9', '10', '8'], 2, 'The total must be 5 × 8 = 40. Since 4 + 7 + 9 + 10 = 30, x = 10.'],
  ['dbe-m-24', 'Functions', 'medium', 'Find the minimum value of f(x) = x² − 4x + 3.', ['−4', '−1', '1', '3'], 1, 'Complete the square: x² − 4x + 3 = (x − 2)² − 1. The minimum is −1, at x = 2. The value 3 is f(0), the y-intercept.'],
];

export const DBE_MATHEMATICS_QUESTIONS = build('mathematics', ROWS);
