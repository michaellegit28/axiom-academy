import { build, type Row } from './author';

/**
 * Mathematics, Gen Mock 2 of 5: 40 hard questions. Distractors are the answers
 * that follow from a common slip. Answer letters are spread evenly by the
 * build check, so the correct option is not always the same letter.
 */
const ROWS: Row[] = [
  ['mth-m2-01', 'Indices', 'hard', 'Solve for x: 3^x × 9^(x−1) = 27.', ['x = 5/3', 'x = 2', 'x = 3/2', 'x = 4/3'], 0, 'Write 9 as 3², so 3^x × 3^(2x−2) = 3³. Adding powers gives 3x − 2 = 3, so x = 5/3.'],
  ['mth-m2-02', 'Logarithms', 'hard', 'Solve log₂(x + 3) − log₂(x − 1) = 2.', ['x = 2', 'x = 7/3', 'x = 5/2', 'x = 3'], 1, 'The left side is log₂[(x + 3)/(x − 1)], so (x + 3)/(x − 1) = 4. Then x + 3 = 4x − 4, giving 3x = 7 and x = 7/3, which is greater than 1 as required.'],
  ['mth-m2-03', 'Surds', 'hard', 'Simplify √48 − √27 + √12.', ['√3', '5√3', '3√3', '7√3'], 2, '√48 = 4√3, √27 = 3√3 and √12 = 2√3. So 4√3 − 3√3 + 2√3 = 3√3.'],
  ['mth-m2-04', 'Quadratics', 'hard', 'Solve 2x² − 7x + 3 = 0.', ['x = −3 or x = −1/2', 'x = 3 or x = 2', 'x = 7 or x = 3/2', 'x = 3 or x = 1/2'], 3, 'The discriminant is 49 − 24 = 25. So x = (7 ± 5)/4, giving x = 3 or x = 1/2.'],
  ['mth-m2-05', 'Quadratics', 'hard', 'The roots of x² − 6x + k = 0 differ by 4. Find k.', ['k = 5', 'k = 8', 'k = 9', 'k = 3'], 0, 'The sum of the roots is 6 and their difference is 4, so the roots are 5 and 1. Their product gives k = 5.'],
  ['mth-m2-06', 'Algebra', 'hard', 'If x + 1/x = 3, find x³ + 1/x³.', ['24', '18', '27', '12'], 1, 'Cubing gives (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x). So 27 = S + 9, and S = 18.'],
  ['mth-m2-07', 'Inequalities', 'hard', 'Solve 2x² − x − 6 < 0.', ['x < −3/2 or x > 2', '−2 < x < 3/2', '−3/2 < x < 2', 'x > 2'], 2, 'Factorise as (2x + 3)(x − 2) < 0. The expression is negative between the roots, so −3/2 < x < 2.'],
  ['mth-m2-08', 'Sequences', 'hard', 'The 3rd term of an arithmetic progression is 11 and the 9th term is 35. Find the 20th term.', ['77', '83', '81', '79'], 3, 'Six steps of the common difference give 35 − 11 = 24, so d = 4. Then a = 3, and the 20th term is 3 + 19 × 4 = 79.'],
  ['mth-m2-09', 'Sequences', 'hard', 'A geometric progression has first term 4 and common ratio −3. Find the sum of its first six terms.', ['−728', '728', '−364', '−1456'], 0, 'S₆ = 4((−3)⁶ − 1)/(−3 − 1) = 4 × 728/(−4) = −728.'],
  ['mth-m2-10', 'Sequences', 'hard', 'The sum of the first n terms is Sₙ = n² + 2n. Find the 7th term.', ['13', '15', '17', '14'], 1, 'T₇ = S₇ − S₆ = (49 + 14) − (36 + 12) = 63 − 48 = 15.'],
  ['mth-m2-11', 'Trigonometry', 'hard', 'Given that sin θ = 3/5 and θ is acute, find tan θ.', ['4/3', '3/5', '3/4', '5/4'], 2, 'With the opposite side 3 and the hypotenuse 5, the adjacent side is 4. So tan θ = 3/4.'],
  ['mth-m2-12', 'Trigonometry', 'hard', 'How many solutions does 2cos²x − cos x − 1 = 0 have for 0° ≤ x ≤ 360°?', ['2', '3', '5', '4'], 3, 'Factorise as (2cos x + 1)(cos x − 1) = 0. Then cos x = 1 gives 0° and 360°, and cos x = −1/2 gives 120° and 240°. That is 4 solutions.'],
  ['mth-m2-13', 'Trigonometry', 'hard', 'In triangle ABC, a = 7, b = 8 and angle C = 60°. Find c².', ['57', '113', '15', '49'], 0, 'The cosine rule gives c² = 49 + 64 − 2 × 7 × 8 × ½ = 113 − 56 = 57.'],
  ['mth-m2-14', 'Probability', 'hard', 'Two fair dice are thrown. Find the probability that the sum is 7 or greater than 9.', ['1/6', '1/3', '5/12', '1/4'], 1, 'A sum of 7 has 6 outcomes and a sum of 10, 11 or 12 has 6 outcomes. The events cannot both happen, so the probability is 12/36 = 1/3.'],
  ['mth-m2-15', 'Probability', 'hard', 'A bag holds 4 red and 6 blue balls. Two are drawn without replacement. Find the probability that both are red.', ['4/25', '1/5', '2/15', '1/9'], 2, 'The probability is (4/10) × (3/9) = 12/90 = 2/15.'],
  ['mth-m2-16', 'Statistics', 'hard', 'The mean of five numbers is 12. When one number is removed, the mean of the other four is 10. What number was removed?', ['18', '22', '24', '20'], 3, 'The total of the five numbers is 60 and the total of the four is 40. So the removed number is 60 − 40 = 20.'],
  ['mth-m2-17', 'Statistics', 'hard', 'Find the median of 4, 9, 2, 7, 11 and 6.', ['6.5', '6', '7', '7.5'], 0, 'Sorted, the values are 2, 4, 6, 7, 9, 11. The median is the mean of the middle two values, (6 + 7)/2 = 6.5.'],
  ['mth-m2-18', 'Mensuration', 'hard', 'A cylinder has radius 7 cm and height 10 cm. Using π = 22/7, find its total surface area.', ['440 cm²', '748 cm²', '1028 cm²', '374 cm²'], 1, 'Total surface area = 2πr(r + h) = 2 × (22/7) × 7 × 17 = 748 cm².'],
  ['mth-m2-19', 'Mensuration', 'hard', 'A cone has base radius 6 cm and height 8 cm. Find its volume in terms of π.', ['288π cm³', '48π cm³', '96π cm³', '144π cm³'], 2, 'Volume = (1/3)πr²h = (1/3) × π × 36 × 8 = 96π cm³.'],
  ['mth-m2-20', 'Mensuration', 'hard', 'A sector of a circle of radius 14 cm has an angle of 60°. Find its arc length.', ['7π/3 cm', '28π/3 cm', '14π cm', '14π/3 cm'], 3, 'Arc length = (60/360) × 2π × 14 = (1/6) × 28π = 14π/3 cm.'],
  ['mth-m2-21', 'Coordinate geometry', 'hard', 'Find the line through (2, −3) that is perpendicular to 3x − 2y + 5 = 0.', ['2x + 3y + 5 = 0', '3x − 2y − 12 = 0', '2x − 3y − 13 = 0', '3x + 2y + 5 = 0'], 0, 'The given line has gradient 3/2, so the perpendicular has gradient −2/3. Through (2, −3): 3y + 9 = −2x + 4, which gives 2x + 3y + 5 = 0.'],
  ['mth-m2-22', 'Coordinate geometry', 'hard', 'Find the distance from the origin to the midpoint of P(−4, 6) and Q(8, −2).', ['4√2', '2√2', '√10', '2√5'], 1, 'The midpoint is (2, 2), and its distance from the origin is √(4 + 4) = 2√2.'],
  ['mth-m2-23', 'Differentiation', 'hard', 'Differentiate y = (3x² − 1)⁴ with respect to x.', ['4(3x² − 1)³', '12x(3x² − 1)³', '24x(3x² − 1)³', '24x(3x² − 1)⁴'], 2, 'By the chain rule, dy/dx = 4(3x² − 1)³ × 6x = 24x(3x² − 1)³.'],
  ['mth-m2-24', 'Turning points', 'hard', 'The curve y = x³ − 6x² + 9x + 1 has stationary points. Find the x-coordinate of the local maximum.', ['x = 3', 'x = 2', 'x = −1', 'x = 1'], 3, 'dy/dx = 3(x − 1)(x − 3) = 0 gives x = 1 or 3. The second derivative 6x − 12 is −6 at x = 1, so that point is the maximum.'],
  ['mth-m2-25', 'Variation', 'hard', 'y varies inversely as the square of x. When x = 2, y = 5. Find y when x = 5.', ['4/5', '2', '10', '1/5'], 0, 'y = k/x² gives k = 5 × 4 = 20. When x = 5, y = 20/25 = 4/5.'],
  ['mth-m2-26', 'Percentages', 'hard', 'A price rises by 20% and then falls by 20%. What is the net change?', ['no change', '4% decrease', '4% increase', '2% decrease'], 1, 'The overall multiplier is 1.2 × 0.8 = 0.96, a net fall of 4%.'],
  ['mth-m2-27', 'Percentages', 'hard', 'A book is reduced by 15% to ₦4,250. What was its original price?', ['₦5,250', '₦4,800', '₦5,000', '₦6,375'], 2, 'The reduced price is 85% of the original, so the original is 4250 ÷ 0.85 = ₦5,000.'],
  ['mth-m2-28', 'Number bases', 'hard', 'Multiply 1101₂ by 11₂ and give the product in base 2.', ['101011₂', '1000111₂', '100011₂', '100111₂'], 3, '1101₂ is 13 and 11₂ is 3, so the product is 39. In base 2, 39 = 32 + 4 + 2 + 1 = 100111₂.'],
  ['mth-m2-29', 'Number bases', 'hard', 'Express 2A₁₆ in base 8.', ['52₈', '42₈', '24₈', '101₈'], 0, '2A₁₆ = 2 × 16 + 10 = 42. In base 8, 42 = 5 × 8 + 2, which is 52₈.'],
  ['mth-m2-30', 'Matrices', 'hard', 'If A = [[2, 1], [3, 4]], find det(A²).', ['5', '25', '50', '13'], 1, 'det A = 8 − 3 = 5. Then det(A²) = (det A)² = 25.'],
  ['mth-m2-31', 'Matrices', 'hard', 'For what value of x is the matrix [[1, 2], [3, x]] singular?', ['x = −6', 'x = 2', 'x = 6', 'x = 3'], 2, 'A singular matrix has zero determinant. x − 6 = 0, so x = 6.'],
  ['mth-m2-32', 'Vectors', 'hard', 'Given a = 3i − 4j and b = i + 2j, find the magnitude of a + 2b.', ['√13', '7', '√29', '5'], 3, 'a + 2b = (3 + 2)i + (−4 + 4)j = 5i, so its magnitude is 5.'],
  ['mth-m2-33', 'Vectors', 'hard', 'Find the unit vector in the direction of 6i + 8j.', ['(3/5)i + (4/5)j', '(3/4)i + j', '(1/2)i + (2/3)j', '(6/5)i + (8/5)j'], 0, 'The magnitude is √(36 + 64) = 10, so the unit vector is (6i + 8j)/10 = (3/5)i + (4/5)j.'],
  ['mth-m2-34', 'Circle geometry', 'hard', 'A circle has centre (2, −1) and passes through (5, 3). Find its equation.', ['x² + y² − 4x + 2y − 5 = 0', 'x² + y² − 4x + 2y − 20 = 0', 'x² + y² + 4x − 2y − 20 = 0', 'x² + y² − 4x − 2y − 20 = 0'], 1, 'The radius squared is 3² + 4² = 25. So (x − 2)² + (y + 1)² = 25, which expands to x² + y² − 4x + 2y − 20 = 0.'],
  ['mth-m2-35', 'Circle geometry', 'hard', 'A chord of length 8 is drawn in a circle of radius 5. How far is the chord from the centre?', ['4 units', '√17 units', '3 units', '5 units'], 2, 'Half the chord is 4, so the distance d satisfies d² + 4² = 5². Then d = 3.'],
  ['mth-m2-36', 'Sets', 'hard', 'In a class of 50 students, 30 offer Physics, 25 offer Chemistry and 10 offer both. How many offer neither?', ['10', '15', '20', '5'], 3, 'The number offering at least one subject is 30 + 25 − 10 = 45. So 50 − 45 = 5 offer neither.'],
  ['mth-m2-37', 'Logarithms', 'hard', 'Given log 2 = 0.3010 and log 3 = 0.4771, find log 18.', ['1.2552', '1.2781', '1.1761', '1.3010'], 0, 'log 18 = log 2 + 2 log 3 = 0.3010 + 0.9542 = 1.2552.'],
  ['mth-m2-38', 'Algebra', 'hard', 'Find the remainder when x⁴ − 3x² + 2 is divided by (x − 2).', ['2', '6', '10', '−2'], 1, 'By the remainder theorem, the remainder is f(2) = 16 − 12 + 2 = 6.'],
  ['mth-m2-39', 'Indices', 'hard', 'Evaluate 8^(2/3) × 2⁻².', ['4', '1/4', '1', '16'], 2, '8^(2/3) = 4, and 2⁻² = 1/4. Their product is 1.'],
  ['mth-m2-40', 'Integration', 'hard', 'Evaluate the definite integral of (3x² + 2x) dx from 0 to 2.', ['16', '8', '10', '12'], 3, 'The antiderivative is x³ + x². At x = 2 it is 8 + 4 = 12, and at 0 it is 0, so the value is 12.'],
];

export const MATHEMATICS_MOCK2_QUESTIONS = build('mathematics', ROWS, 2);
