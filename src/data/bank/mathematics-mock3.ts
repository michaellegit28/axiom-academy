import { build, type Row } from './author';

/**
 * Mathematics, Gen Mock 3 of 5: 40 hard questions. Distractors are the answers
 * that follow from a common slip. Answer letters are spread evenly by the
 * build check, so the correct option is not always the same letter.
 */
const ROWS: Row[] = [
  ['mth-m3-01', 'Indices', 'hard', 'Solve for x: 4ˣ = 8^(x−1) × 2.', ['x = 2', 'x = 3', 'x = −3', 'x = 6'], 0, 'Write 4ˣ as 2^(2x) and 8^(x−1) × 2 as 2^(3x−3) × 2 = 2^(3x−2). So 2x = 3x − 2, which gives x = 2.'],
  ['mth-m3-02', 'Logarithms', 'hard', 'If log₅ a = 2 and log₅ b = 3, find log₅(a²/b).', ['4/3', '1', '7', '−1'], 1, 'log₅(a²/b) = 2 log₅ a − log₅ b = 4 − 3 = 1.'],
  ['mth-m3-03', 'Logarithms', 'hard', 'Solve log₁₀ x + log₁₀(x − 3) = 1.', ['x = −2', 'x = 5 or x = −2', 'x = 5', 'x = 2'], 2, 'The equation becomes x(x − 3) = 10, so x² − 3x − 10 = 0 and (x − 5)(x + 2) = 0. The root −2 is rejected because a logarithm needs a positive argument.'],
  ['mth-m3-04', 'Surds', 'hard', 'Simplify (2√3 − 1)(2√3 + 1).', ['12', '13', '11 + 4√3', '11'], 3, 'This is a difference of squares: (2√3)² − 1² = 12 − 1 = 11.'],
  ['mth-m3-05', 'Surds', 'hard', 'Express (√5 + 2)/(√5 − 2) in the form a + b√5.', ['9 + 4√5', '9 − 4√5', '4 + 9√5', '1 + 4√5'], 0, 'Multiply top and bottom by (√5 + 2). The numerator is 5 + 4√5 + 4 = 9 + 4√5, and the denominator is 5 − 4 = 1.'],
  ['mth-m3-06', 'Quadratics', 'hard', 'The equation x² − 4x + m = 0 has equal roots. Find m.', ['m = −4', 'm = 4', 'm = 8', 'm = 2'], 1, 'Equal roots need a zero discriminant: 16 − 4m = 0, so m = 4.'],
  ['mth-m3-07', 'Quadratics', 'hard', 'Find the minimum value of y = x² − 6x + 13.', ['13', '−4', '4', '3'], 2, 'Complete the square: y = (x − 3)² + 4. The least value is 4, when x = 3.'],
  ['mth-m3-08', 'Inequalities', 'hard', 'How many integers satisfy both 2x − 5 ≤ 3 and 4 − x < 7?', ['6', '8', '5', '7'], 3, 'The first inequality gives x ≤ 4 and the second gives x > −3. The integers from −2 to 4 inclusive number 7.'],
  ['mth-m3-09', 'Inequalities', 'hard', 'Solve (x − 1)(x + 4) ≥ 0.', ['x ≤ −4 or x ≥ 1', '−4 ≤ x ≤ 1', 'x ≥ −4', 'x ≤ 1'], 0, 'The product is zero at −4 and 1, and it is positive outside the roots. So x ≤ −4 or x ≥ 1.'],
  ['mth-m3-10', 'Sequences', 'hard', 'A geometric progression has first term 5 and fourth term 135, with a positive common ratio. Find the sum of its first four terms.', ['240', '200', '260', '400'], 1, 'r³ = 135/5 = 27, so r = 3. Then S₄ = 5(3⁴ − 1)/(3 − 1) = 5 × 80/2 = 200.'],
  ['mth-m3-11', 'Sequences', 'hard', 'An arithmetic progression has first term 2 and the sum of its first 10 terms is 155. Find the common difference.', ['2', '4', '3', '5'], 2, 'S₁₀ = 5(2 × 2 + 9d) = 155, so 4 + 9d = 31 and d = 3.'],
  ['mth-m3-12', 'Sequences', 'hard', 'A geometric progression has first term 18 and sum to infinity 27. Find the common ratio.', ['2/3', '1/2', '−1/3', '1/3'], 3, 'S∞ = a/(1 − r) = 27 gives 1 − r = 18/27 = 2/3, so r = 1/3.'],
  ['mth-m3-13', 'Trigonometry', 'hard', 'Find the value of cos 120° + sin 150°.', ['0', '−1', '1', '−1/2'], 0, 'cos 120° = −1/2 and sin 150° = 1/2, so the sum is 0.'],
  ['mth-m3-14', 'Trigonometry', 'hard', 'Solve tan x = −1 for 0° ≤ x ≤ 360°.', ['45° and 225°', '135° and 315°', '135° only', '225° and 315°'], 1, 'tan x is negative in the second and fourth quadrants. The reference angle is 45°, so the solutions are 135° and 315°.'],
  ['mth-m3-15', 'Trigonometry', 'hard', 'Two sides of a triangle are 6 cm and 10 cm, and the angle between them is 30°. Find the area.', ['30 cm²', '7.5 cm²', '15 cm²', '60 cm²'], 2, 'Area = ½ × 6 × 10 × sin 30° = 30 × ½ = 15 cm².'],
  ['mth-m3-16', 'Trigonometry', 'hard', 'In a triangle, a = 10, A = 30° and B = 45°. Find b.', ['5√2', '20', '10√3', '10√2'], 3, 'By the sine rule, b = a sin B / sin A = 10 × (√2/2) / (1/2) = 10√2.'],
  ['mth-m3-17', 'Probability', 'hard', 'Three fair coins are tossed. Find the probability of exactly two heads.', ['3/8', '1/4', '1/2', '1/8'], 0, 'There are 8 equally likely outcomes, and 3 of them have exactly two heads. So the probability is 3/8.'],
  ['mth-m3-18', 'Probability', 'hard', 'Events A and B are independent, with P(A) = 0.4 and P(B) = 0.5. Find P(A or B).', ['0.9', '0.7', '0.2', '0.6'], 1, 'P(A or B) = 0.4 + 0.5 − 0.4 × 0.5 = 0.9 − 0.2 = 0.7.'],
  ['mth-m3-19', 'Statistics', 'hard', 'The mean of six numbers is 9. When a seventh number is added, the mean becomes 10. Find the seventh number.', ['10', '19', '16', '14'], 2, 'The total of the six numbers is 54. With seven numbers the total must be 70, so the seventh number is 16.'],
  ['mth-m3-20', 'Statistics', 'hard', 'Find the range of 4, 11, 2, 9 and 6.', ['7', '11', '6', '9'], 3, 'The range is the largest value minus the smallest: 11 − 2 = 9.'],
  ['mth-m3-21', 'Mensuration', 'hard', 'A rectangular tank measures 2 m by 1.5 m by 1 m. How many litres of water does it hold when full?', ['3000 litres', '300 litres', '30 litres', '3 litres'], 0, 'The volume is 2 × 1.5 × 1 = 3 m³. One cubic metre holds 1000 litres, so the tank holds 3000 litres.'],
  ['mth-m3-22', 'Mensuration', 'hard', 'A trapezium has parallel sides of 8 cm and 12 cm and a height of 5 cm. Find its area.', ['100 cm²', '50 cm²', '40 cm²', '60 cm²'], 1, 'Area = ½ × (8 + 12) × 5 = 50 cm².'],
  ['mth-m3-23', 'Mensuration', 'hard', 'Find the volume of a sphere of radius 3 cm, in terms of π.', ['12π cm³', '108π cm³', '36π cm³', '9π cm³'], 2, 'V = (4/3)π × 3³ = (4/3) × 27π = 36π cm³.'],
  ['mth-m3-24', 'Coordinate geometry', 'hard', 'Find the distance between (−2, 5) and (4, −3).', ['√28', '14', '2√7', '10'], 3, 'The differences are 6 and −8, so the distance is √(36 + 64) = 10.'],
  ['mth-m3-25', 'Coordinate geometry', 'hard', 'Find the gradient of the line joining (3, −1) and (−2, 9).', ['−2', '2', '−1/2', '1/2'], 0, 'The gradient is (9 − (−1))/(−2 − 3) = 10/(−5) = −2.'],
  ['mth-m3-26', 'Coordinate geometry', 'hard', 'Find the y-intercept of the line 3x − 4y = 12.', ['3', '−3', '−4', '4'], 1, 'Rearranging gives y = (3/4)x − 3, so the y-intercept is −3.'],
  ['mth-m3-27', 'Differentiation', 'hard', 'Find dy/dx at x = 2 when y = x³ − 4x.', ['4', '12', '8', '−4'], 2, 'dy/dx = 3x² − 4, which is 12 − 4 = 8 at x = 2.'],
  ['mth-m3-28', 'Differentiation', 'hard', 'Find the gradient of y = 2/x at x = 1.', ['2', '−1/2', '1/2', '−2'], 3, 'Writing y = 2x⁻¹ gives dy/dx = −2x⁻², which is −2 at x = 1.'],
  ['mth-m3-29', 'Integration', 'hard', 'Evaluate the integral of (4x + 1) dx from 0 to 3.', ['21', '18', '24', '15'], 0, 'The antiderivative is 2x² + x. At 3 it is 18 + 3 = 21, and at 0 it is 0.'],
  ['mth-m3-30', 'Integration', 'hard', 'Evaluate the integral of 6 cos x dx from 0 to π/2.', ['0', '6', '3', '−6'], 1, 'The antiderivative is 6 sin x. Its value at π/2 is 6 and at 0 is 0.'],
  ['mth-m3-31', 'Matrices', 'hard', 'Solve the system 2x + y = 5 and x + 3y = 10 using matrices. Find y.', ['y = 1', 'y = 2', 'y = 3', 'y = 5'], 2, 'From the first equation y = 5 − 2x. Substituting into the second gives x = 1, so y = 3.'],
  ['mth-m3-32', 'Matrices', 'hard', 'Find the (1, 2) entry of the product [[1, 2], [0, 1]] × [[3, 0], [1, 2]].', ['2', '6', '0', '4'], 3, 'The (1, 2) entry is row 1 times column 2: 1 × 0 + 2 × 2 = 4.'],
  ['mth-m3-33', 'Vectors', 'hard', 'Find k if the vectors (2, k) and (1, −3) are perpendicular.', ['2/3', '−2/3', '3/2', '−3/2'], 0, 'Perpendicular vectors have a zero dot product: 2 × 1 + k × (−3) = 0, so k = 2/3.'],
  ['mth-m3-34', 'Vectors', 'hard', 'The position vectors of A and B are (1, 2) and (4, 6). Find the length of AB.', ['√7', '5', '7', '√17'], 1, 'AB = (3, 4), and its length is √(9 + 16) = 5.'],
  ['mth-m3-35', 'Circle geometry', 'hard', 'An arc of a circle subtends 110° at the centre. What angle does it subtend at a point on the circumference?', ['110°', '70°', '55°', '220°'], 2, 'The angle at the circumference is half the angle at the centre, so it is 55°.'],
  ['mth-m3-36', 'Circle geometry', 'hard', 'The circle x² + y² = 25 meets the line y = 3 at two points. Find the length of the chord between them.', ['6', '10', '4', '8'], 3, 'Substituting y = 3 gives x² = 16, so x = ±4. The chord runs from −4 to 4, a length of 8.'],
  ['mth-m3-37', 'Number bases', 'hard', 'Convert 3A7₁₆ to base 10.', ['935', '871', '967', '1017'], 0, '3 × 256 + 10 × 16 + 7 = 768 + 160 + 7 = 935.'],
  ['mth-m3-38', 'Number bases', 'hard', 'Add 1011₂ and 111₂, and give the answer in base 2.', ['10100₂', '10010₂', '1100₂', '11010₂'], 1, '1011₂ is 11 and 111₂ is 7. Their sum is 18, which is 10010₂.'],
  ['mth-m3-39', 'Percentages', 'hard', 'A salary increases by 5% and then decreases by 5%. What is the overall change?', ['no change', '0.25% increase', '0.25% decrease', '0.5% decrease'], 2, 'The overall multiplier is 1.05 × 0.95 = 0.9975, a fall of 0.25%.'],
  ['mth-m3-40', 'Variation', 'hard', 'y varies directly as x and inversely as z. When x = 6 and z = 4, y = 9. Find y when x = 4 and z = 6.', ['6', '9', '2', '4'], 3, 'y = kx/z gives k = 9 × 4/6 = 6. Then y = 6 × 4/6 = 4.'],
];

export const MATHEMATICS_MOCK3_QUESTIONS = build('mathematics', ROWS, 3);
