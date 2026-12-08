import { build, type Row } from './author';

/**
 * Mathematics, Gen Mock 5 of 5: 40 hard questions. Distractors are the answers
 * that follow from a common slip. Answer letters are spread evenly by the
 * build check, so the correct option is not always the same letter.
 */
const ROWS: Row[] = [
  ['mth-m5-01', 'Indices', 'hard', 'Solve 9^(x + 1) = 27^(x − 1).', ['x = 5', 'x = −5', 'x = 1', 'x = 3'], 0, 'Write both sides as powers of 3: 3^(2x + 2) = 3^(3x − 3). So 2x + 2 = 3x − 3, giving x = 5.'],
  ['mth-m5-02', 'Indices', 'hard', 'Simplify a^(3/2) × a^(−1/2) ÷ a^(1/2).', ['a', '√a', 'a²', '1/√a'], 1, 'Adding and subtracting the powers gives 3/2 − 1/2 − 1/2 = 1/2, so the result is a^(1/2) = √a.'],
  ['mth-m5-03', 'Logarithms', 'hard', 'Solve log₂ x = 3 − log₂ 4.', ['x = 1', 'x = 4', 'x = 2', 'x = 8'], 2, 'Since 3 − log₂ 4 = 3 − 2 = 1, we have log₂ x = 1, so x = 2.'],
  ['mth-m5-04', 'Logarithms', 'hard', 'If log₁₀ y = 2 log₁₀ 3 + log₁₀ 5, find y.', ['30', '75', '25', '45'], 3, 'The right side is log₁₀(9 × 5) = log₁₀ 45, so y = 45.'],
  ['mth-m5-05', 'Surds', 'hard', 'Solve √(x + 5) = x − 1.', ['x = 4', 'x = −1', 'x = 4 or x = −1', 'x = 1'], 0, 'Squaring gives x² − 3x − 4 = 0, so (x − 4)(x + 1) = 0. The root x = −1 makes the right side negative, so only x = 4 is valid.'],
  ['mth-m5-06', 'Surds', 'hard', 'Express √72 + √18 − √8 in its simplest form.', ['5√2', '7√2', '11√2', '√82'], 1, '√72 = 6√2, √18 = 3√2 and √8 = 2√2. So 6√2 + 3√2 − 2√2 = 7√2.'],
  ['mth-m5-07', 'Quadratics', 'hard', 'Complete the square for x² + 8x + 5. What is the minimum value of the expression?', ['−16', '5', '−11', '−3'], 2, 'x² + 8x + 5 = (x + 4)² − 11, so the minimum value is −11.'],
  ['mth-m5-08', 'Quadratics', 'hard', 'For what values of k does x² + 2x + k = 0 have no real roots?', ['k < 1', 'k ≥ 1', 'k > 4', 'k > 1'], 3, 'No real roots needs a negative discriminant: 4 − 4k < 0, so k > 1.'],
  ['mth-m5-09', 'Inequalities', 'hard', 'Solve (3 − x)/(x + 2) > 0.', ['−2 < x < 3', 'x < −2 or x > 3', '−3 < x < 2', 'x > 3'], 0, 'The expression is positive between the critical values −2 and 3, where the numerator and denominator have the same sign.'],
  ['mth-m5-10', 'Inequalities', 'hard', 'What is the greatest integer x that satisfies 5x − 7 < 2x + 5?', ['4', '3', '2', '5'], 1, 'Subtracting 2x and adding 7 gives 3x < 12, so x < 4. The greatest integer below 4 is 3.'],
  ['mth-m5-11', 'Sequences', 'hard', 'An arithmetic progression has first term 1 and common difference 2. Find the sum of its first 15 terms.', ['210', '240', '225', '196'], 2, 'S₁₅ = 15/2 × (2 × 1 + 14 × 2) = 15/2 × 30 = 225.'],
  ['mth-m5-12', 'Sequences', 'hard', 'The geometric progression 2, 6, 18, … has a sum of 242. How many terms are there?', ['4', '6', '243', '5'], 3, 'Sₙ = 2(3ⁿ − 1)/(3 − 1) = 3ⁿ − 1 = 242, so 3ⁿ = 243 and n = 5.'],
  ['mth-m5-13', 'Trigonometry', 'hard', 'Given that cos A = 5/13 and A is acute, find sin A.', ['12/13', '5/12', '13/12', '12/5'], 0, 'The opposite side is √(13² − 5²) = 12, so sin A = 12/13.'],
  ['mth-m5-14', 'Trigonometry', 'hard', 'Solve cos 2x = 0 for 0° ≤ x ≤ 180°.', ['90° only', '45° and 135°', '45°, 90° and 135°', '60° and 120°'], 1, '2x must be 90° or 270°, so x = 45° or 135°.'],
  ['mth-m5-15', 'Trigonometry', 'hard', 'The angle of elevation of the top of a tree from a point 20 m away is 30°. Find the height of the tree.', ['20√3 m', '10 m', '20/√3 m', '40 m'], 2, 'h = 20 tan 30° = 20/√3 m.'],
  ['mth-m5-16', 'Trigonometry', 'hard', 'In a triangle with sides a = 5, b = 7 and c = 8, find cos C.', ['7/10', '1/5', '9/14', '1/7'], 3, 'cos C = (a² + b² − c²)/(2ab) = (25 + 49 − 64)/70 = 10/70 = 1/7.'],
  ['mth-m5-17', 'Probability', 'hard', 'A letter is chosen at random from the word PROBABILITY. Find the probability that it is a vowel.', ['4/11', '3/11', '5/11', '4/12'], 0, 'The word has 11 letters. The vowels are O, A, I and I, which makes 4, so the probability is 4/11.'],
  ['mth-m5-18', 'Probability', 'hard', 'Two fair dice are rolled. Find the probability that at least one shows a six.', ['1/3', '11/36', '5/36', '10/36'], 1, 'P(no six) = (5/6)² = 25/36, so P(at least one six) = 1 − 25/36 = 11/36.'],
  ['mth-m5-19', 'Statistics', 'hard', 'The mean of 4 numbers is 15 and the mean of 6 other numbers is 12. Find the mean of all 10 numbers.', ['13.5', '13', '13.2', '14'], 2, 'The total is 4 × 15 + 6 × 12 = 60 + 72 = 132 over 10 numbers, giving 13.2.'],
  ['mth-m5-20', 'Statistics', 'hard', 'Find the range of the values 6, 8, 10, 12 and 14.', ['6', '10', '4', '8'], 3, 'The range is 14 − 6 = 8.'],
  ['mth-m5-21', 'Mensuration', 'hard', 'Find the area of a rhombus whose diagonals are 12 cm and 9 cm.', ['54 cm²', '108 cm²', '27 cm²', '21 cm²'], 0, 'Area = ½ × d₁ × d₂ = ½ × 12 × 9 = 54 cm².'],
  ['mth-m5-22', 'Mensuration', 'hard', 'Find the curved surface area of a cylinder of radius 3 cm and height 5 cm, in terms of π.', ['15π cm²', '30π cm²', '45π cm²', '48π cm²'], 1, 'The curved surface area is 2πrh = 2 × π × 3 × 5 = 30π cm².'],
  ['mth-m5-23', 'Mensuration', 'hard', 'A cone has radius 5 cm and slant height 13 cm. Find its vertical height.', ['18 cm', '√194 cm', '12 cm', '8 cm'], 2, 'h = √(13² − 5²) = √144 = 12 cm.'],
  ['mth-m5-24', 'Coordinate geometry', 'hard', 'Find the point that divides the line from A(0, 0) to B(9, 6) in the ratio 2 : 1.', ['(3, 2)', '(4.5, 3)', '(7, 5)', '(6, 4)'], 3, 'The point is two-thirds of the way from A to B: (2/3 × 9, 2/3 × 6) = (6, 4).'],
  ['mth-m5-25', 'Coordinate geometry', 'hard', 'Find the equation of the line through (0, 4) and (3, −2).', ['y = −2x + 4', 'y = 2x + 4', 'y = −2x − 4', 'y = −x + 4'], 0, 'The gradient is (−2 − 4)/3 = −2 and the intercept is 4, so y = −2x + 4.'],
  ['mth-m5-26', 'Coordinate geometry', 'hard', 'The lines y = 2x + 1 and y = mx − 3 are parallel. Find m.', ['−2', '2', '1/2', '−1/2'], 1, 'Parallel lines have equal gradients, so m = 2.'],
  ['mth-m5-27', 'Differentiation', 'hard', 'Find the gradient of y = 3x² + 4x at x = 0.', ['0', '6', '4', '3'], 2, 'dy/dx = 6x + 4, which is 4 at x = 0.'],
  ['mth-m5-28', 'Turning points', 'hard', 'Find the x-coordinate of the turning point of y = x² − 4x + 7.', ['x = −2', 'x = 4', 'x = 7', 'x = 2'], 3, 'dy/dx = 2x − 4 = 0 gives x = 2.'],
  ['mth-m5-29', 'Integration', 'hard', 'Evaluate the integral of 6x² dx from 1 to 2.', ['14', '16', '12', '7'], 0, 'The antiderivative is 2x³. At 2 it is 16 and at 1 it is 2, so the value is 14.'],
  ['mth-m5-30', 'Integration', 'hard', 'Evaluate the integral of 4 sin x dx from 0 to π.', ['0', '8', '4', '−8'], 1, 'The antiderivative is −4 cos x. At π it is 4 and at 0 it is −4, so the value is 4 − (−4) = 8.'],
  ['mth-m5-31', 'Matrices', 'hard', 'Find the (2, 2) entry of [[1, 0], [2, 1]] × [[1, 3], [0, 1]].', ['5', '3', '7', '2'], 2, 'The (2, 2) entry is row 2 times column 2: 2 × 3 + 1 × 1 = 7.'],
  ['mth-m5-32', 'Matrices', 'hard', 'Find the (2, 2) entry of the inverse of [[2, 0], [0, 3]].', ['3', '1/2', '1/6', '1/3'], 3, 'The inverse of a diagonal matrix is the diagonal of reciprocals, so the (2, 2) entry is 1/3.'],
  ['mth-m5-33', 'Vectors', 'hard', 'Find the scalar product of a = (2, 1) and b = (−1, 3).', ['1', '−1', '5', '−5'], 0, 'a · b = 2 × (−1) + 1 × 3 = −2 + 3 = 1.'],
  ['mth-m5-34', 'Vectors', 'hard', 'Find k if the magnitude of k(3, 4) is 15.', ['k = ±5', 'k = ±3', 'k = 3 only', 'k = ±15'], 1, 'The magnitude of (3, 4) is 5, so |k| × 5 = 15 and k = ±3.'],
  ['mth-m5-35', 'Circle geometry', 'hard', 'A chord of length 24 is drawn in a circle of radius 13. How far is the chord from the centre?', ['7', '12', '5', '√105'], 2, 'Half the chord is 12, so the distance d satisfies d² + 12² = 13², giving d = 5.'],
  ['mth-m5-36', 'Circle geometry', 'hard', 'AB is a diameter of a circle and C is a point on the circle. Angle CAB is 35°. Find angle ABC.', ['35°', '90°', '145°', '55°'], 3, 'The angle in a semicircle is a right angle, so angle ACB = 90°. Then angle ABC = 180° − 90° − 35° = 55°.'],
  ['mth-m5-37', 'Sets', 'hard', 'In a class of 40 students, 6 play neither football nor hockey. 25 play football and 18 play hockey. How many play both?', ['9', '43', '7', '11'], 0, 'The number who play at least one is 40 − 6 = 34. So the number who play both is 25 + 18 − 34 = 9.'],
  ['mth-m5-38', 'Number bases', 'hard', 'Convert 1011001₂ to base 10.', ['81', '89', '97', '73'], 1, '1011001₂ = 64 + 16 + 8 + 1 = 89.'],
  ['mth-m5-39', 'Percentages', 'hard', 'A salary of ₦120,000 is reduced by a tax of 15%. What is the amount left?', ['₦105,000', '₦98,000', '₦102,000', '₦100,000'], 2, '120,000 × 0.85 = ₦102,000.'],
  ['mth-m5-40', 'Variation', 'hard', 'p varies as the square root of q. When q = 16, p = 12. Find p when q = 25.', ['18', '20', '12.5', '15'], 3, 'p = k√q gives k = 12/4 = 3. When q = 25, p = 3 × 5 = 15.'],
];

export const MATHEMATICS_MOCK5_QUESTIONS = build('mathematics', ROWS, 5);
