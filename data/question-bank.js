export const SUBJECTS = [
  {
    id: 'maths',
    label: 'Maths',
    shortLabel: 'Maths',
    accentVar: '--subject-maths',
    description: 'Number fluency, fractions, ratio, algebra, geometry and multi-step word problems.'
  },
  {
    id: 'english',
    label: 'English & SPaG',
    shortLabel: 'English',
    accentVar: '--subject-english',
    description: 'Grammar, punctuation, spelling, homophones and comprehension devices.'
  },
  {
    id: 'verbal',
    label: 'Verbal Reasoning',
    shortLabel: 'Verbal',
    accentVar: '--subject-verbal',
    description: 'Synonyms, analogies, letter codes, compound words and hidden words.'
  },
  {
    id: 'vocabulary',
    label: 'Vocabulary',
    shortLabel: 'Vocab',
    accentVar: '--subject-vocab',
    description: 'Tier-2 precision words, roots, context clues and shades of meaning.'
  },
  {
    id: 'logic',
    label: 'Non-Verbal & Logic',
    shortLabel: 'Logic',
    accentVar: '--subject-logic',
    description: 'Pattern sequences, deductive puzzles and spatial visualisation.'
  }
];

export const TOPICS = [
  {
    id: 'fractions-decimals-pct',
    subject: 'maths',
    label: 'Fractions, Decimals & Percentages',
    parentTip: 'Keep a quick conversion strip handy (1/4 = 0.25 = 25%, 1/8 = 0.125 = 12.5%) and ask your child to explain which form makes comparing easiest.'
  },
  {
    id: 'number-arithmetic',
    subject: 'maths',
    label: 'Number & Arithmetic',
    parentTip: 'Encourage a quick mental estimate before calculating, then verify order of operations (BIDMAS) step by step on paper.'
  },
  {
    id: 'ratio-algebra-sequences',
    subject: 'maths',
    label: 'Ratio, Algebra & Sequences',
    parentTip: 'Use bar models for ratio problems: find the value of one single part first before multiplying up to the share you need.'
  },
  {
    id: 'geometry-measure',
    subject: 'maths',
    label: 'Geometry & Measure',
    parentTip: 'Always ask your child to say the unit aloud (cm, cm², cm³ or m) and draw a quick rough sketch before plugging numbers into a formula.'
  },
  {
    id: 'word-problems-money',
    subject: 'maths',
    label: 'Word Problems & Money',
    parentTip: 'Have your child underline the question actually asked—many marks are lost stopping after step one of a two-step problem.'
  },
  {
    id: 'grammar-word-classes',
    subject: 'english',
    label: 'Grammar & Word Classes',
    parentTip: 'Test word classes in context by asking what job the word is doing in the sentence rather than memorising fixed lists.'
  },
  {
    id: 'punctuation-mastery',
    subject: 'english',
    label: 'Punctuation Mastery',
    parentTip: 'Read sentences aloud together: natural pauses often reveal commas, colons, semicolons and missing apostrophes immediately.'
  },
  {
    id: 'spelling-homophones',
    subject: 'english',
    label: 'Spelling & Homophones',
    parentTip: 'Pair tricky homophones with a tiny memory hook (e.g., "stationERy has ER like papER"; "principAL is your pAL").'
  },
  {
    id: 'reading-literary-devices',
    subject: 'english',
    label: 'Reading & Literary Devices',
    parentTip: 'When spotting figurative language, ask what picture or mood the writer wanted the reader to feel—not just the technique name.'
  },
  {
    id: 'synonyms-antonyms',
    subject: 'verbal',
    label: 'Synonyms & Antonyms',
    parentTip: 'Before looking at the options, think of a plain everyday meaning for the clue word, then eliminate opposite or unrelated choices.'
  },
  {
    id: 'analogies-odd-one-out',
    subject: 'verbal',
    label: 'Analogies & Odd One Out',
    parentTip: 'Turn analogies into a short bridge sentence (e.g., "A puppy grows into a dog") and test every option against that exact rule.'
  },
  {
    id: 'letter-number-codes',
    subject: 'verbal',
    label: 'Letter & Number Codes',
    parentTip: 'Write A–Z along the top edge of scrap paper once before timed drills and count hops carefully rather than guessing in your head.'
  },
  {
    id: 'compound-hidden-words',
    subject: 'verbal',
    label: 'Compound & Hidden Words',
    parentTip: 'For hidden words, read letter-by-letter across the gap between consecutive words; for compounds, try saying each pair aloud.'
  },
  {
    id: 'tier2-precision-words',
    subject: 'vocabulary',
    label: 'Tier-2 Precision Words',
    parentTip: 'Pick two words from this week and slip them playfully into dinner-table conversation—spoken recall cements meanings faster than copying.'
  },
  {
    id: 'prefixes-suffixes-roots',
    subject: 'vocabulary',
    label: 'Prefixes, Suffixes & Roots',
    parentTip: 'Collect root families together (like aqua-, spec-, bio-, port-): one Latin or Greek root unlocks five to ten unfamiliar 11+ words.'
  },
  {
    id: 'context-clues',
    subject: 'vocabulary',
    label: 'Context Clues',
    parentTip: 'Cover the tricky word and ask your child to invent a simpler substitute that still fits the sentence tone and clues around it.'
  },
  {
    id: 'shades-of-meaning',
    subject: 'vocabulary',
    label: 'Shades of Meaning',
    parentTip: 'Sketch a 1-to-5 "intensity thermometer" line (e.g., chilly → cold → freezing) to spot subtle differences between near-synonyms.'
  },
  {
    id: 'number-pattern-sequences',
    subject: 'logic',
    label: 'Number Pattern Sequences',
    parentTip: 'Write the step differences underneath each jump; if the first row looks uneven, check the differences of the differences.'
  },
  {
    id: 'deductive-logic',
    subject: 'logic',
    label: 'Deductive Logic Puzzles',
    parentTip: 'Jot clues as short symbols or draw simple numbered boxes so working memory stays free for checking every constraint.'
  },
  {
    id: 'spatial-nets-symmetry',
    subject: 'logic',
    label: 'Spatial, Nets & Symmetry',
    parentTip: 'Cut out one quick paper cube net or fold a napkin in half—five minutes of hands-on folding builds lasting mental rotation.'
  }
];

export const COMPANION_APPS = [
  {
    id: '11plus-prep',
    title: 'Grammar Journey (11+ Prep)',
    liveHref: 'https://sahirvhora.github.io/11plus-prep/',
    localHref: null,
    tag: 'Year 5–6 / 11+',
    summary: 'FGP36 Sunday schedule, regional 11+ quiz engine and short daily missions.'
  },
  {
    id: 'year4-prep',
    title: 'Year 4 Prep',
    liveHref: 'https://sahirvhora.github.io/year4-prep/',
    localHref: '../year4-prep/',
    tag: 'Year 4',
    summary: 'Printable Year 4 practice papers and weekly revision PDFs.'
  },
  {
    id: 'kiddoWorkbook',
    title: 'School Quest (Year 5)',
    liveHref: 'https://kiddo-workbook.vercel.app/',
    localHref: null,
    tag: 'Year 5',
    summary: '56 Year 5 lessons, 560 source-backed questions, smart retry and printable topic packs.'
  },
  {
    id: 'daily-word-workout',
    title: 'Daily Word Workout',
    liveHref: 'https://sahirvhora.github.io/daily-word-workout/',
    localHref: '../daily-word-workout/',
    tag: 'Ages 9–11',
    summary: 'Ten curated words each calendar day with A4 Practice & Answer sheets.'
  },
  {
    id: 'worksheet-generator',
    title: 'Worksheet Generator',
    liveHref: 'https://sahirvhora.github.io/worksheet-generator/',
    localHref: '../worksheet-generator/',
    tag: 'Years 1–6',
    summary: '494 UK curriculum topics with printable sheets and interactive quiz mode.'
  },
  {
    id: 'nobel-explorer',
    title: 'Nobel Explorer',
    liveHref: 'https://sahirvhora.github.io/nobel-explorer/',
    localHref: '../nobel-explorer/',
    tag: 'Enrichment',
    summary: 'Explore 1,026 Nobel laureates offline by timeline, world map, search and quiz.'
  }
];

export const QUESTIONS = [
  // =========================================================================
  // MATHS — fractions-decimals-pct (6)
  // =========================================================================
  {
    id: 'm-fdp-1',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What is 3/4 of 64?',
    options: ['36', '42', '48', '52'],
    answerIndex: 2,
    hint: 'Find 1/4 first by dividing 64 by 4, then multiply by 3.',
    explanation: '64 ÷ 4 = 16, and 16 × 3 = 48.'
  },
  {
    id: 'm-fdp-2',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What is 3/8 written as a decimal?',
    options: ['0.325', '0.375', '0.38', '0.425'],
    answerIndex: 1,
    hint: 'Start with 1/8 = 0.125 and multiply by 3.',
    explanation: '1/8 = 0.125, so 3/8 = 3 × 0.125 = 0.375.'
  },
  {
    id: 'm-fdp-3',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What is 25% of £180?',
    options: ['£45', '£40', '£50', '£36'],
    answerIndex: 0,
    hint: '25% is the same as one quarter (÷ 4).',
    explanation: '£180 ÷ 4 = £45.'
  },
  {
    id: 'm-fdp-4',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Work out 2/5 + 1/10 in its simplest form.',
    options: ['3/15', '3/10', '2/5', '1/2'],
    answerIndex: 3,
    hint: 'Convert 2/5 into tenths before adding.',
    explanation: '2/5 = 4/10, so 4/10 + 1/10 = 5/10, which simplifies to 1/2.'
  },
  {
    id: 'm-fdp-5',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Which value is the largest?',
    options: ['0.62', '3/5', '58%', '5/8'],
    answerIndex: 3,
    hint: 'Convert all four values into decimals to compare fairly.',
    explanation: '3/5 = 0.60, 58% = 0.58, 0.62 = 0.62 and 5/8 = 0.625, so 5/8 is largest.'
  },
  {
    id: 'm-fdp-6',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What is 15% of 240?',
    options: ['30', '36', '42', '48'],
    answerIndex: 1,
    hint: 'Find 10% first, halve it to get 5%, then add the two together.',
    explanation: '10% of 240 is 24 and 5% is 12. Together, 24 + 12 = 36.'
  },

  // =========================================================================
  // MATHS — number-arithmetic (6)
  // =========================================================================
  {
    id: 'm-na-1',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Calculate 4,500 − 1,680.',
    options: ['2,720', '2,820', '2,920', '3,180'],
    answerIndex: 1,
    hint: 'Subtract 1,700 first, then add back 20.',
    explanation: '4,500 − 1,700 = 2,800, and 2,800 + 20 = 2,820.'
  },
  {
    id: 'm-na-2',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What is 36 × 7?',
    options: ['242', '248', '252', '262'],
    answerIndex: 2,
    hint: 'Split 36 into 30 and 6, multiply each by 7, and add.',
    explanation: '30 × 7 = 210 and 6 × 7 = 42, so 210 + 42 = 252.'
  },
  {
    id: 'm-na-3',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Round 6,472 to the nearest hundred.',
    options: ['6,400', '6,500', '6,470', '7,000'],
    answerIndex: 1,
    hint: 'Look at the tens digit (7) to decide whether to round up or down.',
    explanation: 'Because the tens digit is 7 (5 or more), 6,472 rounds up to 6,500.'
  },
  {
    id: 'm-na-4',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which of these numbers is a prime number?',
    options: ['21', '27', '29', '33'],
    answerIndex: 2,
    hint: 'Test dividing each number by 3.',
    explanation: '21 = 3 × 7, 27 = 3 × 9 and 33 = 3 × 11. Only 29 has exactly two factors: 1 and 29.'
  },
  {
    id: 'm-na-5',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Work out 4 + 3 × 5 using the correct order of operations.',
    options: ['35', '19', '27', '23'],
    answerIndex: 1,
    hint: 'Multiply before you add (BIDMAS).',
    explanation: 'Do 3 × 5 = 15 first, then 4 + 15 = 19.'
  },
  {
    id: 'm-na-6',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What is the lowest common multiple (LCM) of 6 and 8?',
    options: ['12', '16', '24', '48'],
    answerIndex: 2,
    hint: 'List multiples of 8 (8, 16, 24…) until one divides exactly by 6.',
    explanation: 'Multiples of 6 are 6, 12, 18, 24. Multiples of 8 are 8, 16, 24. The lowest shared multiple is 24.'
  },

  // =========================================================================
  // MATHS — ratio-algebra-sequences (6)
  // =========================================================================
  {
    id: 'm-ras-1',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: '35 sweets are shared in the ratio 2 : 3. How many sweets are in the larger share?',
    options: ['14', '18', '21', '25'],
    answerIndex: 2,
    hint: 'Add the ratio parts (2 + 3 = 5) to find one part first.',
    explanation: 'One part is 35 ÷ 5 = 7 sweets, so the larger share (3 parts) is 3 × 7 = 21 sweets.'
  },
  {
    id: 'm-ras-2',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Solve: 4x + 5 = 29. What is x?',
    options: ['5', '6', '7', '8'],
    answerIndex: 1,
    hint: 'Take away 5 from both sides first, then divide by 4.',
    explanation: '4x = 29 − 5 = 24, so x = 24 ÷ 4 = 6.'
  },
  {
    id: 'm-ras-3',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'If a = 5 and b = 4, what is the value of 2a + 3b?',
    options: ['22', '23', '24', '26'],
    answerIndex: 0,
    hint: 'Work out 2 × a and 3 × b separately, then add them.',
    explanation: '2 × 5 = 10 and 3 × 4 = 12, so 10 + 12 = 22.'
  },
  {
    id: 'm-ras-4',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'What is the next number in the sequence: 3, 6, 11, 18, 27, ?',
    options: ['34', '36', '38', '40'],
    answerIndex: 2,
    hint: 'Check the gap between each pair of consecutive numbers.',
    explanation: 'The gaps increase by 2 each time: +3, +5, +7, +9, so the next gap is +11. 27 + 11 = 38.'
  },
  {
    id: 'm-ras-5',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Three identical notebooks cost £4.50. How much do five notebooks cost?',
    options: ['£6.75', '£7.50', '£7.75', '£8.25'],
    answerIndex: 1,
    hint: 'Find the cost of one notebook first.',
    explanation: 'One notebook costs £4.50 ÷ 3 = £1.50. Five cost 5 × £1.50 = £7.50.'
  },
  {
    id: 'm-ras-6',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: '£60 is shared between three friends in the ratio 1 : 2 : 3. What is the middle share?',
    options: ['£10', '£20', '£25', '£30'],
    answerIndex: 1,
    hint: 'There are 1 + 2 + 3 = 6 equal parts in total.',
    explanation: 'Each part is £60 ÷ 6 = £10, so the middle share (2 parts) is £20.'
  },

  // =========================================================================
  // MATHS — geometry-measure (6)
  // =========================================================================
  {
    id: 'm-gm-1',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What is the perimeter of a rectangle measuring 9 cm by 6 cm?',
    options: ['15 cm', '24 cm', '30 cm', '54 cm'],
    answerIndex: 2,
    hint: 'Perimeter goes all the way around all four sides.',
    explanation: '9 + 6 + 9 + 6 = 30 cm (or 2 × (9 + 6) = 30 cm).'
  },
  {
    id: 'm-gm-2',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What is the area of a triangle with base 10 cm and perpendicular height 6 cm?',
    options: ['16 cm²', '30 cm²', '45 cm²', '60 cm²'],
    answerIndex: 1,
    hint: 'Use (base × height) ÷ 2.',
    explanation: '(10 × 6) ÷ 2 = 60 ÷ 2 = 30 cm².'
  },
  {
    id: 'm-gm-3',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Two angles in a triangle measure 48° and 72°. What is the third angle?',
    options: ['60°', '58°', '64°', '70°'],
    answerIndex: 0,
    hint: 'Angles inside any triangle add up to 180°.',
    explanation: '48° + 72° = 120°, and 180° − 120° = 60°.'
  },
  {
    id: 'm-gm-4',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What is the volume of a cuboid measuring 5 cm × 4 cm × 3 cm?',
    options: ['12 cm³', '36 cm³', '48 cm³', '60 cm³'],
    answerIndex: 3,
    hint: 'Multiply length × width × height.',
    explanation: '5 × 4 = 20, and 20 × 3 = 60 cm³.'
  },
  {
    id: 'm-gm-5',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Convert 2.45 kilometres into metres.',
    options: ['245 m', '2,045 m', '2,450 m', '24,500 m'],
    answerIndex: 2,
    hint: '1 kilometre equals 1,000 metres.',
    explanation: '2.45 × 1,000 = 2,450 m.'
  },
  {
    id: 'm-gm-6',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'What is the size of one interior angle of a regular hexagon?',
    options: ['90°', '108°', '120°', '135°'],
    answerIndex: 2,
    hint: 'A hexagon splits into 4 triangles (4 × 180° = 720°), shared equally across 6 angles.',
    explanation: '720° ÷ 6 = 120° for each interior angle of a regular hexagon.'
  },

  // =========================================================================
  // MATHS — word-problems-money (6)
  // =========================================================================
  {
    id: 'm-wpm-1',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'A bus leaves at 08:45 and the journey takes 52 minutes. What time does it arrive?',
    options: ['09:27', '09:37', '09:42', '09:47'],
    answerIndex: 1,
    hint: 'Add 15 minutes to reach 09:00, then add the remaining minutes.',
    explanation: '52 − 15 = 37 minutes left after 09:00, so the bus arrives at 09:37.'
  },
  {
    id: 'm-wpm-2',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 4,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Maya buys 3 books at £4.75 each and pays with a £20 note. How much change should she get?',
    options: ['£4.75', '£5.25', '£5.75', '£6.25'],
    answerIndex: 2,
    hint: 'Multiply £4.75 by 3 first (think £5 × 3 minus 75p).',
    explanation: '3 × £4.75 = £14.25. Then £20.00 − £14.25 = £5.75 change.'
  },
  {
    id: 'm-wpm-3',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What is the mean of these five test scores: 12, 16, 18, 22, 27?',
    options: ['18', '19', '20', '21'],
    answerIndex: 1,
    hint: 'Add all five numbers together, then divide by 5.',
    explanation: '12 + 16 + 18 + 22 + 27 = 95, and 95 ÷ 5 = 19.'
  },
  {
    id: 'm-wpm-4',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'A train travels at a steady speed of 60 mph for 2 hours 30 minutes. How far does it travel?',
    options: ['120 miles', '140 miles', '150 miles', '180 miles'],
    answerIndex: 2,
    hint: '60 miles in each hour plus half of 60 for the 30 minutes.',
    explanation: '2 hours = 120 miles and 30 minutes = 30 miles. Total distance = 150 miles.'
  },
  {
    id: 'm-wpm-5',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'A jacket normally costs £32. In a sale it has 25% off. What is the sale price?',
    options: ['£24', '£25', '£26', '£28'],
    answerIndex: 0,
    hint: 'Find 25% (one quarter) of £32 and subtract it.',
    explanation: '25% of £32 is £8, so £32 − £8 = £24.'
  },
  {
    id: 'm-wpm-6',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'A water tank is 4/5 full and holds 36 litres. How many litres does it hold when completely full?',
    options: ['40 litres', '42 litres', '44 litres', '45 litres'],
    answerIndex: 3,
    hint: 'Find 1/5 of the tank first by dividing 36 by 4.',
    explanation: '1/5 = 36 ÷ 4 = 9 litres, so 5/5 (full) = 9 × 5 = 45 litres.'
  },

  // =========================================================================
  // ENGLISH & SPaG — grammar-word-classes (6)
  // =========================================================================
  {
    id: 'e-gwc-1',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word is the fronted adverbial in: "Silently, the owl glided across the meadow."?',
    options: ['Silently', 'the owl', 'glided', 'across the meadow'],
    answerIndex: 0,
    hint: 'Look at the word at the start of the sentence followed by a comma.',
    explanation: '"Silently" sits at the front of the sentence to tell us how the owl glided.'
  },
  {
    id: 'e-gwc-2',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'In "The old bridge creaked beneath their boots", which word is a preposition?',
    options: ['old', 'creaked', 'beneath', 'their'],
    answerIndex: 2,
    hint: 'A preposition shows position, time or direction.',
    explanation: '"Beneath" shows the position of the boots relative to the bridge.'
  },
  {
    id: 'e-gwc-3',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Identify the subordinate clause in: "Although it was chilly, we walked to the park."',
    options: ['we walked to the park', 'Although it was chilly', 'it was chilly', 'to the park'],
    answerIndex: 1,
    hint: 'Which part cannot stand on its own as a complete sentence?',
    explanation: '"Although it was chilly" begins with a subordinating conjunction and depends on the main clause.'
  },
  {
    id: 'e-gwc-4',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word is an abstract noun?',
    options: ['trophy', 'courage', 'stadium', 'whistle'],
    answerIndex: 1,
    hint: 'Abstract nouns name feelings, ideas or qualities you cannot touch.',
    explanation: '"Courage" is a quality you cannot see or touch, unlike trophy, stadium or whistle.'
  },
  {
    id: 'e-gwc-5',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which sentence is written in the passive voice?',
    options: [
      'The chef baked the sourdough loaf.',
      'The sourdough loaf was baked by the chef.',
      'The chef carefully sliced the warm loaf.',
      'Everyone enjoyed the warm sourdough loaf.'
    ],
    answerIndex: 1,
    hint: 'In passive sentences, the object becomes the subject receiving the action.',
    explanation: '"The sourdough loaf was baked by the chef" puts the receiver of the action first.'
  },
  {
    id: 'e-gwc-6',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which word is a modal verb in: "You should check your answers twice."?',
    options: ['You', 'should', 'check', 'twice'],
    answerIndex: 1,
    hint: 'Modal verbs show possibility, advice or necessity (like might, must, could).',
    explanation: '"Should" is a modal verb expressing advice or obligation.'
  },

  // =========================================================================
  // ENGLISH & SPaG — punctuation-mastery (6)
  // =========================================================================
  {
    id: 'e-pm-1',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which sentence uses a semicolon correctly?',
    options: [
      'I packed apples; and oranges.',
      'The bell rang; everyone lined up quietly.',
      'She bought; a blue ruler and a pen.',
      'Although it rained; we stayed outside.'
    ],
    answerIndex: 1,
    hint: 'Both sides of a semicolon must be able to stand alone as complete sentences.',
    explanation: '"The bell rang" and "everyone lined up quietly" are two closely linked main clauses.'
  },
  {
    id: 'e-pm-2',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Choose the sentence that uses an apostrophe for plural possession correctly.',
    options: [
      'The dog’s bowls were all empty.',
      'The dogs bowl’s were all empty.',
      'The dogs’ bowls were all empty.',
      'The dogs bowls were all empty’s.'
    ],
    answerIndex: 2,
    hint: 'If there is more than one dog, place the apostrophe after the plural "s".',
    explanation: '"The dogs’ bowls" shows the bowls belonging to several dogs.'
  },
  {
    id: 'e-pm-3',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which punctuation mark best fills the gap: "There were three items in the kit ___ a torch, a map and a compass."',
    options: ['semicolon (;)', 'colon (:)', 'apostrophe (’)', 'question mark (?)'],
    answerIndex: 1,
    hint: 'A complete clause introduces a list immediately after it.',
    explanation: 'A colon (:) introduces a list after a complete introductory clause.'
  },
  {
    id: 'e-pm-4',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which sentence punctuates direct speech correctly?',
    options: [
      '"Where are my gloves" asked Sam.',
      '"Where are my gloves?" asked Sam.',
      '"Where are my gloves?, asked Sam."',
      'Where are my gloves? "asked Sam".'
    ],
    answerIndex: 1,
    hint: 'The question mark belongs inside the inverted commas.',
    explanation: '"Where are my gloves?" asked Sam. places the question mark inside the closing speech marks.'
  },
  {
    id: 'e-pm-5',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'In "My brother — who lives in Leeds — is visiting", what job do the dashes do?',
    options: [
      'Separate a list of items',
      'Show possession',
      'Mark parenthesis (extra information)',
      'Join a compound word'
    ],
    answerIndex: 2,
    hint: 'Try reading the sentence with the words between the dashes removed.',
    explanation: 'The paired dashes add extra information (parenthesis) without breaking the main sentence.'
  },
  {
    id: 'e-pm-6',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Choose the correct word to complete: "The robin flapped ___ wings and flew off."',
    options: ['it’s', 'its', 'its’', 'it is'],
    answerIndex: 1,
    hint: '"It’s" always means "it is" or "it has".',
    explanation: 'Possessive "its" has no apostrophe: "flapped its wings".'
  },

  // =========================================================================
  // ENGLISH & SPaG — spelling-homophones (6)
  // =========================================================================
  {
    id: 'e-sh-1',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word correctly completes: "They left ___ coats on the bench."?',
    options: ['there', 'they’re', 'their', 'theirs'],
    answerIndex: 2,
    hint: 'Choose the possessive determiner meaning "belonging to them".',
    explanation: '"Their" shows the coats belong to them.'
  },
  {
    id: 'e-sh-2',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which spelling is correct?',
    options: ['accomodate', 'accommodate', 'acommodate', 'accommadate'],
    answerIndex: 1,
    hint: 'Remember: big enough for double c and double m.',
    explanation: '"Accommodate" has two c’s and two m’s.'
  },
  {
    id: 'e-sh-3',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which sentence uses "practice" or "practise" correctly in British English?',
    options: [
      'I need to practice my violin tonight.',
      'Football practise starts at four o’clock.',
      'I need to practise my violin tonight.',
      'She went to the doctor’s practise.'
    ],
    answerIndex: 2,
    hint: 'In British English, "practise" (with s) is the verb; "practice" (with c) is the noun.',
    explanation: '"I need to practise" uses the verb ending in -se.'
  },
  {
    id: 'e-sh-4',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 4,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Choose the right word: "We bought new pencils and notebooks from the ___ shop."',
    options: ['stationary', 'stationery', 'stashionary', 'statinery'],
    answerIndex: 1,
    hint: 'Think of the "-er" in papER and writER.',
    explanation: '"Stationery" means writing materials; "stationary" means not moving.'
  },
  {
    id: 'e-sh-5',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which spelling is correct?',
    options: ['definately', 'definetly', 'definitely', 'definitly'],
    answerIndex: 2,
    hint: 'Look for the word "finite" hiding inside the spelling.',
    explanation: '"Definitely" is built from "de + finite + ly".'
  },
  {
    id: 'e-sh-6',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Choose the right word: "The sudden rain will ___ the cricket match."',
    options: ['effect', 'affect', 'afflict', 'reflect'],
    answerIndex: 1,
    hint: 'Here we need a verb meaning "to change or influence".',
    explanation: '"Affect" is usually the verb (to influence); "effect" is usually the noun (the result).'
  },

  // =========================================================================
  // ENGLISH & SPaG — reading-literary-devices (6)
  // =========================================================================
  {
    id: 'e-rld-1',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: '"The wind whispered secrets through the pines." Which technique is used here?',
    options: ['Simile', 'Personification', 'Hyperbole', 'Onomatopoeia'],
    answerIndex: 1,
    hint: 'Does the wind literally have a human voice to whisper?',
    explanation: 'Giving a human action (whispering) to the wind is personification.'
  },
  {
    id: 'e-rld-2',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: '"Her laugh was as bright as morning sunlight." This is a:',
    options: ['Metaphor', 'Simile', 'Alliteration', 'Oxymoron'],
    answerIndex: 1,
    hint: 'Notice the comparison word "as".',
    explanation: 'A simile compares two things using "like" or "as".'
  },
  {
    id: 'e-rld-3',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: '"The classroom was a buzzing beehive before assembly." This is a:',
    options: ['Metaphor', 'Simile', 'Rhyme', 'Hyperbole'],
    answerIndex: 0,
    hint: 'It states directly that one thing IS another.',
    explanation: 'Calling the classroom "a buzzing beehive" without using "like" or "as" is a metaphor.'
  },
  {
    id: 'e-rld-4',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: '"I have told you a million times to tidy your desk!" is an example of:',
    options: ['Alliteration', 'Hyperbole', 'Personification', 'Pun'],
    answerIndex: 1,
    hint: 'It is a dramatic exaggeration for effect.',
    explanation: 'Hyperbole is deliberate exaggeration that is not meant literally.'
  },
  {
    id: 'e-rld-5',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: '"Crash! Bang! Sizzle!" are examples of:',
    options: ['Metaphors', 'Onomatopoeia', 'Similes', 'Rhetorical questions'],
    answerIndex: 1,
    hint: 'Say the words aloud and listen to what they imitate.',
    explanation: 'Onomatopoeia uses words that imitate real-life sounds.'
  },
  {
    id: 'e-rld-6',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'A leaflet written to encourage families to recycle more has what main purpose?',
    options: ['To entertain', 'To persuade', 'To recount', 'To define'],
    answerIndex: 1,
    hint: 'Ask what the writer wants the reader to do after reading.',
    explanation: 'Encouraging readers to change behaviour means the main purpose is to persuade.'
  },

  // =========================================================================
  // VERBAL REASONING — synonyms-antonyms (6)
  // =========================================================================
  {
    id: 'v-sa-1',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Choose the best SYNONYM (closest meaning) for "reluctant".',
    options: ['eager', 'unwilling', 'cheerful', 'certain'],
    answerIndex: 1,
    hint: 'If you are reluctant to leave, do you want to go or stay?',
    explanation: '"Reluctant" means hesitant or unwilling.'
  },
  {
    id: 'v-sa-2',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Choose the best ANTONYM (opposite meaning) for "generous".',
    options: ['kind', 'wealthy', 'stingy', 'polite'],
    answerIndex: 2,
    hint: 'Think of someone who hates sharing.',
    explanation: '"Stingy" means unwilling to give or share, the opposite of generous.'
  },
  {
    id: 'v-sa-3',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Choose the best SYNONYM for "fragile".',
    options: ['sturdy', 'delicate', 'enormous', 'glossy'],
    answerIndex: 1,
    hint: 'What sticker goes on a parcel full of glass?',
    explanation: '"Fragile" means easily broken or delicate.'
  },
  {
    id: 'v-sa-4',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Choose the best ANTONYM for "ancient".',
    options: ['historic', 'modern', 'wooden', 'forgotten'],
    answerIndex: 1,
    hint: '"Ancient" means very old.',
    explanation: '"Modern" relates to the present day, the opposite of ancient.'
  },
  {
    id: 'v-sa-5',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Choose the best SYNONYM for "scarce".',
    options: ['rare', 'noisy', 'plentiful', 'bright'],
    answerIndex: 0,
    hint: 'Water can be scarce in a desert.',
    explanation: '"Scarce" means in short supply or rare.'
  },
  {
    id: 'v-sa-6',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Choose the best ANTONYM for "conceal".',
    options: ['hide', 'reveal', 'whisper', 'repair'],
    answerIndex: 1,
    hint: '"Conceal" means to keep out of sight.',
    explanation: '"Reveal" means to make visible or known, the opposite of conceal.'
  },

  // =========================================================================
  // VERBAL REASONING — analogies-odd-one-out (6)
  // =========================================================================
  {
    id: 'v-aoo-1',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Glove is to hand as boot is to _____.',
    options: ['coat', 'foot', 'head', 'scarf'],
    answerIndex: 1,
    hint: 'Which body part wears a boot?',
    explanation: 'A glove covers a hand; a boot covers a foot.'
  },
  {
    id: 'v-aoo-2',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word is the odd one out?',
    options: ['oak', 'birch', 'willow', 'daisy'],
    answerIndex: 3,
    hint: 'Three belong to the same tall plant group.',
    explanation: 'Oak, birch and willow are trees; a daisy is a small flower.'
  },
  {
    id: 'v-aoo-3',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Author is to novel as composer is to _____.',
    options: ['symphony', 'gallery', 'theatre', 'brush'],
    answerIndex: 0,
    hint: 'What creative work does a composer write?',
    explanation: 'An author writes a novel; a composer writes a symphony.'
  },
  {
    id: 'v-aoo-4',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which word is the odd one out?',
    options: ['triangle', 'rectangle', 'cube', 'pentagon'],
    answerIndex: 2,
    hint: 'Check how many dimensions each shape has.',
    explanation: 'Triangle, rectangle and pentagon are 2D shapes; a cube is a 3D shape.'
  },
  {
    id: 'v-aoo-5',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Thermometer is to temperature as odometer is to _____.',
    options: ['rainfall', 'distance', 'wind speed', 'altitude'],
    answerIndex: 1,
    hint: 'You find an odometer on a car dashboard showing miles travelled.',
    explanation: 'A thermometer measures temperature; an odometer measures distance travelled.'
  },
  {
    id: 'v-aoo-6',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which word is the odd one out?',
    options: ['sprint', 'gallop', 'wander', 'dash'],
    answerIndex: 2,
    hint: 'Compare the speed of each movement word.',
    explanation: 'Sprint, gallop and dash all describe fast movement; wander means to walk slowly without a fixed route.'
  },

  // =========================================================================
  // VERBAL REASONING — letter-number-codes (6)
  // =========================================================================
  {
    id: 'v-lnc-1',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Using A = 1, B = 2, C = 3 … Z = 26, if CAT = 3 + 1 + 20 = 24, what is DOG?',
    options: ['24', '25', '26', '28'],
    answerIndex: 2,
    hint: 'D = 4, O = 15 and G = 7.',
    explanation: '4 + 15 + 7 = 26.'
  },
  {
    id: 'v-lnc-2',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'In a code, every letter moves forward 2 places (BOOK becomes DQQM). What does JUMP become?',
    options: ['KVQN', 'LWOR', 'LWNQ', 'MXPS'],
    answerIndex: 1,
    hint: 'Count +2 from J, U, M and P in turn.',
    explanation: 'J→L, U→W, M→O, P→R gives LWOR.'
  },
  {
    id: 'v-lnc-3',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'In a mirror code (A ↔ Z, B ↔ Y, C ↔ X), CAT is written XZG. How is DOG written?',
    options: ['WLT', 'VLT', 'WKT', 'XMU'],
    answerIndex: 0,
    hint: 'D is 4th from A, so match it with the 4th letter from Z.',
    explanation: 'D ↔ W, O ↔ L and G ↔ T, so DOG becomes WLT.'
  },
  {
    id: 'v-lnc-4',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'If RAIN = 4125 and TRAIN = 74125, what code represents TAR?',
    options: ['741', '714', '417', '174'],
    answerIndex: 1,
    hint: 'Compare TRAIN with RAIN to find T first.',
    explanation: 'T = 7, A = 1 and R = 4, so TAR = 714.'
  },
  {
    id: 'v-lnc-5',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'In a code, EPH decodes to DOG by stepping each letter back 1 place. What does DBU decode to?',
    options: ['BAT', 'CAR', 'CAT', 'BUS'],
    answerIndex: 2,
    hint: 'Step back one letter from D, B and U.',
    explanation: 'D→C, B→A, U→T gives CAT.'
  },
  {
    id: 'v-lnc-6',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'A code shifts the 1st letter +1, 2nd letter +2, and 3rd letter +3 (BED becomes CGG). How is SUN coded?',
    options: ['TVO', 'TWQ', 'TVQ', 'UXR'],
    answerIndex: 1,
    hint: 'S + 1 = T, U + 2 = W, N + 3 = ?.',
    explanation: 'S+1 = T, U+2 = W and N+3 = Q, giving TWQ.'
  },

  // =========================================================================
  // VERBAL REASONING — compound-hidden-words (6)
  // =========================================================================
  {
    id: 'v-chw-1',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word fits both gaps to form two compound words: (FOOT _____) (_____ ROOM)?',
    options: ['PRINT', 'BALL', 'STEP', 'PATH'],
    answerIndex: 1,
    hint: 'Try saying each word in front of ROOM.',
    explanation: 'FOOTBALL and BALLROOM are both common compound words.'
  },
  {
    id: 'v-chw-2',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word fits both gaps: (RAIN _____) (_____ TIE)?',
    options: ['DROP', 'COAT', 'BOW', 'FALL'],
    answerIndex: 2,
    hint: 'Think of something colourful in the sky and something worn at a party.',
    explanation: 'RAINBOW and BOWTIE both use BOW.'
  },
  {
    id: 'v-chw-3',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which word fits both gaps: (PLAY _____) (_____ FLOOR)?',
    options: ['GROUND', 'ROOM', 'MATE', 'TIME'],
    answerIndex: 0,
    hint: 'Schools have the first one; buildings have the second one.',
    explanation: 'PLAYGROUND and GROUNDFLOOR both use GROUND.'
  },
  {
    id: 'v-chw-4',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word fits both gaps: (NOTE _____) (_____ MARK)?',
    options: ['PAD', 'CASE', 'LINE', 'BOOK'],
    answerIndex: 3,
    hint: 'You write in the first one and tuck the second one between pages.',
    explanation: 'NOTEBOOK and BOOKMARK both use BOOK.'
  },
  {
    id: 'v-chw-5',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Find the hidden 4-letter word spanning two consecutive words: "Look at the fast arrow."',
    options: ['LOOK', 'FAST', 'STAR', 'AROW'],
    answerIndex: 2,
    hint: 'Look across the gap between "fast" and "arrow".',
    explanation: 'fa[ST AR]row hides the word STAR.'
  },
  {
    id: 'v-chw-6',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Find the hidden 4-letter word spanning two consecutive words: "The warm yellow sun shone."',
    options: ['ARMY', 'WARM', 'YELL', 'SHON'],
    answerIndex: 0,
    hint: 'Look across the gap between "warm" and "yellow".',
    explanation: 'w[ARM Y]ellow hides the word ARMY.'
  },

  // =========================================================================
  // VOCABULARY — tier2-precision-words (6)
  // =========================================================================
  {
    id: 'voc-t2-1',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What does "diligent" mean?',
    options: [
      'Showing steady care and effort',
      'Forgetting things quickly',
      'Speaking in a loud voice',
      'Feeling nervous in crowds'
    ],
    answerIndex: 0,
    hint: 'Teachers often praise a diligent pupil who checks every answer.',
    explanation: 'A diligent person works steadily and carefully.'
  },
  {
    id: 'voc-t2-2',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What does "peculiar" mean?',
    options: ['Completely ordinary', 'Strange or unusual', 'Very shiny', 'Extremely heavy'],
    answerIndex: 1,
    hint: 'If a sound seems peculiar, it surprises you.',
    explanation: '"Peculiar" means odd, strange or unusual.'
  },
  {
    id: 'voc-t2-3',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What does "abundant" mean?',
    options: ['Missing completely', 'Broken in half', 'Plentiful or more than enough', 'Hidden underground'],
    answerIndex: 2,
    hint: 'Think of an abundant harvest full of fruit.',
    explanation: '"Abundant" means available in large quantities.'
  },
  {
    id: 'voc-t2-4',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What does "cautious" mean?',
    options: ['Careful to avoid danger', 'Rushing without thinking', 'Cheerful and playful', 'Easily bored'],
    answerIndex: 0,
    hint: 'Crossing an icy path requires cautious steps.',
    explanation: '"Cautious" means careful and watchful to avoid risk.'
  },
  {
    id: 'voc-t2-5',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'What does "resilient" mean?',
    options: [
      'Able to recover quickly from difficulties',
      'Always arriving early',
      'Unwilling to listen',
      'Likely to melt in heat'
    ],
    answerIndex: 0,
    hint: 'Think of a rubber band or a learner who bounces back after a mistake.',
    explanation: '"Resilient" describes someone or something that recovers well from setbacks.'
  },
  {
    id: 'voc-t2-6',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'What does "meticulous" mean?',
    options: [
      'Messy and rushed',
      'Showing great attention to detail',
      'Afraid of heights',
      'Generous with money'
    ],
    answerIndex: 1,
    hint: 'A watchmaker needs meticulous hands.',
    explanation: '"Meticulous" means very careful and precise about tiny details.'
  },

  // =========================================================================
  // VOCABULARY — prefixes-suffixes-roots (6)
  // =========================================================================
  {
    id: 'voc-psr-1',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'The prefix "sub-" (as in submarine, subway) means:',
    options: ['above', 'under or below', 'together', 'before'],
    answerIndex: 1,
    hint: 'Where does a submarine travel?',
    explanation: '"Sub-" comes from Latin meaning under or below.'
  },
  {
    id: 'voc-psr-2',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'The Greek root "aqua" (as in aquarium, aquatic) relates to:',
    options: ['air', 'water', 'light', 'sound'],
    answerIndex: 1,
    hint: 'Think about what fills an aquarium.',
    explanation: '"Aqua" means water.'
  },
  {
    id: 'voc-psr-3',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What does the suffix "-less" add to a root word (like fearless, endless)?',
    options: ['full of', 'without', 'made of', 'twice'],
    answerIndex: 1,
    hint: 'If a road seems endless, it has no end.',
    explanation: '"-less" means without (e.g., fearless = without fear).'
  },
  {
    id: 'voc-psr-4',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'The Latin root "port" (as in transport, portable, export) means:',
    options: ['to carry', 'to write', 'to see', 'to sleep'],
    answerIndex: 0,
    hint: 'What can you easily do with a portable speaker?',
    explanation: '"Port" means to carry (transport = carry across).'
  },
  {
    id: 'voc-psr-5',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'The prefix "tri-" (as in triangle, tripod, tricycle) means:',
    options: ['two', 'three', 'four', 'five'],
    answerIndex: 1,
    hint: 'Count the wheels on a tricycle.',
    explanation: '"Tri-" means three.'
  },
  {
    id: 'voc-psr-6',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'The root "spec" (as in inspect, spectacles, spectator) relates to:',
    options: ['hearing', 'running', 'looking or seeing', 'cooking'],
    answerIndex: 2,
    hint: 'What does a spectator do at a football match?',
    explanation: '"Spec" comes from Latin meaning to look or watch.'
  },

  // =========================================================================
  // VOCABULARY — context-clues (6)
  // =========================================================================
  {
    id: 'voc-cc-1',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: '"After the arid summer with no rain for months, the pond cracked dry." What does "arid" mean?',
    options: ['freezing cold', 'extremely dry', 'windy and stormy', 'muddy and flooded'],
    answerIndex: 1,
    hint: 'Notice the clue "with no rain for months".',
    explanation: 'The dry, rainless context shows that "arid" means extremely dry.'
  },
  {
    id: 'voc-cc-2',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: '"Although Leo felt trepidation before the piano recital, he bowed calmly at the end." "Trepidation" means:',
    options: ['excitement', 'fear or anxiety', 'hunger', 'sleepiness'],
    answerIndex: 1,
    hint: 'Notice the contrast word "Although" paired with "bowed calmly".',
    explanation: 'The contrast with calmly shows "trepidation" means nervous worry or fear.'
  },
  {
    id: 'voc-cc-3',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: '"The minuscule seed was barely larger than a grain of pepper." "Minuscule" means:',
    options: ['tiny', 'colourful', 'bitter', 'round'],
    answerIndex: 0,
    hint: 'Compare the seed to a grain of pepper.',
    explanation: 'Being barely bigger than a grain of pepper tells us "minuscule" means tiny.'
  },
  {
    id: 'voc-cc-4',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: '"Hannah was famished after swimming twenty lengths and ate two bowls of pasta." "Famished" means:',
    options: ['tired', 'very hungry', 'delighted', 'soaking wet'],
    answerIndex: 1,
    hint: 'Look at what she immediately did afterwards.',
    explanation: 'Eating two bowls of pasta shows "famished" means extremely hungry.'
  },
  {
    id: 'voc-cc-5',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: '"The detective’s astute question instantly uncovered the missing clue." "Astute" means:',
    options: ['careless', 'sharp and clever', 'boring', 'angry'],
    answerIndex: 1,
    hint: 'The question solved the puzzle instantly.',
    explanation: 'An "astute" question is quick-witted, sharp and perceptive.'
  },
  {
    id: 'voc-cc-6',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: '"The jubilant team cheered, waved their medals and lifted the captain." "Jubilant" means:',
    options: ['exhausted', 'overjoyed', 'confused', 'jealous'],
    answerIndex: 1,
    hint: 'Watch what the players are doing with their medals.',
    explanation: 'Cheering and waving medals shows "jubilant" means filled with great joy and triumph.'
  },

  // =========================================================================
  // VOCABULARY — shades-of-meaning (6)
  // =========================================================================
  {
    id: 'voc-som-1',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word describes the strongest level of anger?',
    options: ['annoyed', 'irritated', 'furious', 'bothered'],
    answerIndex: 2,
    hint: 'Picture each word on a 1-to-5 emotion scale.',
    explanation: 'Bothered, annoyed and irritated are milder; "furious" is intense anger.'
  },
  {
    id: 'voc-som-2',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which verb shows the quietest, most secretive movement?',
    options: ['stomp', 'creep', 'march', 'trudge'],
    answerIndex: 1,
    hint: 'Imagine sneaking downstairs without waking anyone.',
    explanation: 'To "creep" means to move very quietly and slowly.'
  },
  {
    id: 'voc-som-3',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Order from coldest to warmest—which word is coldest?',
    options: ['cool', 'chilly', 'frigid', 'mild'],
    answerIndex: 2,
    hint: 'One word describes freezing Arctic air.',
    explanation: '"Frigid" means bitterly cold, far colder than chilly, cool or mild.'
  },
  {
    id: 'voc-som-4',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which word suggests looking at something for a very short instant?',
    options: ['glimpse', 'stare', 'examine', 'gaze'],
    answerIndex: 0,
    hint: 'Which one happens in a split second?',
    explanation: 'A "glimpse" is a quick, brief look, unlike staring or examining.'
  },
  {
    id: 'voc-som-5',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which word describes the gentlest kind of rain?',
    options: ['downpour', 'drizzle', 'deluge', 'torrent'],
    answerIndex: 1,
    hint: 'The other three could leave puddles in minutes.',
    explanation: '"Drizzle" is very light, fine rain.'
  },
  {
    id: 'voc-som-6',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which verb best fits a heavy, exhausted walk home uphill?',
    options: ['skip', 'bound', 'trudge', 'prance'],
    answerIndex: 2,
    hint: 'Three options sound bouncy and light.',
    explanation: 'To "trudge" means to walk slowly with heavy, tired steps.'
  },

  // =========================================================================
  // LOGIC — number-pattern-sequences (6)
  // =========================================================================
  {
    id: 'l-nps-1',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What comes next: 2, 4, 8, 16, ?',
    options: ['24', '28', '32', '36'],
    answerIndex: 2,
    hint: 'Check what you multiply each number by to get the next.',
    explanation: 'Each term doubles: 16 × 2 = 32.'
  },
  {
    id: 'l-nps-2',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What comes next: 1, 4, 9, 16, 25, ?',
    options: ['30', '32', '34', '36'],
    answerIndex: 3,
    hint: 'These are the square numbers (1×1, 2×2, 3×3…).',
    explanation: '6 × 6 = 36.'
  },
  {
    id: 'l-nps-3',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What comes next: 5, 8, 12, 17, 23, ?',
    options: ['28', '29', '30', '31'],
    answerIndex: 2,
    hint: 'Write the differences between pairs: +3, +4, +5, +6…',
    explanation: 'The next jump is +7, so 23 + 7 = 30.'
  },
  {
    id: 'l-nps-4',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What comes next: 81, 27, 9, 3, ?',
    options: ['0', '1', '2', '3'],
    answerIndex: 1,
    hint: 'Each number is divided by the same amount.',
    explanation: 'Dividing by 3 each time gives 3 ÷ 3 = 1.'
  },
  {
    id: 'l-nps-5',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What comes next: 1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '15'],
    answerIndex: 2,
    hint: 'Add the previous two numbers together to make the next one.',
    explanation: '5 + 8 = 13 (the Fibonacci sequence).'
  },
  {
    id: 'l-nps-6',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 3,
    prompt: 'What comes next: 100, 95, 85, 70, 50, ?',
    options: ['20', '25', '30', '35'],
    answerIndex: 1,
    hint: 'Look at how much is subtracted at each step: −5, −10, −15, −20…',
    explanation: 'The next step subtracts 25, so 50 − 25 = 25.'
  },

  // =========================================================================
  // LOGIC — deductive-logic (6)
  // =========================================================================
  {
    id: 'l-dl-1',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Priya is taller than Tom. Tom is taller than Ben. Who is the shortest?',
    options: ['Priya', 'Tom', 'Ben', 'Cannot tell'],
    answerIndex: 2,
    hint: 'Order them from tallest to shortest.',
    explanation: 'Priya > Tom > Ben, so Ben is the shortest.'
  },
  {
    id: 'l-dl-2',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Four runners finish a race. Omar beats Nia, Nia beats Eli, and Sara finishes right behind Eli. Who came 3rd?',
    options: ['Omar', 'Nia', 'Eli', 'Sara'],
    answerIndex: 2,
    hint: 'Build the ranking from 1st to 4th.',
    explanation: 'The order is 1st Omar, 2nd Nia, 3rd Eli, 4th Sara.'
  },
  {
    id: 'l-dl-3',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'All squares are rectangles. Shape K is a square. Which statement must be true?',
    options: [
      'Shape K is a circle',
      'Shape K is a rectangle',
      'Shape K has 5 sides',
      'Shape K has no right angles'
    ],
    answerIndex: 1,
    hint: 'Every square satisfies the rules of a rectangle.',
    explanation: 'Because all squares are rectangles, Shape K must also be a rectangle.'
  },
  {
    id: 'l-dl-4',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Three boxes are labelled APPLES, ORANGES and MIXED, but every label is wrong. You pick one apple from the box labelled MIXED. What is inside the box labelled ORANGES?',
    options: ['Only apples', 'Only oranges', 'Apples and oranges (mixed)', 'Nothing'],
    answerIndex: 2,
    hint: 'MIXED cannot be mixed, so it holds only apples. Now check what ORANGES cannot be.',
    explanation: 'MIXED must hold only apples. ORANGES cannot hold only oranges (all labels are wrong) and only apples are already used, so ORANGES holds apples and oranges (mixed).'
  },
  {
    id: 'l-dl-5',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'If today is Thursday, what day will it be in 10 days’ time?',
    options: ['Saturday', 'Sunday', 'Monday', 'Tuesday'],
    answerIndex: 1,
    hint: '7 days brings you back to Thursday, then count 3 more days.',
    explanation: '7 days later is Thursday; 3 more days are Friday, Saturday, Sunday.'
  },
  {
    id: 'l-dl-6',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Amy sits directly left of Dan. Dan sits directly left of Zoe. Who sits in the middle?',
    options: ['Amy', 'Dan', 'Zoe', 'Cannot tell'],
    answerIndex: 1,
    hint: 'Sketch three seats in a row: [ ? ] [ ? ] [ ? ].',
    explanation: 'The order left to right is Amy, Dan, Zoe, so Dan sits in the middle.'
  },

  // =========================================================================
  // LOGIC — spatial-nets-symmetry (6)
  // =========================================================================
  {
    id: 'l-sns-1',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'How many lines of symmetry does a regular square have?',
    options: ['2', '3', '4', '8'],
    answerIndex: 2,
    hint: 'Count horizontal, vertical and diagonal folds.',
    explanation: 'A square has 4 lines of symmetry: 1 vertical, 1 horizontal and 2 diagonal.'
  },
  {
    id: 'l-sns-2',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'How many faces does a standard cube have?',
    options: ['4', '6', '8', '12'],
    answerIndex: 1,
    hint: 'Think of the numbers on a standard dice.',
    explanation: 'A cube has 6 flat square faces.'
  },
  {
    id: 'l-sns-3',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'You face North and turn 270° clockwise. Which direction are you facing now?',
    options: ['East', 'South', 'West', 'North'],
    answerIndex: 2,
    hint: '270° clockwise is three quarter-turns (the same as 90° anti-clockwise).',
    explanation: 'North → East (90°) → South (180°) → West (270°).'
  },
  {
    id: 'l-sns-4',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'How many edges does a triangular prism have?',
    options: ['6', '8', '9', '12'],
    answerIndex: 2,
    hint: 'Count 3 edges on each triangular end plus the 3 edges joining them.',
    explanation: '3 + 3 + 3 = 9 edges.'
  },
  {
    id: 'l-sns-5',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Which capital letter has BOTH a vertical and a horizontal line of symmetry?',
    options: ['A', 'E', 'H', 'T'],
    answerIndex: 2,
    hint: 'Try folding each letter in half left-to-right AND top-to-bottom.',
    explanation: 'A and T have vertical only; E has horizontal only; H has both.'
  },
  {
    id: 'l-sns-6',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'On a standard dice, opposite faces always add up to 7. Which face is opposite 2?',
    options: ['3', '4', '5', '6'],
    answerIndex: 2,
    hint: 'Subtract 2 from 7.',
    explanation: '7 − 2 = 5, so 5 sits directly opposite 2.'
  },

  // =========================================================================
  // YEAR 6 / 11+ STRETCH QUESTIONS (20 — 1 per topic)
  // =========================================================================
  {
    id: 'm-fdp-7',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'A coat costs £80. It is reduced by 15%, then a further 10% is taken off the sale price. What is the final price?',
    options: ['£60.00', '£61.20', '£62.00', '£64.80'],
    answerIndex: 1,
    hint: 'Apply each percentage one step at a time—do not simply add 15% and 10%.',
    explanation: '15% of £80 is £12, leaving £68. Then 10% of £68 is £6.80, so £68 − £6.80 = £61.20.'
  },
  {
    id: 'm-na-7',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'What is the value of 3² + 4 × (15 − 9) ÷ 3?',
    options: ['13', '17', '21', '26'],
    answerIndex: 1,
    hint: 'Follow BIDMAS: brackets first, then powers, then multiplication and division left to right.',
    explanation: '(15 − 9) = 6; 4 × 6 ÷ 3 = 8; 3² = 9; 9 + 8 = 17.'
  },
  {
    id: 'm-ras-7',
    subject: 'maths',
    topic: 'ratio-algebra-sequences',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Paint is mixed in the ratio red : blue = 3 : 5. There is 240 ml more blue paint than red paint. How much red paint is used?',
    options: ['240 ml', '300 ml', '360 ml', '600 ml'],
    answerIndex: 2,
    hint: 'Find how many parts represent the 240 ml difference first.',
    explanation: 'The difference is 5 − 3 = 2 parts = 240 ml, so 1 part = 120 ml. Red is 3 × 120 = 360 ml.'
  },
  {
    id: 'm-gm-7',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'The three interior angles of a triangle are 2x, 3x and 4x. What is the size of the largest angle?',
    options: ['40°', '60°', '80°', '100°'],
    answerIndex: 2,
    hint: 'The angles in a triangle always add up to 180°.',
    explanation: '2x + 3x + 4x = 9x = 180°, so x = 20°. The largest angle is 4 × 20° = 80°.'
  },
  {
    id: 'm-wpm-7',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'A train is scheduled to leave at 09:42 for a 1 hour 55 minute journey, but it is delayed by 18 minutes. At what time does it arrive?',
    options: ['11:37', '11:45', '11:55', '12:05'],
    answerIndex: 2,
    hint: 'Add 2 hours first and subtract 5 minutes, then add the 18-minute delay.',
    explanation: '09:42 + 1 h 55 min = 11:37. Adding 18 minutes gives 11:55.'
  },
  {
    id: 'e-gwc-7',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Which sentence uses the subjunctive mood correctly?',
    options: [
      'If I was taller, I would reach the shelf.',
      'The coach insisted that Maya arrives early.',
      'If I were you, I would check the units twice.',
      'She wished that he is coming to the match.'
    ],
    answerIndex: 2,
    hint: 'Look for the formal hypothetical phrasing “If I were…”.',
    explanation: 'In formal British English, hypothetical wishes use “were” (“If I were you…”).'
  },
  {
    id: 'e-pm-7',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Which sentence uses a semicolon accurately?',
    options: [
      'I packed three things; a torch, a map and a flask.',
      'The rain stopped suddenly; the playground began to gleam.',
      'Because it was windy; we kept the kites inside.',
      'Maya loves football; and tennis.'
    ],
    answerIndex: 1,
    hint: 'A semicolon joins two closely related main clauses that could stand alone as sentences.',
    explanation: 'Both sides of “The rain stopped suddenly; the playground began to gleam.” are complete main clauses.'
  },
  {
    id: 'e-sh-7',
    subject: 'english',
    topic: 'spelling-homophones',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Choose the correct word to complete the sentence: “The new reading club had a noticeable ____ on confidence.”',
    options: ['affect', 'effect', 'efect', 'affact'],
    answerIndex: 1,
    hint: 'A noun usually follows “a noticeable”.',
    explanation: '“Effect” is the noun meaning a result or change; “affect” is usually the verb.'
  },
  {
    id: 'e-rld-7',
    subject: 'english',
    topic: 'reading-literary-devices',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Read: “The empty house watched from the hilltop with dark, unblinking eyes.” Which technique creates unease?',
    options: ['Alliteration', 'Onomatopoeia', 'Personification', 'Hyperbole'],
    answerIndex: 2,
    hint: 'Notice what human action the house is given.',
    explanation: 'Giving the house eyes and the ability to watch is personification.'
  },
  {
    id: 'v-sa-7',
    subject: 'verbal',
    topic: 'synonyms-antonyms',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Choose the closest ANTONYM of CANDID.',
    options: ['Honest', 'Secretive', 'Cheerful', 'Careless'],
    answerIndex: 1,
    hint: 'Candid means open and completely truthful.',
    explanation: 'The opposite of being open and truthful is being secretive.'
  },
  {
    id: 'v-aoo-7',
    subject: 'verbal',
    topic: 'analogies-odd-one-out',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Archipelago is to island as constellation is to:',
    options: ['planet', 'star', 'telescope', 'moon'],
    answerIndex: 1,
    hint: 'Build the bridge: “An archipelago is a group of…”.',
    explanation: 'An archipelago is a group of islands; a constellation is a group of stars.'
  },
  {
    id: 'v-lnc-7',
    subject: 'verbal',
    topic: 'letter-number-codes',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'A code shifts every letter forward by +3 (A→D, B→E…). What word does VWDU decode to?',
    options: ['STOP', 'STAR', 'STEP', 'STIR'],
    answerIndex: 1,
    hint: 'Shift each letter backwards by 3 places in the alphabet.',
    explanation: 'V−3=S, W−3=T, D−3=A and U−3=R, spelling STAR.'
  },
  {
    id: 'v-chw-7',
    subject: 'verbal',
    topic: 'compound-hidden-words',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Find the 4-letter word hidden across two consecutive words in: “The camp artist painted quickly.”',
    options: ['TART', 'TRAP', 'PART', 'MART'],
    answerIndex: 2,
    hint: 'Read across the end of “camp” and the start of “artist”.',
    explanation: 'cam[p art]ist hides the word PART.'
  },
  {
    id: 'voc-t2-7',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Which word best describes a speaker who is brief, clear and to the point?',
    options: ['Verbose', 'Concise', 'Hesitant', 'Elaborate'],
    answerIndex: 1,
    hint: 'It is the opposite of long-winded or wordy.',
    explanation: 'Concise means expressing ideas clearly in just a few words.'
  },
  {
    id: 'voc-psr-7',
    subject: 'vocabulary',
    topic: 'prefixes-suffixes-roots',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'The Greek root “chron” means time (as in chronological). What does “anachronism” mean?',
    options: [
      'A clock that chimes every hour',
      'Something placed in the wrong historical time period',
      'A measurement of wind speed',
      'A person who studies rocks'
    ],
    answerIndex: 1,
    hint: 'Break it down: “ana-” (against/out of) + “chron” (time).',
    explanation: 'An anachronism is something out of its proper historical period, like a smartphone in a Tudor story.'
  },
  {
    id: 'voc-cc-7',
    subject: 'vocabulary',
    topic: 'context-clues',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: '“Although the debate grew heated, Priya remained unflappable, calmly answering every objection.” What does unflappable mean?',
    options: [
      'Unable to stop talking',
      'Quick to lose her temper',
      'Calm and steady under pressure',
      'Eager to agree with everyone'
    ],
    answerIndex: 2,
    hint: 'Look at the contrast introduced by “Although” and the clue “calmly”.',
    explanation: 'Unflappable means staying composed and calm even in a difficult moment.'
  },
  {
    id: 'voc-som-7',
    subject: 'vocabulary',
    topic: 'shades-of-meaning',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Order these words from WEAKEST to STRONGEST disagreement: dispute, quibble, feud.',
    options: [
      'feud → dispute → quibble',
      'quibble → dispute → feud',
      'dispute → quibble → feud',
      'quibble → feud → dispute'
    ],
    answerIndex: 1,
    hint: 'A tiny complaint comes first; a long-running bitter quarrel comes last.',
    explanation: 'A quibble is a minor objection, a dispute is a serious disagreement, and a feud is a prolonged bitter conflict.'
  },
  {
    id: 'l-nps-7',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Find the next number in the sequence: 3, 7, 15, 31, 63, ?',
    options: ['95', '126', '127', '129'],
    answerIndex: 2,
    hint: 'Compare each term to double the previous term.',
    explanation: 'Each term is double the previous term plus 1: 63 × 2 + 1 = 127.'
  },
  {
    id: 'l-dl-7',
    subject: 'logic',
    topic: 'deductive-logic',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Ben, Nia, Raj and Zoe sit in a row. Zoe is at one end. Ben sits between Raj and Nia. Raj sits immediately next to Zoe. Who sits at the opposite end from Zoe?',
    options: ['Ben', 'Nia', 'Raj', 'Cannot tell'],
    answerIndex: 1,
    hint: 'Start from Zoe at one end and place Raj next to her.',
    explanation: 'The order must be Zoe, Raj, Ben, Nia (or its reverse), so Nia is always at the opposite end from Zoe.'
  },
  {
    id: 'l-sns-7',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 6,
    yearMax: 6,
    difficulty: 3,
    prompt: 'Look at this cube net. When folded into a cube, which face sits directly opposite face A?',
    options: ['B', 'C', 'D', 'E'],
    answerIndex: 3,
    hint: 'In a straight strip of four squares, opposite faces are separated by one square.',
    explanation: 'Folding around face C puts A on the top and E on the bottom, directly opposite each other.',
    diagram: {
      type: 'cube-net',
      alt: 'Cross-shaped cube net with A on top, B on the left, C in the centre, D on the right, E below C, and F below E.',
      faces: { top: 'A', left: 'B', center: 'C', right: 'D', bottom: 'E', farBottom: 'F' }
    }
  },

  // =========================================================================
  // VISUAL DIAGRAM & YEAR 4 FOUNDATION QUESTIONS (20)
  // =========================================================================
  {
    id: 'm-fdp-8',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What percentage of the rectangle grid is shaded?',
    options: ['20%', '30%', '40%', '60%'],
    answerIndex: 2,
    hint: 'Count the shaded squares out of 10, then multiply by 10 to turn tenths into percent.',
    explanation: '4 out of 10 squares are shaded. 4/10 = 40%.',
    diagram: {
      type: 'fraction-grid',
      alt: 'Rectangle grid with 2 rows and 5 columns (10 equal squares) with 4 squares shaded.',
      rows: 2,
      cols: 5,
      shaded: 4
    }
  },
  {
    id: 'm-fdp-9',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which simplified fraction matches the shaded part of the grid?',
    options: ['1/4', '1/2', '3/4', '5/8'],
    answerIndex: 2,
    hint: 'Write the fraction out of 8 first, then divide top and bottom by 2.',
    explanation: '6 out of 8 squares are shaded. 6/8 simplifies to 3/4.',
    diagram: {
      type: 'fraction-grid',
      alt: 'Rectangle grid with 2 rows and 4 columns (8 equal squares) with 6 squares shaded.',
      rows: 2,
      cols: 4,
      shaded: 6
    }
  },
  {
    id: 'm-fdp-10',
    subject: 'maths',
    topic: 'fractions-decimals-pct',
    yearMin: 4,
    yearMax: 6,
    difficulty: 2,
    prompt: 'What decimal represents the shaded part of this grid?',
    options: ['0.2', '0.3', '0.5', '0.7'],
    answerIndex: 1,
    hint: 'Each square in a 10-square grid is one tenth (0.1).',
    explanation: '3 out of 10 equal squares are shaded, which equals 0.3.',
    diagram: {
      type: 'fraction-grid',
      alt: 'Rectangle grid with 2 rows and 5 columns (10 equal squares) with 3 squares shaded.',
      rows: 2,
      cols: 5,
      shaded: 3
    }
  },
  {
    id: 'm-gm-8',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Angles on a straight line add up to 180°. Find the missing angle marked ?.',
    options: ['55°', '65°', '75°', '85°'],
    answerIndex: 1,
    hint: 'Subtract the known angle from 180°.',
    explanation: '180° − 115° = 65°.',
    diagram: {
      type: 'angle-figure',
      alt: 'Straight line split into two angles measuring 115 degrees and an unknown angle marked question mark.',
      kind: 'straight',
      labels: ['115°', '?']
    }
  },
  {
    id: 'm-gm-9',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'The two angles together form a right angle (90°). What is the missing angle?',
    options: ['42°', '48°', '52°', '62°'],
    answerIndex: 2,
    hint: 'Subtract 38° from 90°.',
    explanation: '90° − 38° = 52°.',
    diagram: {
      type: 'angle-figure',
      alt: 'Right angle split into two angles measuring 38 degrees and an unknown angle marked question mark.',
      kind: 'right',
      labels: ['38°', '?']
    }
  },
  {
    id: 'm-gm-10',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Find the missing top angle of the triangle.',
    options: ['55°', '60°', '65°', '75°'],
    answerIndex: 2,
    hint: 'Add the two known angles first, then subtract from 180°.',
    explanation: '65° + 50° = 115°. 180° − 115° = 65°.',
    diagram: {
      type: 'angle-figure',
      alt: 'Triangle with bottom angles labelled 65 degrees and 50 degrees, and top angle marked question mark.',
      kind: 'triangle',
      labels: ['65°', '50°', '?']
    }
  },
  {
    id: 'm-gm-11',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'What are the coordinates of point P on the grid?',
    options: ['(2, 5)', '(5, 2)', '(2, 2)', '(5, 5)'],
    answerIndex: 0,
    hint: 'Remember: along the corridor (x) first, then up the stairs (y).',
    explanation: 'Point P sits 2 units across and 5 units up, so its coordinates are (2, 5).',
    diagram: {
      type: 'coordinate-grid',
      alt: 'Coordinate grid from 0 to 6 with point P plotted at 2 across and 5 up, and point Q at 5 across and 2 up.',
      max: 6,
      points: [
        { label: 'P', x: 2, y: 5 },
        { label: 'Q', x: 5, y: 2 }
      ]
    }
  },
  {
    id: 'm-gm-12',
    subject: 'maths',
    topic: 'geometry-measure',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Points A, B and C are three corners of a square. What are the coordinates of the fourth corner D?',
    options: ['(1, 4)', '(1, 5)', '(2, 5)', '(5, 1)'],
    answerIndex: 1,
    hint: 'Match the x-coordinate of A and the y-coordinate of C.',
    explanation: 'Corner D lines up vertically with A (x = 1) and horizontally with C (y = 5), giving (1, 5).',
    diagram: {
      type: 'coordinate-grid',
      alt: 'Coordinate grid from 0 to 6 showing three corners of a square: A at (1, 2), B at (4, 2), and C at (4, 5).',
      max: 6,
      points: [
        { label: 'A', x: 1, y: 2 },
        { label: 'B', x: 4, y: 2 },
        { label: 'C', x: 4, y: 5 }
      ]
    }
  },
  {
    id: 'l-nps-8',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Each arrow rotates by a quarter-turn clockwise. Which way does arrow 4 point?',
    options: ['Pointing up', 'Pointing right', 'Pointing down', 'Pointing left'],
    answerIndex: 3,
    hint: 'Follow the clock: 12 o’clock → 3 o’clock → 6 o’clock → …',
    explanation: 'Up (0°) → Right (90°) → Down (180°) → Left (270°).',
    diagram: {
      type: 'shape-sequence',
      alt: 'Sequence of four boxes: box 1 has an arrow pointing up, box 2 pointing right, box 3 pointing down, box 4 has a question mark.',
      steps: [
        { shape: 'arrow', rotate: 0, fill: 'solid' },
        { shape: 'arrow', rotate: 90, fill: 'solid' },
        { shape: 'arrow', rotate: 180, fill: 'solid' }
      ]
    }
  },
  {
    id: 'l-nps-9',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Look at how the shape and dots change in each box. What belongs in box 4?',
    options: ['Circle with 3 dots', 'Square with 3 dots', 'Circle with 4 dots', 'Square with 4 dots'],
    answerIndex: 3,
    hint: 'Check the shape pattern and the dot count separately.',
    explanation: 'The shapes alternate circle, square, circle, square, and the dots increase by 1 each time (1, 2, 3, 4).',
    diagram: {
      type: 'shape-sequence',
      alt: 'Sequence of four boxes: box 1 circle with 1 dot, box 2 square with 2 dots, box 3 circle with 3 dots, box 4 question mark.',
      steps: [
        { shape: 'circle', fill: 'outline', dots: 1 },
        { shape: 'square', fill: 'outline', dots: 2 },
        { shape: 'circle', fill: 'outline', dots: 3 }
      ]
    }
  },
  {
    id: 'l-nps-10',
    subject: 'logic',
    topic: 'number-pattern-sequences',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'Track BOTH the shading and the rotation. Which arrow belongs in box 4?',
    options: [
      'Outline arrow pointing left',
      'Solid arrow pointing left',
      'Outline arrow pointing up',
      'Solid arrow pointing right'
    ],
    answerIndex: 1,
    hint: 'Notice shading alternates outline, solid, outline — while the arrow turns 90° clockwise.',
    explanation: 'Box 4 turns from down (180°) to left (270°) and switches from outline to solid.',
    diagram: {
      type: 'shape-sequence',
      alt: 'Sequence of four boxes: box 1 outline arrow pointing up, box 2 solid arrow pointing right, box 3 outline arrow pointing down, box 4 question mark.',
      steps: [
        { shape: 'arrow', rotate: 0, fill: 'outline' },
        { shape: 'arrow', rotate: 90, fill: 'solid' },
        { shape: 'arrow', rotate: 180, fill: 'outline' }
      ]
    }
  },
  {
    id: 'l-sns-8',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'How many lines of symmetry does this isosceles triangle have?',
    options: ['0', '1', '2', '3'],
    answerIndex: 1,
    hint: 'An isosceles triangle has only two equal sides, so check which fold matches exactly.',
    explanation: 'It has just 1 vertical line of symmetry down the middle.',
    diagram: {
      type: 'symmetry-shape',
      alt: 'Isosceles triangle with one dashed vertical line of symmetry down the centre.',
      shape: 'isosceles-triangle',
      showMirror: true
    }
  },
  {
    id: 'l-sns-9',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'How many lines of symmetry does this non-square rectangle have?',
    options: ['1', '2', '4', '6'],
    answerIndex: 1,
    hint: 'Be careful — diagonal folds on a rectangle do not match up corner to corner!',
    explanation: 'A non-square rectangle has 2 lines of symmetry: 1 vertical and 1 horizontal.',
    diagram: {
      type: 'symmetry-shape',
      alt: 'Non-square rectangle.',
      shape: 'rectangle',
      showMirror: false
    }
  },
  {
    id: 'l-sns-10',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 5,
    yearMax: 6,
    difficulty: 2,
    prompt: 'How many lines of symmetry does a regular hexagon have?',
    options: ['3', '4', '6', '12'],
    answerIndex: 2,
    hint: 'Every regular polygon has the same number of lines of symmetry as its sides.',
    explanation: 'A regular hexagon has 6 equal sides and 6 lines of symmetry (3 through corners, 3 through midpoints).',
    diagram: {
      type: 'symmetry-shape',
      alt: 'Regular hexagon with six equal sides.',
      shape: 'regular-hexagon',
      showMirror: false
    }
  },
  {
    id: 'l-sns-11',
    subject: 'logic',
    topic: 'spatial-nets-symmetry',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'When this cross net folds into a cube, which number sits directly opposite 2?',
    options: ['1', '4', '5', '6'],
    answerIndex: 1,
    hint: 'Look at the two flaps sticking out on either side of 3.',
    explanation: 'Face 2 folds up on the left and face 4 folds up on the right, so they are directly opposite.',
    diagram: {
      type: 'cube-net',
      alt: 'Cross-shaped cube net with 1 on top, 2 on the left, 3 in the centre, 4 on the right, 5 below 3, and 6 below 5.',
      faces: { top: '1', left: '2', center: '3', right: '4', bottom: '5', farBottom: '6' }
    }
  },
  {
    id: 'm-na-8',
    subject: 'maths',
    topic: 'number-arithmetic',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Calculate: 7 × 8 − 12',
    options: ['42', '44', '46', '54'],
    answerIndex: 1,
    hint: 'Multiply 7 × 8 first, then subtract 12.',
    explanation: '7 × 8 = 56, and 56 − 12 = 44.'
  },
  {
    id: 'm-wpm-8',
    subject: 'maths',
    topic: 'word-problems-money',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Sam buys 3 notebooks costing £1.40 each and pays with a £5 note. How much change does he receive?',
    options: ['60p', '80p', '£1.20', '£1.80'],
    answerIndex: 1,
    hint: 'Find the total cost of 3 notebooks before subtracting from £5.00.',
    explanation: '3 × £1.40 = £4.20. £5.00 − £4.20 = £0.80 (80p).'
  },
  {
    id: 'e-gwc-8',
    subject: 'english',
    topic: 'grammar-word-classes',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'In the sentence “The eager puppy bounded across the grass”, what word class is “eager”?',
    options: ['Noun', 'Verb', 'Adjective', 'Preposition'],
    answerIndex: 2,
    hint: 'Look at what “eager” describes.',
    explanation: '“Eager” describes the noun “puppy”, so it is an adjective.'
  },
  {
    id: 'e-pm-8',
    subject: 'english',
    topic: 'punctuation-mastery',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which option shows the apostrophe correctly for ONE dog owning the bowls?',
    options: ["dog's", "dogs'", "do'gs", "bowls'"],
    answerIndex: 0,
    hint: 'For a singular owner, place the apostrophe before the s.',
    explanation: 'One dog owns the bowls, so we write “the dog\'s bowls”.'
  },
  {
    id: 'voc-t2-8',
    subject: 'vocabulary',
    topic: 'tier2-precision-words',
    yearMin: 4,
    yearMax: 6,
    difficulty: 1,
    prompt: 'Which word means to look carefully at something to find out more?',
    options: ['Ignore', 'Inspect', 'Conceal', 'Discard'],
    answerIndex: 1,
    hint: 'Think of a safety inspector checking a bridge.',
    explanation: 'To inspect means to examine something closely and carefully.'
  }
];
