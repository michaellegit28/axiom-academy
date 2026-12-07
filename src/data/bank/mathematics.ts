import { build, type Row } from './author';

/**
 * Mathematics: 40 questions. Most items take several steps, and the
 * distractors are the answers a student gets by a common slip (a sign error,
 * a missed step, a wrong formula). Six items carry diagrams.
 */
const ROWS: Row[] = [
  // ---- Algebra and number ----
  ['mth-01', 'Indices', 'easy', 'If 3^(2x − 1) = 27, find the value of x.', ['1', '2', '3', '4'], 1, '27 = 3³, so 2x − 1 = 3. Then 2x = 4 and x = 2.'],
  ['mth-02', 'Quadratics', 'easy', 'If x = 3 is a root of x² − 5x + k = 0, find k.', ['−6', '6', '−2', '2'], 1, 'Substitute x = 3: 9 − 15 + k = 0, so k = 6.'],
  ['mth-03', 'Quadratics', 'medium', 'The roots of 2x² − 3x − 5 = 0 are α and β. Find the value of α + β.', ['3/2', '−3/2', '5/2', '−5/2'], 0, 'For ax² + bx + c = 0, the sum of the roots is −b/a = −(−3)/2 = 3/2.'],
  ['mth-04', 'Inequalities', 'medium', 'Find the values of x for which 3x − 2 < 5x + 4 and 2x + 1 ≥ −3.', ['x ≥ −2', 'x > −3', 'x ≤ −2', '−3 < x ≤ −2'], 0, 'The first inequality gives x > −3. The second gives x ≥ −2. Both hold when x ≥ −2.'],
  ['mth-05', 'Algebra', 'easy', 'Make x the subject of the formula y = 3x − 2.', ['x = (y + 2)/3', 'x = (y − 2)/3', 'x = 3y − 2', 'x = (2 − y)/3'], 0, 'Add 2 to both sides to get y + 2 = 3x. Divide both sides by 3: x = (y + 2)/3.'],
  ['mth-06', 'Logarithms', 'medium', 'If log₂ x + log₂ (x − 2) = 3, find x.', ['2', '4', '−2', '6'], 1, 'log₂ [x(x − 2)] = 3 gives x² − 2x − 8 = 0, so (x − 4)(x + 2) = 0. Only x = 4 satisfies x > 2.'],
  ['mth-07', 'Logarithms', 'medium', 'Given that log 2 = 0.3010 and log 3 = 0.4771, find log 18.', ['1.2552', '1.7782', '0.7781', '1.1761'], 0, '18 = 2 × 3², so log 18 = log 2 + 2 log 3 = 0.3010 + 0.9542 = 1.2552.'],
  ['mth-08', 'Surds', 'medium', 'Express (√5 + 2)/(√5 − 2) in the form a + b√5.', ['9 + 4√5', '1 + 4√5', '9 − 4√5', '4 + 9√5'], 0, 'Multiply the top and bottom by (√5 + 2): (5 + 4√5 + 4)/(5 − 4) = 9 + 4√5.'],
  ['mth-09', 'Indices', 'easy', 'Evaluate 27^(2/3) × 8^(−1/3).', ['9/2', '2/9', '18', '6'], 0, '27^(2/3) = (27^(1/3))² = 9, and 8^(−1/3) = 1/2. Their product is 9/2.'],
  ['mth-10', 'Sequences', 'medium', 'The sum of the first n terms of a sequence is Sₙ = 3n² + n. Find the 10th term.', ['52', '58', '61', '64'], 1, 'T₁₀ = S₁₀ − S₉ = (300 + 10) − (243 + 9) = 310 − 252 = 58.'],
  ['mth-11', 'Sequences', 'hard', 'The third term of a geometric progression is 12 and its sixth term is 96. Find the first term.', ['1', '2', '3', '6'], 2, 'ar² = 12 and ar⁵ = 96, so r³ = 8 and r = 2. Then 4a = 12, which gives a = 3.'],
  ['mth-12', 'Number bases', 'easy', 'Evaluate 1011₂ + 1101₂ and give the answer in base 2.', ['11000₂', '10111₂', '11110₂', '10101₂'], 0, '1011₂ = 11 and 1101₂ = 13. Their sum is 24, which is 11000₂.'],
  ['mth-13', 'Probability', 'hard', 'Two cards are drawn one after the other, without replacement, from a standard pack of 52 cards. What is the probability that both are kings?', ['1/221', '1/169', '1/13', '4/52'], 0, 'P = (4/52) × (3/51) = 12/2652 = 1/221.'],
  ['mth-14', 'Probability', 'medium', 'A fair die is thrown twice. What is the probability that the two scores add up to at least 10?', ['1/6', '1/12', '1/9', '5/36'], 0, 'The favourable outcomes are: sum 10 (3 ways), sum 11 (2 ways) and sum 12 (1 way). That is 6 of 36, so P = 1/6.'],

  // ---- Statistics (with diagrams) ----
  ['mth-15', 'Statistics', 'medium', 'The table shows the goals scored by a team in 15 matches. What is the mean number of goals per match?', ['3.0', '3.5', '3.53', '4.0'], 2, 'Total goals = 2×3 + 3×5 + 4×4 + 5×2 + 6×1 = 53. Mean = 53 ÷ 15 = 3.53.', { diagram: { type: 'table', caption: 'Goals scored in 15 matches', head: ['Goals scored', 'Number of matches'], rows: [['2', '3'], ['3', '5'], ['4', '4'], ['5', '2'], ['6', '1']] } }],
  ['mth-16', 'Statistics', 'easy', 'Using the same table, what is the median number of goals per match?', ['2', '3', '3.5', '4'], 1, 'With 15 matches, the median is the 8th value when ordered. The first 3 values are 2s and the next 5 are 3s, so the 8th value is 3.', { diagram: { type: 'table', caption: 'Goals scored in 15 matches', head: ['Goals scored', 'Number of matches'], rows: [['2', '3'], ['3', '5'], ['4', '4'], ['5', '2'], ['6', '1']] } }],
  ['mth-17', 'Percentages', 'easy', 'The bar chart shows the number of students in five schools. What percentage of all the students are in school D?', ['18%', '25%', '30%', '36%'], 2, 'The total is 120 + 150 + 90 + 180 + 60 = 600. School D has 180 students, and 180 ÷ 600 = 30%.', { diagram: { type: 'bar', caption: 'Students in five schools', xLabel: 'School', yLabel: 'Students', labels: ['A', 'B', 'C', 'D', 'E'], values: [120, 150, 90, 180, 60] } }],
  ['mth-18', 'Speed', 'medium', 'The graph shows a journey that includes a stop. What is the average speed for the whole journey?', ['30 km/h', '40 km/h', '50 km/h', '60 km/h'], 1, 'Average speed is total distance divided by total time: 200 km ÷ 5 h = 40 km/h. It is not the average of the speeds on the separate parts.', { diagram: { type: 'line', caption: 'Distance travelled on a journey', xLabel: 'Time (hours)', yLabel: 'Distance (km)', points: [[0, 0], [2, 80], [3, 80], [5, 200]] } }],

  // ---- Geometry and trigonometry ----
  ['mth-19', 'Circle theorems', 'easy', 'O is the centre of a circle. An arc subtends an angle of 130° at O. What angle does the same arc subtend at a point on the circumference, on the opposite side of the arc?', ['65°', '130°', '50°', '115°'], 0, 'The angle at the centre is twice the angle at the circumference, so the angle at the circumference is 130° ÷ 2 = 65°.'],
  ['mth-20', 'Circle theorems', 'medium', 'Tangents PA and PB are drawn from an external point P to a circle with centre O and radius 5 cm. If PA = 12 cm, find the length of OP.', ['13 cm', '17 cm', '12 cm', '15 cm'], 0, 'A tangent is perpendicular to the radius at the point of contact. So OP² = OA² + PA² = 25 + 144 = 169, and OP = 13 cm.'],
  ['mth-21', 'Trigonometry', 'medium', 'In triangle ABC, BC = 12 cm, angle A = 40° and angle B = 60°. Find the length of CA.', ['14.2 cm', '16.2 cm', '18.7 cm', '9.3 cm'], 1, 'By the sine rule, CA / sin B = BC / sin A. So CA = 12 × sin 60° / sin 40° = 12 × 0.8660 / 0.6428 ≈ 16.2 cm.', { diagram: { type: 'triangle', caption: 'Triangle ABC', sides: { BC: '12 cm', CA: '?' }, angles: { A: '40°', B: '60°' } } }],
  ['mth-22', 'Mensuration', 'easy', 'Triangle ABC is right-angled at C, with AB = 13 cm and CA = 5 cm. Find the area of the triangle.', ['30 cm²', '60 cm²', '65 cm²', '32.5 cm²'], 0, 'First find BC = √(13² − 5²) = √144 = 12 cm. Area = ½ × 5 × 12 = 30 cm². Using 13 and 5 as the base and height would give the wrong answer, 32.5 cm².', { diagram: { type: 'triangle', caption: 'Right-angled at C', sides: { AB: '13 cm', CA: '5 cm', BC: '?' }, rightAngleAt: 'C' } }],
  ['mth-23', 'Mensuration', 'easy', 'A cone has a base radius of 6 cm and a vertical height of 8 cm. Find its volume, taking π = 3.14.', ['150.72 cm³', '301.44 cm³', '602.88 cm³', '100.48 cm³'], 1, 'V = ⅓πr²h = ⅓ × 3.14 × 36 × 8 = 301.44 cm³.'],
  ['mth-24', 'Mensuration', 'medium', 'The surface area of a sphere is 616 cm². Taking π = 22/7, find its radius.', ['7 cm', '14 cm', '3.5 cm', '49 cm'], 0, '4πr² = 616, so r² = 616 × 7 ÷ 88 = 49. Therefore r = 7 cm.'],
  ['mth-25', 'Mensuration', 'medium', 'A sector of a circle of radius 21 cm subtends an angle of 60° at the centre. Find the length of the arc, taking π = 22/7.', ['22 cm', '44 cm', '66 cm', '11 cm'], 0, 'Arc length = (60/360) × 2π × 21 = (1/6) × 132 = 22 cm.'],
  ['mth-26', 'Coordinate geometry', 'easy', 'Find the gradient of the line joining the points (2, −3) and (−4, 9).', ['−2', '2', '½', '−½'], 0, 'Gradient = (9 − (−3)) ÷ (−4 − 2) = 12 ÷ (−6) = −2.'],
  ['mth-27', 'Coordinate geometry', 'medium', 'Find the equation of the line through (1, 4) that is perpendicular to y = 2x − 3.', ['x + 2y = 9', '2x − y = −2', 'x − 2y = −7', '2x + y = 6'], 0, 'The perpendicular gradient is −½. So y − 4 = −½(x − 1), which gives 2y − 8 = −x + 1, or x + 2y = 9.'],
  ['mth-28', 'Trigonometry', 'hard', 'Solve 2 sin²θ − sin θ − 1 = 0 for 0° ≤ θ ≤ 180°.', ['30°', '90°', '150°', '30° and 150°'], 1, 'The equation factorises as (2 sin θ + 1)(sin θ − 1) = 0. So sin θ = 1 or sin θ = −½. Only sin θ = 1 lies in the range, giving θ = 90°.'],
  ['mth-29', 'Trigonometry', 'easy', 'If sin θ = 5/13 and θ is acute, what is cos θ?', ['12/13', '5/12', '13/12', '12/5'], 0, 'cos²θ = 1 − sin²θ = 1 − 25/169 = 144/169, so cos θ = 12/13.'],
  ['mth-30', 'Trigonometry', 'medium', 'The angle of elevation of the top of a tower from a point 50 m from its foot is 30°. Find the height of the tower. (Take √3 = 1.732.)', ['28.9 m', '50.0 m', '86.6 m', '25.0 m'], 0, 'tan 30° = h/50, so h = 50 tan 30° = 50/√3 = 50/1.732 ≈ 28.9 m.'],

  // ---- Calculus and matrices ----
  ['mth-31', 'Differentiation', 'easy', 'Given y = 3x⁴ − 2x² + 5x − 7, find dy/dx when x = 1.', ['13', '11', '9', '17'], 0, 'dy/dx = 12x³ − 4x + 5. At x = 1: 12 − 4 + 5 = 13.'],
  ['mth-32', 'Differentiation', 'medium', 'Find the gradient of the curve y = x³ − 4x at the point where x = −2.', ['8', '−8', '4', '16'], 0, 'dy/dx = 3x² − 4. At x = −2: 3(4) − 4 = 8.'],
  ['mth-33', 'Differentiation', 'medium', 'The curve y = x³ − 3x² has stationary points at x = 0 and x = 2. Which statement is correct?', ['x = 0 is a maximum and x = 2 is a minimum', 'x = 2 is a maximum and x = 0 is a minimum', 'both are maxima', 'both are minima'], 0, 'd²y/dx² = 6x − 6. At x = 0 this is −6, which is negative, so it is a maximum. At x = 2 it is 6, positive, so it is a minimum.'],
  ['mth-34', 'Integration', 'easy', 'Evaluate the integral of (3x² + 2) dx from 0 to 2.', ['12', '10', '14', '8'], 0, '∫(3x² + 2)dx = x³ + 2x. Evaluating from 0 to 2 gives (8 + 4) − 0 = 12.'],
  ['mth-35', 'Integration', 'medium', 'A curve has gradient 2x + 3 and passes through the point (1, 4). Find its equation.', ['y = x² + 3x', 'y = x² + 3x + 4', 'y = x² + 3x − 4', 'y = 2x² + 3x'], 0, 'Integrating gives y = x² + 3x + c. Substituting (1, 4): 4 = 1 + 3 + c, so c = 0.'],
  ['mth-36', 'Matrices', 'easy', 'If A = [[2, 1], [3, 4]], find the determinant of A.', ['5', '11', '8', '−5'], 0, 'det A = (2 × 4) − (1 × 3) = 8 − 3 = 5.'],
  ['mth-37', 'Matrices', 'medium', 'If A = [[1, 2], [0, 1]] and B = [[2, 0], [1, 3]], find the product AB.', ['[[4, 6], [1, 3]]', '[[2, 6], [1, 3]]', '[[4, 2], [1, 3]]', '[[4, 6], [0, 3]]'], 0, 'Row 1 of A times column 1 of B: 1×2 + 2×1 = 4. Row 1 times column 2: 1×0 + 2×3 = 6. Row 2 times column 1: 0×2 + 1×1 = 1. Row 2 times column 2: 0×0 + 1×3 = 3.'],
  ['mth-38', 'Vectors', 'medium', 'Vectors p = 2i − 3j and q = i + 4j are given. Find |p + q|.', ['√10', '√26', '4', '√8'], 0, 'p + q = 3i + j, so |p + q| = √(3² + 1²) = √10.'],

  // ---- Variation and sets ----
  ['mth-39', 'Variation', 'hard', 'y varies directly as x and inversely as the square of z. When x = 8 and z = 2, y = 12. Find y when x = 6 and z = 3.', ['4', '6', '8', '2'], 0, 'y = kx/z². From 12 = k × 8/4, k = 6. So y = 6 × 6/9 = 4.'],
  ['mth-40', 'Sets', 'medium', 'In a class of 60 students, 35 offer Mathematics, 28 offer Physics and 10 offer neither subject. How many offer both subjects?', ['13', '7', '23', '18'], 0, 'Students offering at least one subject = 60 − 10 = 50. Both = 35 + 28 − 50 = 13.'],
];

export const MATHEMATICS_QUESTIONS = build('mathematics', ROWS);
