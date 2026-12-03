import { build, type Row } from './author';

/**
 * Use of English — 60 questions (compulsory). Mix: two comprehension passages
 * (10 each), a cloze passage (10), antonyms (6), synonyms (6), sentence
 * meaning (4), grammar and structure (8), and oral English (6).
 */
const ROWS: Row[] = [
  // ---- Comprehension: "The Rain That Does Not Come" ----
  ['eng-c1-01', 'Comprehension', 'easy', 'According to the passage, what has happened to the rains in recent seasons?', ['They have become heavier each year', 'They have arrived late and sometimes not at all', 'They now fall only on the coast', 'They have been replaced by piped water'], 1, 'The first paragraph states that the March rains have come late, and sometimes not at all.', { passage: 'pass-rain' }],
  ['eng-c1-02', 'Comprehension', 'medium', 'As used in the first paragraph, “cautiously” most nearly means:', ['eagerly', 'carefully', 'quickly', 'reluctantly'], 1, 'Farmers who watch the sky before planting are acting carefully, which is what “cautiously” conveys.', { passage: 'pass-rain' }],
  ['eng-c1-03', 'Comprehension', 'medium', 'Why does concrete make the water shortage worse, according to the passage?', ['It raises the temperature of the city', 'It stops rain from reaching the boreholes', 'Rain runs into drains instead of soaking into the ground', 'It blocks the municipal pipes'], 2, 'Paragraph two explains that water runs off concrete into drains and so cannot refill the aquifers.', { passage: 'pass-rain' }],
  ['eng-c1-04', 'Comprehension', 'medium', 'Which of the following is NOT mentioned as a response by residents?', ['Guttering fitted to a school building', 'A shared savings scheme for storage tanks', 'Building a new treatment plant', 'Storing rainwater in household tanks'], 2, 'The new treatment plant is an announced plan by the authorities, not a resident response.', { passage: 'pass-rain' }],
  ['eng-c1-05', 'Comprehension', 'hard', 'The writer’s tone in the final paragraph is best described as:', ['enthusiastic and celebratory', 'angry and accusatory', 'cautious and somewhat doubtful', 'humorous and light-hearted'], 2, 'The writer doubts that the authorities will act (“remains uncertain”, “stalled”), so the tone is cautious and doubtful.', { passage: 'pass-rain' }],
  ['eng-c1-06', 'Comprehension', 'easy', 'According to the writer, what does the crisis require?', ['Large sums of foreign money alone', 'Patience, cooperation and treating water as a shared resource', 'A return of the March rains', 'The abandonment of boreholes'], 1, 'The fourth sentence of paragraph three lists patience, cooperation and a shared view of water.', { passage: 'pass-rain' }],
  ['eng-c1-07', 'Comprehension', 'easy', 'The main idea of the passage is:', ['the history of the city’s founding', 'tourism along the coast', 'the causes and local responses to a water shortage', 'the design of school buildings'], 2, 'Every paragraph concerns the causes of the shortage and the ways people respond to it.', { passage: 'pass-rain' }],
  ['eng-c1-08', 'Comprehension', 'medium', 'The word “stalled” in the final paragraph means:', ['were completed quickly', 'were delayed or stopped', 'were expanded', 'were funded in full'], 1, 'Plans that “stall” have stopped or stopped moving forward.', { passage: 'pass-rain' }],
  ['eng-c1-09', 'Comprehension', 'medium', 'Which statement best describes the purpose of the first paragraph?', ['To propose a solution to the shortage', 'To introduce the problem through its effects on farmers and households', 'To define a scientific term', 'To criticise the government directly'], 1, 'The first paragraph shows the problem through its effects on farmers and households.', { passage: 'pass-rain' }],
  ['eng-c1-10', 'Comprehension', 'hard', 'The women’s savings scheme is significant because it shows that:', ['rainwater is unsafe to drink', 'the authorities have finally acted', 'residents can respond to shortage through cooperation', 'the city is growing too quickly'], 2, 'The scheme is a community response, which the passage presents as evidence that cooperation works.', { passage: 'pass-rain' }],

  // ---- Comprehension: "The Ledger on the Shelf" ----
  ['eng-c2-01', 'Comprehension', 'easy', 'According to the passage, the ledgers mainly record:', ['the rules of the library', 'the daily business of a market', 'the biographies of the clerks', 'the history of the national currency'], 1, 'The first paragraph describes the ledgers as recording the daily business of a market.', { passage: 'pass-ledger' }],
  ['eng-c2-02', 'Comprehension', 'medium', 'As used in the first paragraph, “cramped” most nearly means:', ['neatly spaced', 'tightly squeezed', 'brightly coloured', 'very faded'], 1, 'Cramped handwriting is squeezed into small, tight spaces.', { passage: 'pass-ledger' }],
  ['eng-c2-03', 'Comprehension', 'medium', 'Why did volunteers find digitisation difficult?', ['The ledgers were written in a foreign language', 'The scanners could not photograph paper', 'Handwriting changes between clerks and some shorthand is understood by few people', 'The library had no electricity'], 2, 'Paragraph two names changing handwriting and a shorthand known to few people as the difficulties.', { passage: 'pass-ledger' }],
  ['eng-c2-04', 'Comprehension', 'medium', 'The librarian’s view of digitisation is that it:', ['makes the originals unnecessary', 'is a useful but imperfect substitute for the originals', 'has completely failed', 'should be stopped immediately'], 1, 'The librarian admits digitisation is “not a perfect substitute”, but it is still valuable.', { passage: 'pass-ledger' }],
  ['eng-c2-05', 'Comprehension', 'medium', 'Which of the following is NOT given as a benefit of scanning?', ['Students in other cities can study without travelling', 'The originals are protected from handling', 'The smell of old ink can be experienced online', 'Prices from a century ago become easy to study'], 2, 'The passage says a scan cannot show the smell of old ink, so that cannot be a benefit.', { passage: 'pass-ledger' }],
  ['eng-c2-06', 'Comprehension', 'hard', 'As used in the final paragraph, “cancelled” most nearly means:', ['remembered', 'pardoned or written off', 'repaid in full', 'doubled'], 1, 'Debts that are cancelled are pardoned, so they no longer have to be repaid.', { passage: 'pass-ledger' }],
  ['eng-c2-07', 'Comprehension', 'medium', 'The passage suggests the ledgers were valuable because they:', ['were written by famous writers', 'were the oldest books in the country', 'showed how a community kept track of itself', 'contained the best recipes of the region'], 2, 'The final sentence states the ledgers were “a record of how a community kept track of itself”.', { passage: 'pass-ledger' }],
  ['eng-c2-08', 'Comprehension', 'easy', 'The best title for the passage is:', ['Markets Without Money', 'Records of a Community’s Daily Life', 'How to Become a Librarian', 'The Problem with Handwriting'], 1, 'The passage is mainly about what the ledgers reveal about everyday community life.', { passage: 'pass-ledger' }],
  ['eng-c2-09', 'Comprehension', 'hard', 'The reference to a shorthand “now understood by only a few elderly residents” suggests that:', ['shorthand is widely taught in schools', 'some knowledge in the records is at risk of being lost', 'the clerks were all elderly', 'the ledgers are forgeries'], 1, 'If only a few people can read the shorthand, the knowledge it holds is at risk.', { passage: 'pass-ledger' }],
  ['eng-c2-10', 'Comprehension', 'medium', 'As used in the second paragraph, “tagged” most nearly means:', ['torn', 'folded', 'labelled', 'erased'], 2, 'Each page is tagged with its date, which means it is labelled with that information.', { passage: 'pass-ledger' }],

  // ---- Cloze: "Patience in the Pot" (ten gaps) ----
  ['eng-cz-01', 'Cloze', 'medium', 'Choose the word that best fills gap (1).', ['resisted', 'forgotten', 'matched', 'measured'], 2, 'A sweetness that “cannot be matched” by spices alone is the sense the passage needs.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-02', 'Cloze', 'easy', 'Choose the word that best fills gap (2).', ['because', 'until', 'unless', 'although'], 1, 'The stock is absorbed until the rice becomes tender, which marks a time limit.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-03', 'Cloze', 'medium', 'Choose the word that best fills gap (3).', ['unless', 'although', 'because', 'until'], 2, 'Lifting the lid causes the heat to escape, so “because” gives the cause.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-04', 'Cloze', 'easy', 'Choose the word that best fills gap (4).', ['hidden', 'distant', 'forgiven', 'repeated'], 3, 'Skill is acquired “through repetition and through repeated mistakes”.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-05', 'Cloze', 'medium', 'Choose the word that best fills gap (5).', ['dangerous', 'expensive', 'ordinary', 'memorable'], 3, 'A burnt pot teaches a lesson that is “more memorable” than written instruction.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-06', 'Cloze', 'medium', 'Choose the word that best fills gap (6).', ['before', 'without', 'after', 'unless'], 2, 'The grandchild learns to recognise the moment “after watching for long enough”.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-07', 'Cloze', 'easy', 'Choose the word that best fills gap (7).', ['shortcut', 'teacher', 'luxury', 'obstacle'], 1, 'The kitchen is a classroom, and patience is its chief “teacher”.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-08', 'Cloze', 'hard', 'Choose the word that best fills gap (8).', ['supervise', 'respect', 'shortcut', 'celebrate'], 2, 'Modern cooks “sometimes shortcut” the process, which fits the sense of hurrying.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-09', 'Cloze', 'hard', 'Choose the word that best fills gap (9).', ['spoil', 'measure', 'replicate', 'forget'], 2, 'Shortcut results rarely “replicate” the depth of flavour that comes from attention.', { passage: 'pass-cloze-rice' }],
  ['eng-cz-10', 'Cloze', 'medium', 'Choose the word that best fills gap (10).', ['loudly', 'cheaply', 'hurriedly', 'carefully'], 3, 'The best dishes are “not made quickly, but made carefully”.', { passage: 'pass-cloze-rice' }],

  // ---- Antonyms ----
  ['eng-an-01', 'Antonyms', 'easy', 'Choose the word OPPOSITE in meaning to BENEVOLENT.', ['generous', 'malevolent', 'humble', 'careful'], 1, 'Benevolent means kind and well-meaning; malevolent means wishing harm.'],
  ['eng-an-02', 'Antonyms', 'easy', 'Choose the word OPPOSITE in meaning to SCARCE.', ['rare', 'plentiful', 'costly', 'hidden'], 1, 'Scarce means in short supply, so its opposite is plentiful.'],
  ['eng-an-03', 'Antonyms', 'medium', 'Choose the word OPPOSITE in meaning to EXPEDITE.', ['improve', 'hasten', 'forget', 'delay'], 3, 'To expedite is to speed something up; the opposite is to delay it.'],
  ['eng-an-04', 'Antonyms', 'medium', 'Choose the word OPPOSITE in meaning to FRUGAL.', ['thrifty', 'careful', 'extravagant', 'humble'], 2, 'A frugal person spends carefully; an extravagant person spends wastefully.'],
  ['eng-an-05', 'Antonyms', 'easy', 'Choose the word OPPOSITE in meaning to ANCIENT.', ['rare', 'ancestral', 'modern', 'old'], 2, 'Ancient describes something very old, so its opposite is modern.'],
  ['eng-an-06', 'Antonyms', 'medium', 'Choose the word OPPOSITE in meaning to ACCEPT.', ['admit', 'receive', 'allow', 'refuse'], 3, 'To accept is to take willingly; to refuse is to decline.'],

  // ---- Synonyms ----
  ['eng-sy-01', 'Synonyms', 'medium', 'Choose the word CLOSEST in meaning to METICULOUS.', ['hasty', 'careless', 'thorough', 'lazy'], 2, 'Meticulous means showing great attention to detail, which is thorough.'],
  ['eng-sy-02', 'Synonyms', 'easy', 'Choose the word CLOSEST in meaning to CANDID.', ['secretive', 'frank', 'polite', 'angry'], 1, 'A candid person speaks openly and honestly, which is frank.'],
  ['eng-sy-03', 'Synonyms', 'medium', 'Choose the word CLOSEST in meaning to LUCID.', ['bright', 'loud', 'clear', 'confused'], 2, 'Lucid writing or thinking is easy to understand, which means clear.'],
  ['eng-sy-04', 'Synonyms', 'medium', 'Choose the word CLOSEST in meaning to OBSTINATE.', ['stubborn', 'flexible', 'kind', 'humble'], 0, 'An obstinate person refuses to change their mind, which is stubborn.'],
  ['eng-sy-05', 'Synonyms', 'hard', 'Choose the word CLOSEST in meaning to ELOQUENT.', ['clumsy', 'angry', 'silent', 'fluent'], 3, 'An eloquent speaker expresses ideas well and fluently.'],
  ['eng-sy-06', 'Synonyms', 'medium', 'Choose the word CLOSEST in meaning to SCRUPULOUS.', ['timid', 'greedy', 'honest', 'careless'], 2, 'A scrupulous person is careful to do what is right, which is closest to honest.'],

  // ---- Sentence meaning ----
  ['eng-sm-01', 'Sentence meaning', 'medium', 'What does the expression “at sixes and sevens” mean? “The committee was at sixes and sevens after the sudden resignation.”', ['calm and organised', 'confused and disorganised', 'happy and celebrating', 'divided into six groups'], 1, 'The idiom means in complete disorder or confusion.'],
  ['eng-sm-02', 'Sentence meaning', 'easy', 'What does “let the cat out of the bag” mean? “He let the cat out of the bag before the meeting.”', ['revealed a secret', 'released a pet', 'cleaned the room', 'bought a new pet'], 0, 'The idiom means to reveal a secret by accident.'],
  ['eng-sm-03', 'Sentence meaning', 'hard', 'What does “a dark horse” mean? “She is a dark horse in the election.”', ['a candidate who has withdrawn', 'a candidate who cheats', 'a candidate whose abilities are not widely known', 'a candidate who is very famous'], 2, 'A dark horse is someone whose qualities or chances are unexpected or unknown.'],
  ['eng-sm-04', 'Sentence meaning', 'easy', 'What does “once in a blue moon” mean? “The news came once in a blue moon.”', ['very rarely', 'every morning', 'at midnight', 'with great noise'], 0, 'The idiom means very rarely.'],

  // ---- Grammar and structure ----
  ['eng-gr-01', 'Grammar & structure', 'easy', 'Choose the correct word. “Neither the students nor the teacher ___ ready.”', ['were', 'was', 'are', 'have been'], 1, 'With “neither … nor”, the verb agrees with the nearer subject, “teacher”, which is singular.'],
  ['eng-gr-02', 'Grammar & structure', 'medium', 'Choose the correct word. “If I ___ you, I would apologise.”', ['am', 'was', 'were', 'be'], 2, 'The subjunctive “were” is used in hypothetical conditionals.'],
  ['eng-gr-03', 'Grammar & structure', 'easy', 'Choose the correct word. “The children ___ playing outside when the rain started.”', ['is', 'be', 'were', 'was'], 2, '“Children” is plural, so it takes “were”.'],
  ['eng-gr-04', 'Grammar & structure', 'easy', 'Which sentence is correctly written?', ['Its raining today', 'It’s raining today.', 'Its’ raining today.', 'Its raining, today.'], 1, '“It’s” is the contraction of “it is”. “Its” without an apostrophe is the possessive.'],
  ['eng-gr-05', 'Grammar & structure', 'easy', 'Choose the correct preposition. “She is good ___ mathematics.”', ['at', 'in', 'with', 'on'], 0, 'The correct expression is “good at”.'],
  ['eng-gr-06', 'Grammar & structure', 'easy', 'Which word is correctly spelt?', ['recieve', 'receive', 'receeve', 'recive'], 1, 'Remember “i before e, except after c”: receive.'],
  ['eng-gr-07', 'Grammar & structure', 'medium', 'Choose the correct form. “By the time we arrived, the film ___.”', ['started', 'has started', 'had started', 'was starting'], 2, 'The past perfect “had started” shows an action completed before another past action.'],
  ['eng-gr-08', 'Grammar & structure', 'medium', 'Change to reported speech. She said, “I am tired.” She said that she ___ tired.', ['is', 'was', 'has been', 'be'], 1, 'In reported speech, “am” shifts back to “was”.'],

  // ---- Oral English ----
  ['eng-or-01', 'Oral English', 'easy', 'Which word has a different vowel sound from the others?', ['heat', 'meat', 'bet', 'seat'], 2, '“Heat”, “meat” and “seat” share the long vowel /iː/; “bet” has the short /e/.'],
  ['eng-or-02', 'Oral English', 'easy', 'Which word rhymes with “call”?', ['bull', 'cell', 'tall', 'fell'], 2, '“Call” and “tall” both end in the sound /ɔːl/.'],
  ['eng-or-03', 'Oral English', 'medium', 'Which word begins with a different consonant sound from the others?', ['chair', 'church', 'cheese', 'shoe'], 3, '“Chair”, “church” and “cheese” begin with /tʃ/; “shoe” begins with /ʃ/.'],
  ['eng-or-04', 'Oral English', 'medium', 'Which word is stressed on the second syllable?', ['table', 'admit', 'present (noun)', 'relax'], 3, '“Relax” is stressed on its second syllable: re-LAX.'],
  ['eng-or-05', 'Oral English', 'medium', 'In which word is “th” pronounced as in “this”?', ['thin', 'think', 'this', 'theme'], 2, '“This” uses the voiced “th” sound /ð/, unlike the unvoiced sound in the other words.'],
  ['eng-or-06', 'Oral English', 'easy', 'Which word contains a silent letter?', ['knife', 'plant', 'table', 'house'], 0, 'The “k” in “knife” is silent.'],
];

export const ENGLISH_QUESTIONS = build('english', ROWS);
