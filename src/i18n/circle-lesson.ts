type Copy = readonly [english: string, albanian: string];

export const circleChapters: { title: Copy; explanation: Copy; example: Copy; angle: number }[] = [
  {
    title: ['Find your way around', 'Orientohu në rreth'],
    explanation: [
      'Start at (1, 0) and turn the radius of length 1. Positive angles go counterclockwise and negative angles go clockwise. A full turn brings the point back to its start.',
      'Nisu nga (1, 0) dhe rrotullo rrezen me gjatësi 1. Këndet pozitive maten në kahun e kundërt me akrepat e orës, ndërsa këndet negative në kahun e akrepave. Një rrotullim i plotë e kthen pikën në fillim.',
    ],
    example: ['Compare −90° with 270°, then 30° with 390°. Each pair ends at the same point. Add 360° · k (or 2π · k radians) to make k full turns, for any integer k.', 'Krahaso −90° me 270°, pastaj 30° me 390°. Secili çift përfundon në të njëjtën pikë. Shto 360° · k (ose 2π · k radianë) për k rrotullime të plota, për çdo numër të plotë k.'],
    angle: 0,
  },
  {
    title: ['Degrees and radians', 'Shkallët dhe radianët'],
    explanation: [
      'One radian is the angle that cuts off an arc as long as the radius. In general, θ = s/r, where s is the arc length. On the unit circle r = 1, so a full turn measures 2π radians.',
      'Një radian është këndi qendror që pret një hark me gjatësi sa rrezja. Në përgjithësi, θ = s/r, ku s është gjatësia e harkut. Në rrethin njësi r = 1, prandaj një rrotullim i plotë ka 2π radianë.',
    ],
    example: ['180° = π rad. Multiply degrees by π/180 or radians by 180/π. Example: 120° · π/180 = 2π/3 rad.', '180° = π rad. Shumëzo shkallët me π/180 ose radianët me 180/π. Shembull: 120° · π/180 = 2π/3 rad.'],
    angle: 120,
  },
  {
    title: ['Read cosine and sine', 'Lexo kosinusin dhe sinusin'],
    explanation: [
      'The point is P = (cos θ, sin θ). Read cosine along the horizontal axis x and sine along the vertical axis y. The radius has length 1, so x² + y² = 1, which gives cos² θ + sin² θ = 1.',
      'Pika është P = (cos θ, sin θ). Lexo kosinusin në boshtin horizontal x dhe sinusin në boshtin vertikal y. Rrezja ka gjatësi 1, prandaj x² + y² = 1, prej nga del cos² θ + sin² θ = 1.',
    ],
    example: ['Try 30° and 60°. They come from the 30°–60°–90° triangle with sides 1, √3, 2. At 45°, the equal legs give √2/2 on both axes.', 'Provo 30° dhe 60°. Vlerat dalin nga trekëndëshi 30°–60°–90° me brinjë 1, √3, 2. Në 45°, katetet e barabarta japin √2/2 në të dy boshtet.'],
    angle: 30,
  },
  {
    title: ['Quadrants and reference angles', 'Kuadrantet dhe këndet referuese'],
    explanation: [
      'The reference angle is the smaller angle from the terminal ray to the horizontal axis. Use its sine and cosine magnitudes and take signs from the quadrant. For (cos, sin), the signs are I (+,+), II (−,+), III (−,−), IV (+,−). Points on an axis are read directly.',
      'Këndi referues është këndi më i vogël ndërmjet krahut përfundimtar të këndit dhe boshtit horizontal. Merr madhësitë nga këndi referues dhe shenjat nga kuadranti. Për (cos, sin), shenjat janë I (+,+), II (−,+), III (−,−), IV (+,−). Pikat në boshte lexohen drejtpërdrejt.',
    ],
    example: ['At 150°, the reference angle is 180° − 150° = 30°. The point is in quadrant II, so P = (−√3/2, 1/2).', 'Në 150°, këndi referues është 180° − 150° = 30°. Pika është në kuadrantin II, prandaj P = (−√3/2, 1/2).'],
    angle: 150,
  },
  {
    title: ['Tangent and the reciprocals', 'Tangjentja dhe funksionet reciproke'],
    explanation: [
      'tan θ = y/x and cot θ = x/y. Secant is sec θ = 1/x and cosecant is csc θ = 1/y. A function is undefined wherever its denominator is zero. Albanian materials also use tg and ctg.',
      'tg θ = y/x dhe ctg θ = x/y. Sekantja është sec θ = 1/x dhe kosekantja csc θ = 1/y. Funksioni nuk përcaktohet aty ku emëruesi është zero. Në anglisht tg dhe ctg shkruhen edhe tan dhe cot.',
    ],
    example: ['Try 90°: x = 0 and y = 1. Tangent and secant are undefined, cotangent is 0, and cosecant is 1. Tangent and cotangent repeat every π. Secant and cosecant repeat every 2π and their values satisfy |value| ≥ 1.', 'Provo 90°: x = 0 dhe y = 1. Tangjentja dhe sekantja nuk përcaktohen, kotangjentja është 0 dhe kosekantja 1. Tangjentja dhe kotangjentja kanë periodë π. Sekantja dhe kosekantja kanë periodë 2π dhe vlerë absolute të paktën 1.'],
    angle: 90,
  },
  {
    title: ['Turn the circle into a graph', 'Nga rrethi te grafiku'],
    explanation: [
      'The graphs below record the x and y coordinates at each angle. Sine starts at 0 and is odd, so sin(−θ) = −sin θ. Cosine starts at 1 and is even, so cos(−θ) = cos θ. Both have range [−1, 1] and period 2π.',
      'Grafikët më poshtë tregojnë koordinatat x dhe y për çdo kënd. Sinusi nis nga 0 dhe është tek, prandaj sin(−θ) = −sin θ. Kosinusi nis nga 1 dhe është çift, prandaj cos(−θ) = cos θ. Të dy marrin vlera në [−1, 1] dhe kanë periodë 2π.',
    ],
    example: ['To solve sin θ = 1/2, find both points at height 1/2: 30° and 150°. Add 360° · k to each for all solutions. In Studio, multiplying sine by A changes its height while the base period stays 2π.', 'Për të zgjidhur sin θ = 1/2, gjej të dy pikat në lartësinë 1/2: 30° dhe 150°. Shto 360° · k te secili kënd për të gjitha zgjidhjet. Në Studio, shumëzimi i sinusit me A ndryshon lartësinë, ndërsa perioda bazë mbetet 2π.'],
    angle: 210,
  },
];

export const circleQuestions: { prompt: Copy; options: readonly string[]; correct: number; why: Copy }[] = [
  { prompt: ['Which angle ends at the same point as −90°?', 'Cili kënd përfundon në të njëjtën pikë si −90°?'], options: ['90°', '180°', '270°'], correct: 2,
    why: ['−90° + 360° = 270°. Both point straight down.', '−90° + 360° = 270°. Të dy drejtohen poshtë.'] },
  { prompt: ['What is 225° in radians?', 'Sa është 225° në radianë?'], options: ['3π/4', '5π/4', '7π/4'], correct: 1,
    why: ['225° · π/180° = (225 ÷ 45)π/(180 ÷ 45) = 5π/4.', '225° · π/180° = (225 ÷ 45)π/(180 ÷ 45) = 5π/4.'] },
  { prompt: ['What are the coordinates at 45°?', 'Cilat janë koordinatat në 45°?'], options: ['(√2/2, √2/2)', '(1/2, √3/2)', '(√2/2, −√2/2)'], correct: 0,
    why: ['At 45°, x = y > 0. By Pythagoras, x² + y² = 1, so 2x² = 1 and x = y = √2/2.', 'Në 45°, x = y > 0. Sipas teoremës së Pitagorës, x² + y² = 1, pra 2x² = 1 dhe x = y = √2/2.'] },
  { prompt: ['What are the signs of (cos θ, sin θ) at 240°?', 'Cilat janë shenjat e (cos θ, sin θ) në 240°?'], options: ['(+, −)', '(−, +)', '(−, −)'], correct: 2,
    why: ['240° is in quadrant III, where both coordinates are negative.', '240° është në kuadrantin III, ku të dyja koordinatat janë negative.'] },
  { prompt: ['Which pair is undefined at 180°?', 'Cili çift funksionesh nuk përcaktohet në 180°?'], options: ['cos, sin', 'cot, csc', 'tan, sec'], correct: 1,
    why: ['At 180°, y = 0. Both cotangent and cosecant divide by y.', 'Në 180°, y = 0. Si kotangjentja, ashtu edhe kosekantja kanë y në emërues.'] },
  { prompt: ['Where is sin θ = −1/2 in one full turn?', 'Ku vlen sin θ = −1/2 brenda një rrotullimi?'], options: ['30°, 150°', '150°, 330°', '210°, 330°'], correct: 2,
    why: ['The point has height −1/2 in quadrants III and IV. 180° + 30° = 210°, 360° − 30° = 330°.', 'Pika ka lartësi −1/2 në kuadrantet III dhe IV. 180° + 30° = 210°, 360° − 30° = 330°.'] },
];
