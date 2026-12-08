import { build, type Row } from './author';

/**
 * Mathematics, Gen Mock 4 of 5: 40 hard questions. Distractors are the answers
 * that follow from a common slip. Answer letters are spread evenly by the
 * build check, so the correct option is not always the same letter.
 */
const ROWS: Row[] = [
  ['mth-m4-01', 'Indices', 'hard', 'Evaluate 27^(−2/3).', ['1/9', '1/3', '9', '−9'], 0, '27^(1/3) = 3, so 27^(2/3) = 9. The negative power gives 1/9.'],
  ['mth-m4-02', 'Indices', 'hard', 'Solve 5^(2x − 1) = 25.', ['x = 3', 'x = 3/2', 'x = 1', 'x = 2'], 1, 'Write 25 as 5². Then 2x − 1 = 2, so x = 3/2.'],
  ['mth-m4-03', 'Logarithms', 'hard', 'Evaluate log₂ 80 − log₂ 5.', ['5', '3', '4', '16'], 2, 'The difference of logarithms is the logarithm of the quotient: log₂ 16 = 4.'],
  ['mth-m4-04', 'Logarithms', 'hard', 'Solve log₄ x = 3/2.', ['6', '12', '64', '8'], 3, 'x = 4^(3/2) = (√4)³ = 2³ = 8.'],
  ['mth-m4-05', 'Surds', 'hard', 'Find the value of (√8 + √2)².', ['18', '10', '12', '20'], 0, '√8 + √2 = 2√2 + √2 = 3√2, and (3√2)² = 18.'],
  ['mth-m4-06', 'Surds', 'hard', 'Rationalise 5/(3 + √2).', ['(15 + 5√2)/7', '(15 − 5√2)/7', '(5 − √2)/7', '(15 − 5√2)/11'], 1, 'Multiply by (3 − √2)/(3 − √2). The denominator is 9 − 2 = 7, and the numerator is 15 − 5√2.'],
  ['mth-m4-07', 'Quadratics', 'hard', 'Find k so that x² + kx + 9 = 0 has equal roots.', ['k = ±3', 'k = 6 only', 'k = ±6', 'k = ±9'], 2, 'Equal roots need k² − 36 = 0, so k = ±6. Both signs work.'],
  ['mth-m4-08', 'Quadratics', 'hard', 'For the equation 2x² − 6x + 5 = 0, find the sum and the product of the roots.', ['sum −3, product 5/2', 'sum 3, product −5/2', 'sum 6, product 5', 'sum 3, product 5/2'], 3, 'The sum is −(−6)/2 = 3 and the product is 5/2.'],
  ['mth-m4-09', 'Inequalities', 'hard', 'Solve x² − 5x + 6 > 0.', ['x < 2 or x > 3', '2 < x < 3', 'x > 2', 'x < 3'], 0, 'Factorise as (x − 2)(x − 3) > 0. The product is positive outside the roots.'],
  ['mth-m4-10', 'Inequalities', 'hard', 'Solve |2x − 3| < 5.', ['−4 < x < 1', '−1 < x < 4', 'x < 4', '−1 < x < 1'], 1, 'The inequality means −5 < 2x − 3 < 5, so −2 < 2x < 8 and −1 < x < 4.'],
  ['mth-m4-11', 'Sequences', 'hard', 'In a geometric progression the 2nd term is 6 and the 5th term is 48. Find the first term.', ['2', '12', '3', '1.5'], 2, 'ar = 6 and ar⁴ = 48, so r³ = 8 and r = 2. Then a = 3.'],
  ['mth-m4-12', 'Sequences', 'hard', 'Find the sum of all multiples of 3 from 3 to 99 inclusive.', ['1638', '1734', '1650', '1683'], 3, 'There are 33 terms, with first term 3 and last term 99. The sum is 33/2 × (3 + 99) = 33 × 51 = 1683.'],
  ['mth-m4-13', 'Trigonometry', 'hard', 'Evaluate 2 sin 30° cos 30°.', ['√3/2', '1/2', '1', '√3/4'], 0, 'The double-angle identity gives 2 sin 30° cos 30° = sin 60° = √3/2.'],
  ['mth-m4-14', 'Trigonometry', 'hard', 'Solve sin x = 1/2 for 0° ≤ x ≤ 360°.', ['30° only', '30° and 150°', '150° and 210°', '60° and 120°'], 1, 'sin x is positive in the first and second quadrants, so x = 30° and 150°.'],
  ['mth-m4-15', 'Mensuration', 'hard', 'Find the area of a triangle with sides 13 cm, 14 cm and 15 cm.', ['78 cm²', '90 cm²', '84 cm²', '42 cm²'], 2, 'The semi-perimeter is 21. By Heron’s formula, the area is √(21 × 8 × 7 × 6) = √7056 = 84 cm².'],
  ['mth-m4-16', 'Trigonometry', 'hard', 'Two sides of a triangle are 5 cm and 7 cm, and the angle between them is 60°. Find the third side.', ['√59 cm', '√24 cm', '√74 cm', '√39 cm'], 3, 'By the cosine rule, c² = 25 + 49 − 2 × 5 × 7 × ½ = 74 − 35 = 39.'],
  ['mth-m4-17', 'Probability', 'hard', 'A card is drawn from a standard 52-card deck. Find the probability it is a king or a heart.', ['4/13', '17/52', '1/4', '5/13'], 0, 'There are 4 kings and 13 hearts, and the king of hearts is counted in both. So the count is 4 + 13 − 1 = 16, and 16/52 = 4/13.'],
  ['mth-m4-18', 'Probability', 'hard', 'P(A) = 1/3, P(B) = 1/4 and P(A and B) = 1/12. Find P(A given B).', ['1/12', '1/3', '1/4', '1/7'], 1, 'P(A given B) = P(A and B)/P(B) = (1/12)/(1/4) = 1/3.'],
  ['mth-m4-19', 'Statistics', 'hard', 'The values 2, 4 and 6 have frequencies 3, 2 and 5. Find the mean.', ['4.0', '4.2', '4.4', '4.6'], 2, 'The total is 2 × 3 + 4 × 2 + 6 × 5 = 44 over 10 values, giving a mean of 4.4.'],
  ['mth-m4-20', 'Statistics', 'hard', 'Find the standard deviation of 2, 4, 4, 4, 5, 5, 7 and 9.', ['4', '√2', '3', '2'], 3, 'The mean is 5. The squared deviations sum to 32, so the variance is 32/8 = 4 and the standard deviation is 2.'],
  ['mth-m4-21', 'Mensuration', 'hard', 'A sphere has volume 288π cm³. Find its radius.', ['6 cm', '12 cm', '4 cm', '8 cm'], 0, 'Then (4/3)πr³ = 288π, so r³ = 216 and r = 6 cm.'],
  ['mth-m4-22', 'Mensuration', 'hard', 'A sector of a circle of radius 9 cm has an angle of 40°. Find its area in terms of π.', ['4.5π cm²', '9π cm²', '81π cm²', '18π cm²'], 1, 'The area is (40/360) × π × 9² = (1/9) × 81π = 9π cm².'],
  ['mth-m4-23', 'Mensuration', 'hard', 'A cube has volume 343 cm³. Find its total surface area.', ['343 cm²', '196 cm²', '294 cm²', '147 cm²'], 2, 'The edge is 7 cm, so the area is 6 × 7² = 294 cm².'],
  ['mth-m4-24', 'Coordinate geometry', 'hard', 'Find the midpoint of A(−3, 7) and B(5, −1).', ['(4, 3)', '(1, 4)', '(2, 3)', '(1, 3)'], 3, 'The midpoint is ((−3 + 5)/2, (7 − 1)/2) = (1, 3).'],
  ['mth-m4-25', 'Coordinate geometry', 'hard', 'Find the equation of the line through (1, 2) with gradient 3.', ['y = 3x − 1', 'y = 3x + 1', 'y = 3x + 2', 'y = 2x + 1'], 0, 'y − 2 = 3(x − 1), so y = 3x − 1.'],
  ['mth-m4-26', 'Coordinate geometry', 'hard', 'The point (k, 5) lies on the line 2x + y = 9. Find k.', ['k = 7', 'k = 2', 'k = 4', 'k = −2'], 1, 'Substituting gives 2k + 5 = 9, so k = 2.'],
  ['mth-m4-27', 'Differentiation', 'hard', 'Find f′(−1) when f(x) = x⁴ − 2x².', ['−8', '8', '0', '4'], 2, 'f′(x) = 4x³ − 4x. At x = −1 it is −4 + 4 = 0.'],
  ['mth-m4-28', 'Differentiation', 'hard', 'A particle has displacement s = 2t³ − 5t metres. Find its velocity at t = 2 seconds.', ['17 m/s', '27 m/s', '24 m/s', '19 m/s'], 3, 'v = ds/dt = 6t² − 5. At t = 2 this is 24 − 5 = 19 m/s.'],
  ['mth-m4-29', 'Integration', 'hard', 'Evaluate the integral of (x² − 2x) dx from 1 to 3.', ['2/3', '−2/3', '4/3', '8/3'], 0, 'The antiderivative is x³/3 − x². At 3 it is 9 − 9 = 0. At 1 it is 1/3 − 1 = −2/3. The difference is 0 − (−2/3) = 2/3.'],
  ['mth-m4-30', 'Integration', 'hard', 'Evaluate the integral of (1/x) dx from 1 to e.', ['e', '1', '0', '1/e'], 1, 'The antiderivative is ln x. ln e − ln 1 = 1 − 0 = 1.'],
  ['mth-m4-31', 'Matrices', 'hard', 'Find the inverse of [[2, 3], [1, 4]].', ['(1/5)[[4, 3], [1, 2]]', '(1/8)[[4, −3], [−1, 2]]', '(1/5)[[4, −3], [−1, 2]]', '[[4, −3], [−1, 2]]'], 2, 'The determinant is 8 − 3 = 5. Swapping the diagonal entries and changing the signs of the others gives the inverse (1/5)[[4, −3], [−1, 2]].'],
  ['mth-m4-32', 'Matrices', 'hard', 'The determinant of [[a, 2], [3, 5]] is 1. Find a.', ['1', '−7/5', '6/5', '7/5'], 3, 'The determinant is 5a − 6 = 1, so a = 7/5.'],
  ['mth-m4-33', 'Vectors', 'hard', 'Find the length of AB where A = (1, 0, 2) and B = (3, 4, 0).', ['2√6', '√26', '4√2', '√12'], 0, 'AB = (2, 4, −2). Its length is √(4 + 16 + 4) = √24 = 2√6.'],
  ['mth-m4-34', 'Vectors', 'hard', 'Find the scalar product of (2, −1, 3) and (4, 2, −1).', ['−3', '3', '9', '5'], 1, 'The product is 2 × 4 + (−1) × 2 + 3 × (−1) = 8 − 2 − 3 = 3.'],
  ['mth-m4-35', 'Circle geometry', 'hard', 'A tangent of length 8 is drawn from a point P to a circle of radius 6. How far is P from the centre?', ['√28', '14', '10', '√20'], 2, 'The radius is perpendicular to the tangent, so the distance squared is 8² + 6² = 100. The distance is 10.'],
  ['mth-m4-36', 'Circle geometry', 'hard', 'Find the equation of the circle with diameter from (0, 0) to (6, 8).', ['(x − 3)² + (y − 4)² = 100', '(x − 6)² + (y − 8)² = 25', '(x + 3)² + (y + 4)² = 25', '(x − 3)² + (y − 4)² = 25'], 3, 'The centre is the midpoint (3, 4). The radius is half the diameter, √(36 + 64)/2 = 5.'],
  ['mth-m4-37', 'Sets', 'hard', 'In a survey of 120 people, 70 like tea, 50 like coffee and 20 like neither. How many like both?', ['20', '40', '30', '50'], 0, 'The number who like at least one drink is 120 − 20 = 100. So the number who like both is 70 + 50 − 100 = 20.'],
  ['mth-m4-38', 'Number bases', 'hard', 'Convert 0.5 in base 10 to base 2.', ['0.01₂', '0.1₂', '0.11₂', '1.0₂'], 1, 'Multiply by 2: 0.5 × 2 = 1.0, so the binary fraction is 0.1₂.'],
  ['mth-m4-39', 'Percentages', 'hard', 'A shirt is sold at a 20% discount for ₦9,600. What was its original price?', ['₦11,520', '₦13,000', '₦12,000', '₦12,500'], 2, 'The sale price is 80% of the original, so the original is 9600 ÷ 0.8 = ₦12,000.'],
  ['mth-m4-40', 'Logarithms', 'hard', 'Given log₁₀ 2 = 0.3 and log₁₀ 5 = 0.7, find log₁₀ 50.', ['1.3', '2.3', '1.0', '1.7'], 3, 'log 50 = log 100 − log 2 = 2 − 0.3 = 1.7.'],
];

export const MATHEMATICS_MOCK4_QUESTIONS = build('mathematics', ROWS, 4);
