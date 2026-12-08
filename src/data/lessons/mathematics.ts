import type { LessonDraft } from './types';

/** Mathematics lessons, in the order a course would teach them. */
export const MATHEMATICS_LESSONS: LessonDraft[] = [
  {
    topic: "Sets",
    summary: "Collections of objects, union, intersection, complement and Venn diagrams.",
    concepts: [
      "A set is a well-defined collection of objects, written with curly brackets, such as A = {1, 2, 3}. The number of elements in A is written n(A). A is a subset of B, written A ⊂ B, when every element of A is also in B. The universal set, written ξ, contains everything under consideration.",
      "The union A ∪ B contains elements in A or in B, or in both. The intersection A ∩ B contains elements in both. The complement A′ contains elements of the universal set that are not in A. Venn diagrams show these regions and are the best way to solve word problems about sets.",
    ],
    facts: [
      "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
      "n(A′) = n(ξ) − n(A).",
      "De Morgan's law: (A ∪ B)′ = A′ ∩ B′.",
    ],
    pitfalls: [
      "Adding the overlap twice: always subtract n(A ∩ B) when adding two sets.",
      "Filling in the outer regions of a Venn diagram before the intersection. Start from the middle.",
    ],
  },
  {
    topic: "Number bases",
    summary: "Writing numbers in bases other than ten, and converting between bases.",
    concepts: [
      "A number in base b uses only the digits 0 to b − 1, and each place is a power of b. In base two the places are 1, 2, 4, 8 and so on. To change a base-b number to base ten, multiply each digit by its place value and add the results.",
      "To change a base-ten number to another base, divide repeatedly by the new base and write the remainders from the last to the first. Addition and subtraction work as in base ten, except that you carry or borrow in groups of the base.",
    ],
    facts: [
      "1011₂ = 8 + 0 + 2 + 1 = 11.",
      "254₈ = 2 × 64 + 5 × 8 + 4 = 172.",
      "In base b, the digits allowed are 0 to b − 1 only.",
    ],
    pitfalls: [
      "Reading the remainders from the first to the last instead of the last to the first.",
      "Using a digit that does not exist in the base, such as 8 in base eight.",
    ],
  },
  {
    topic: "Indices",
    summary: "The laws of indices: products, quotients, powers, zero, negative and fractional indices.",
    concepts: [
      "An index, or power, tells you how many times to multiply a number by itself. The laws of indices let you combine powers of the same base: multiply by adding the indices, divide by subtracting them, and raise a power to a power by multiplying the indices.",
      "A zero index gives 1. A negative index means the reciprocal of the positive power. A fractional index means a root, so a to the power of one half is the square root of a. To solve an equation with an unknown in the index, write both sides with the same base and equate the indices.",
    ],
    facts: [
      "aᵐ × aⁿ = aᵐ⁺ⁿ, and aᵐ ÷ aⁿ = aᵐ⁻ⁿ.",
      "(aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, and a⁻ⁿ = 1/aⁿ.",
      "a^(1/n) = ⁿ√a, and a^(m/n) = (ⁿ√a)ᵐ.",
    ],
    pitfalls: [
      "Writing (a + b)ⁿ as aⁿ + bⁿ. Powers do not distribute over addition.",
      "Reading 2⁻³ as −8. It equals 1/8.",
    ],
  },
  {
    topic: "Surds",
    summary: "Irrational roots in simplest form, and rationalising denominators.",
    concepts: [
      "A surd is a root that cannot be written exactly as a fraction, such as √2 or ∛5. To simplify a surd, find the largest square factor and take its root out: √72 = √36 × √2 = 6√2. Surds of the same number can be added and subtracted, like terms in algebra.",
      "Products combine under one root: √a × √b = √(ab). A denominator containing a surd is rationalised by multiplying top and bottom by the conjugate, which removes the surd from the bottom. In a final answer the denominator should be rational.",
    ],
    facts: [
      "(√a)² = a, and (√a + √b)(√a − √b) = a − b.",
      "1/(√a + √b) = (√a − √b)/(a − b).",
      "√(a + b) is not equal to √a + √b.",
    ],
    pitfalls: [
      "Splitting a root of a sum, as in √(9 + 16) = 3 + 4. The answer is 5.",
      "Leaving a surd in the denominator of a final answer.",
    ],
  },
  {
    topic: "Logarithms",
    summary: "Logarithms as inverses of powers, the laws of logarithms, and solving equations.",
    concepts: [
      "The logarithm of a number is the power to which a base must be raised to give that number. If b to the power y equals x, then log base b of x equals y. Logarithms turn multiplication into addition and powers into multiplication, which is why they were used for calculation before calculators.",
      "The laws of logarithms follow from the laws of indices. Use them to combine or expand logarithms, and use the change of base rule when a calculator only gives logarithms to base ten. Solve an equation by rewriting it as a single logarithm or as a power.",
    ],
    facts: [
      "log(ab) = log a + log b, and log(a/b) = log a − log b.",
      "log aⁿ = n log a, and log₁₀ 1 = 0.",
      "logb x = log x / log b.",
    ],
    pitfalls: [
      "Writing log(a + b) as log a + log b.",
      "Taking the logarithm of zero or a negative number, which is undefined.",
    ],
  },
  {
    topic: "Percentages",
    summary: "Percentage change, profit and loss, and reverse percentages.",
    concepts: [
      "A percentage is a fraction of 100. To find a percentage of a quantity, multiply the quantity by the percentage divided by 100. A percentage change is the change divided by the original amount, multiplied by 100. Profit and loss percentages are calculated on the cost price, not the selling price.",
      "A reverse percentage asks for the original value when the new value is known. Divide the new value by the multiplier, not by the percentage. If a price rose by 20 per cent to 1200, the original was 1200 ÷ 1.2 = 1000, not 1200 − 240.",
    ],
    facts: [
      "An increase of 20 per cent multiplies by 1.2; a decrease of 15 per cent multiplies by 0.85.",
      "Successive changes multiply: two 10 per cent increases give 1.1 × 1.1 = 1.21.",
      "Percentage profit = profit ÷ cost price × 100.",
    ],
    pitfalls: [
      "Finding 20 per cent of the new price in a reverse percentage problem.",
      "Adding two percentage changes instead of multiplying the multipliers.",
    ],
  },
  {
    topic: "Variation",
    summary: "Direct, inverse and joint variation, and finding the constant of variation.",
    concepts: [
      "Two quantities vary directly when one is a constant multiple of the other: y varies as x means y = kx. They vary inversely when y = k/x, and jointly when y = kxz. The constant k is found from a pair of values, then used to find any other value.",
      "Always find k first. Once you have it, substitute the new value of the known quantity and solve for the unknown. A table of pairs can be checked for direct variation by testing whether y/x stays constant.",
    ],
    facts: [
      "Direct: y ∝ x means y/x is constant.",
      "Inverse: y ∝ 1/x means xy is constant.",
      "If p varies as the square root of q, then p = k√q.",
    ],
    pitfalls: [
      "Substituting into the variation equation before finding k.",
      "Confusing the inverse relation y ∝ 1/x with y ∝ x.",
    ],
  },
  {
    topic: "Quadratics",
    summary: "Solving quadratic equations by factorising, completing the square and the formula.",
    concepts: [
      "A quadratic equation has the form ax² + bx + c = 0. It can be solved by factorising into two brackets, by completing the square, or by the formula x = (−b ± √(b² − 4ac)) / 2a. Factorising is quickest when it works; the formula always works.",
      "The discriminant b² − 4ac tells you how many real roots there are. If it is positive there are two different real roots, if it is zero the roots are equal, and if it is negative there are no real roots. The sum of the roots is −b/a and their product is c/a.",
    ],
    facts: [
      "a² − b² = (a − b)(a + b).",
      "Completing the square: x² + bx = (x + b/2)² − (b/2)².",
      "The turning point of y = ax² + bx + c is at x = −b/2a.",
    ],
    pitfalls: [
      "Sign errors when using −b in the formula.",
      "Dividing both sides by x, which loses the root x = 0.",
    ],
  },
  {
    topic: "Inequalities",
    summary: "Solving linear and quadratic inequalities and showing solutions on a number line.",
    concepts: [
      "Solve a linear inequality as you would an equation, with one important exception: multiplying or dividing both sides by a negative number reverses the inequality sign. Show the solution on a number line with an open circle for < or > and a closed circle for ≤ or ≥.",
      "For a quadratic inequality, first find the roots. Sketch the parabola, which is a U-shape if the coefficient of x² is positive, and read off the region where the curve is above or below the axis. Write the answer as a range or as two ranges.",
    ],
    facts: [
      "x² − 5x + 6 > 0 has roots 2 and 3, and is positive outside them: x < 2 or x > 3.",
      "−2x > 6 gives x < −3.",
      "Integers in a range: list the whole numbers that satisfy both conditions.",
    ],
    pitfalls: [
      "Forgetting to reverse the sign when multiplying or dividing by a negative.",
      "Writing an 'and' range for an 'or' problem.",
    ],
  },
  {
    topic: "Sequences",
    summary: "Arithmetic and geometric progressions: the nth term, sums and the sum to infinity.",
    concepts: [
      "An arithmetic progression adds a constant difference d each term, so the nth term is a + (n − 1)d. Its sum to n terms is n/2 times the first term plus the last term. A geometric progression multiplies by a constant ratio r each term, so the nth term is ar^(n − 1).",
      "The sum of a geometric progression to n terms is a(rⁿ − 1)/(r − 1) when r is not 1. If the ratio is between −1 and 1, the sum to infinity exists and equals a/(1 − r).",
    ],
    facts: [
      "AP: Tₙ = a + (n − 1)d and Sₙ = n/2 (2a + (n − 1)d).",
      "GP: Tₙ = arⁿ⁻¹ and Sₙ = a(rⁿ − 1)/(r − 1).",
      "Sum to infinity: S = a/(1 − r) for |r| < 1.",
    ],
    pitfalls: [
      "Using n instead of n − 1 in the nth-term formula.",
      "Quoting a sum to infinity when |r| is not less than 1.",
    ],
  },
  {
    topic: "Algebra",
    summary: "Expanding and factorising, algebraic fractions and simultaneous equations.",
    concepts: [
      "Expanding removes brackets by multiplying every term in one bracket by every term in the other. Factorising reverses this: take out a common factor first, then look for a difference of two squares or a quadratic that splits into two brackets. Always factorise completely.",
      "Simultaneous equations are solved by elimination, making the coefficient of one unknown the same in both equations, or by substitution, writing one unknown in terms of the other. Algebraic fractions are added and subtracted over a common denominator, and only factors, never terms, can be cancelled.",
    ],
    facts: [
      "(x + a)(x + b) = x² + (a + b)x + ab.",
      "Difference of two squares: a² − b² = (a + b)(a − b).",
      "Cancel only common factors: (x + 2)/2 cannot be simplified to x.",
    ],
    pitfalls: [
      "Cancelling a term that is added to the rest of the numerator.",
      "Forgetting to multiply every term when expanding a bracket.",
    ],
  },
  {
    topic: "Matrices",
    summary: "Matrix addition and multiplication, determinants, inverses and 2 × 2 systems.",
    concepts: [
      "A matrix is a rectangular array of numbers, described by its order: rows by columns. Matrices of the same order are added element by element. Multiplication takes a row of the first matrix with a column of the second, and the number of columns of the first must equal the number of rows of the second.",
      "For a 2 × 2 matrix, the determinant ad − bc tells you whether it has an inverse. The inverse is one over the determinant times the matrix with a and d swapped and b and c negated. If the determinant is zero the matrix is singular and has no inverse.",
    ],
    facts: [
      "Matrix multiplication is not commutative: AB is generally not equal to BA.",
      "(AB)⁻¹ = B⁻¹A⁻¹.",
      "A system of two linear equations can be solved as X = A⁻¹B.",
    ],
    pitfalls: [
      "Swapping a and d but forgetting to negate b and c in the inverse.",
      "Multiplying matrices in the wrong order.",
    ],
  },
  {
    topic: "Vectors",
    summary: "Vector notation, magnitude, addition, the scalar product and perpendicular vectors.",
    concepts: [
      "A vector has both magnitude and direction. In column notation a vector (x, y) moves x units across and y units up. Its magnitude is the square root of x² + y². Vectors are added tip to tail, and a scalar multiple changes the length but keeps the direction, so two vectors are parallel when one is a multiple of the other.",
      "The scalar product of two vectors is a number: a · b = x₁x₂ + y₁y₂, which also equals |a||b| cos θ. Two non-zero vectors are perpendicular exactly when their scalar product is zero. Use it to find an angle between vectors.",
    ],
    facts: [
      "|(x, y)| = √(x² + y²).",
      "a · b = |a||b| cos θ.",
      "Perpendicular vectors: a · b = 0.",
    ],
    pitfalls: [
      "Confusing the scalar product, which is a number, with a vector.",
      "Subtracting the vectors in the wrong order when finding a displacement.",
    ],
  },
  {
    topic: "Coordinate geometry",
    summary: "Distance, midpoint, gradient, equations of straight lines, and parallel and perpendicular lines.",
    concepts: [
      "The distance between two points is found by Pythagoras: the square root of the sum of the squares of the differences in x and y. The midpoint is the average of the coordinates. The gradient is the change in y divided by the change in x, and a line with gradient m and intercept c has equation y = mx + c.",
      "Parallel lines have equal gradients. Perpendicular lines have gradients whose product is −1. To find the equation of a line through a point with a given gradient, substitute into y − y₁ = m(x − x₁).",
    ],
    facts: [
      "Distance = √((x₂ − x₁)² + (y₂ − y₁)²).",
      "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
      "Perpendicular gradients: m₁ × m₂ = −1.",
    ],
    pitfalls: [
      "Subtracting the coordinates in different orders in the numerator and denominator of the gradient.",
      "Using the x-intercept where the y-intercept is needed.",
    ],
  },
  {
    topic: "Trigonometry",
    summary: "Sine, cosine and tangent, the sine and cosine rules, and trigonometric equations.",
    concepts: [
      "In a right-angled triangle, sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent: SOH, CAH, TOA. Angles of elevation and depression are measured from the horizontal, and drawing the triangle is the first step of most problems.",
      "For triangles that are not right-angled, use the sine rule, a/sin A = b/sin B, when you have a pair of opposite sides and angles, and the cosine rule, a² = b² + c² − 2bc cos A, when you have two sides and the included angle. The area is ½ab sin C.",
    ],
    facts: [
      "sin²θ + cos²θ = 1, and tan θ = sin θ / cos θ.",
      "Exact values: sin 30° = ½, cos 60° = ½, tan 45° = 1.",
      "For equations, find the principal angle first, then use the CAST diagram for other solutions in the range.",
    ],
    pitfalls: [
      "Using a calculator set to radians when the question is in degrees.",
      "Forgetting the second solution of a sine equation within the range.",
    ],
  },
  {
    topic: "Circle geometry",
    summary: "Angle properties of circles: the centre, semicircles, cyclic quadrilaterals and tangents.",
    concepts: [
      "The angle at the centre of a circle is twice the angle at the circumference subtended by the same arc. Angles in the same segment are equal, and an angle in a semicircle is a right angle. These results let you find missing angles without measuring.",
      "A tangent meets the radius at a right angle. Two tangents drawn from one external point are equal in length. In a cyclic quadrilateral with all four vertices on the circle, opposite angles add up to 180°.",
    ],
    facts: [
      "Angle at the centre = 2 × angle at the circumference.",
      "Angle in a semicircle = 90°.",
      "Opposite angles of a cyclic quadrilateral sum to 180°.",
    ],
    pitfalls: [
      "Confusing the angle at the centre with the angle at the circumference.",
      "Assuming a line that touches the circle is perpendicular to a chord rather than to the radius.",
    ],
  },
  {
    topic: "Mensuration",
    summary: "Perimeter, area, volume and surface area of plane shapes and solids.",
    concepts: [
      "Area measures the surface inside a shape, and volume measures the space inside a solid. A prism has a constant cross-section, so its volume is the area of the cross-section times its length. A cylinder is a prism with a circular cross-section, and a cone or pyramid has one third the volume of the prism with the same base and height.",
      "Surface area is found by adding the areas of all the faces. For curved surfaces use the curved surface formulae: 2πrh for a cylinder, πrl for a cone, and 4πr² for a sphere, where l is the slant height. The slant height of a cone is found by Pythagoras from r and h.",
    ],
    facts: [
      "Volume of a cone = ⅓πr²h; sphere = ⁴⁄₃πr³.",
      "Cone slant height: l² = r² + h².",
      "Circumference = 2πr = πd.",
    ],
    pitfalls: [
      "Using the diameter where the radius is needed.",
      "Forgetting the one third in the cone and pyramid formulae.",
    ],
  },
  {
    topic: "Area",
    summary: "Area of triangles, quadrilaterals, circles, sectors and composite shapes.",
    concepts: [
      "The area of a triangle is half the base times the perpendicular height, and the height must be perpendicular to the base even when it lies outside the triangle. A rhombus has area half the product of its diagonals, and a trapezium has area half the sum of the parallel sides times the height.",
      "A sector is a fraction of a circle, so its area is the angle divided by 360 times πr². For a composite shape, split it into simple shapes, find each area, then add or subtract as the shape requires.",
    ],
    facts: [
      "Triangle: A = ½bh, or A = ½ab sin C.",
      "Rhombus: A = ½d₁d₂.",
      "Sector: A = (θ/360) × πr².",
    ],
    pitfalls: [
      "Using the slant side of a triangle as its height.",
      "Forgetting to subtract a hole from a composite shape.",
    ],
  },
  {
    topic: "Graphs",
    summary: "Reading and interpreting graphs: gradient as a rate, intercepts and areas.",
    concepts: [
      "A graph shows how one quantity changes with another. The gradient of a straight-line graph is its rate of change. On a distance–time graph the gradient is speed, and on a speed–time graph the gradient is acceleration and the area under the graph is the distance travelled.",
      "Before reading any value, check the scale of each axis, which is often not one unit per square. Find the intercepts where the graph crosses the axes, and state the units of any gradient or area you calculate.",
    ],
    facts: [
      "Gradient = change in y ÷ change in x.",
      "Distance–time: gradient = speed.",
      "Speed–time: area under the graph = distance travelled.",
    ],
    pitfalls: [
      "Reading an axis as one unit per square without checking the scale.",
      "Giving a gradient without its units.",
    ],
  },
  {
    topic: "Differentiation",
    summary: "The gradient of a curve, the rules for differentiating powers, and tangents.",
    concepts: [
      "The derivative dy/dx gives the gradient of a curve at any point. For a power of x, multiply by the power and reduce the power by one. The derivative of a sum is the sum of the derivatives, and the derivative of a constant is zero because a constant does not change.",
      "To find the equation of a tangent, find the gradient by substituting the x-value into dy/dx, then use the point–gradient form y − y₁ = m(x − x₁) with the point on the curve.",
    ],
    facts: [
      "d/dx (xⁿ) = nxⁿ⁻¹.",
      "d/dx (5x³ − 2x + 7) = 15x² − 2.",
      "A tangent has the same gradient as the curve at the point of contact.",
    ],
    pitfalls: [
      "Differentiating a constant term to get a non-zero result.",
      "Forgetting to substitute the x-value into dy/dx before writing the tangent.",
    ],
  },
  {
    topic: "Turning points",
    summary: "Stationary points, where the gradient is zero, and whether they are maxima or minima.",
    concepts: [
      "A turning point, or stationary point, is where the gradient is zero, so dy/dx = 0. To find it, differentiate, set the derivative to zero and solve. The y-value comes from substituting the x-value back into the original equation.",
      "To decide whether a turning point is a maximum or a minimum, check the sign of the second derivative: negative at a maximum and positive at a minimum. Alternatively, check how the gradient changes sign on either side of the point.",
    ],
    facts: [
      "For y = x² − 4x + 7: dy/dx = 2x − 4 = 0 gives x = 2, a minimum.",
      "Maximum: d²y/dx² < 0. Minimum: d²y/dx² > 0.",
      "A turning point is not an x-intercept, even when the curve crosses the axis there.",
    ],
    pitfalls: [
      "Confusing a turning point with the point where the curve crosses an axis.",
      "Stating the x-coordinate without the y-coordinate when asked for the point.",
    ],
  },
  {
    topic: "Integration",
    summary: "Indefinite and definite integrals of powers, and the area under a curve.",
    concepts: [
      "Integration reverses differentiation. For a power of x, increase the power by one and divide by the new power, then add a constant of integration for an indefinite integral. The definite integral from a to b is the value at b minus the value at a, and gives the area between the curve and the x-axis when the curve is above the axis.",
      "When the curve is below the x-axis, the definite integral is negative, so take the area as its absolute value. Always write the limits in the order given, and substitute the upper limit first.",
    ],
    facts: [
      "∫xⁿ dx = xⁿ⁺¹/(n + 1) + c, for n ≠ −1.",
      "∫(3x² + 2) dx = x³ + 2x + c.",
      "∫ from a to b of f(x) dx = F(b) − F(a).",
    ],
    pitfalls: [
      "Forgetting the constant of integration in an indefinite integral.",
      "Reversing the limits, which changes the sign of the answer.",
    ],
  },
  {
    topic: "Probability",
    summary: "Probability of single and combined events, mutually exclusive and independent events.",
    concepts: [
      "The probability of an event is the number of favourable outcomes divided by the total number of equally likely outcomes. It always lies between 0 and 1. The probability that an event does not happen is one minus its probability, which makes the complement useful for the phrase at least one.",
      "For events that cannot both happen, the probabilities add: P(A or B) = P(A) + P(B). For independent events, the probabilities multiply: P(A and B) = P(A) × P(B). In general, P(A or B) = P(A) + P(B) − P(A and B).",
    ],
    facts: [
      "P(A′) = 1 − P(A).",
      "At least one success: 1 − P(no success).",
      "Probabilities of all outcomes in a sample space add to 1.",
    ],
    pitfalls: [
      "Adding probabilities of events that can happen together.",
      "Multiplying probabilities for dependent events, such as drawing two cards without replacement, as if they were independent.",
    ],
  },
  {
    topic: "Statistics",
    summary: "Mean, median, mode and range, and grouped data from frequency tables.",
    concepts: [
      "The mean is the sum of the values divided by the number of values. The median is the middle value after the data are ordered, and the mode is the most frequent value. The range is the largest value minus the smallest, and measures spread.",
      "For grouped data, use the midpoint of each class as its representative value. The estimated mean is the sum of frequency times midpoint, divided by the total frequency. Cumulative frequency and quartiles are read from a cumulative frequency curve.",
    ],
    facts: [
      "Mean = Σx / n. For grouped data, Mean = Σfx / Σf.",
      "Median of n values: the (n + 1)/2 th value in order.",
      "Range = largest − smallest.",
    ],
    pitfalls: [
      "Finding the median without first ordering the data.",
      "Using the class boundaries instead of the class midpoints for grouped data.",
    ],
  },
];
