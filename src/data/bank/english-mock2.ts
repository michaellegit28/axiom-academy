import type { Passage } from '../../types';
import { build, type Row } from './author';

/**
 * Use of English, Gen Mock 2 of 5: 60 questions to the JAMB blueprint, with its own
 * four passages. Original texts, not the prescribed JAMB reading.
 *
 *   Section A (25): comprehension 5, summary 5, cloze 10, reading text 5.
 *   Section B (25): sentence interpretation 5, antonyms 5, synonyms 5, basic grammar 10.
 *   Section C (10): vowels, consonants, rhymes and homophones, word stress, emphatic stress (two each).
 */
export const ENGLISH_MOCK2_PASSAGES: readonly Passage[] = [
  {
    id: 'pass2-rooftops',
    title: 'Gardens Above the Street',
    kind: 'comprehension',
    paragraphs: [
      'In the crowded districts of Lagos and Ibadan, land is so expensive that few families can afford a garden at ground level. Yet many households have found space above their heads. Flat roofs, once used only to dry clothes or to hold water tanks, now carry tomatoes, pepper, spinach and herbs grown in old tyres, plastic crates and sacks of soil.',
      'The idea is not new, but its appeal has grown. A rooftop garden can supply a family’s kitchen for much of the year, and the surplus can be sold to neighbours. Because the plants are watered from collected rainwater rather than from a costly tanker, the cost of keeping them is modest. Some households have even found that the vegetables taste better than those bought at the market, since they were picked the same morning.',
      'Such gardens are not without difficulties. A roof that was not built to bear weight may crack under wet soil, and a leaking tank can damage the ceiling below. Pests reach the plants more easily when they are exposed to birds and wind, and a single dry week can ruin a bed that is not watered carefully. Experienced gardeners therefore recommend small containers, light compost and a roof checked by a builder before any planting begins.',
      'Perhaps the greatest benefit is less visible. Neighbours who once lived in separate flats begin to talk over shared fences and exchange seedlings. A garden on a roof, in other words, does more than feed a household. It gives people a reason to climb the stairs and to know those who live on the floors below.',
    ],
  },
  {
    id: 'pass2-river',
    title: 'The River Behind the Factory',
    kind: 'comprehension',
    paragraphs: [
      'Along the lower reaches of many Nigerian rivers, the water that once supplied fishing communities now carries a grey film. Factories upstream release effluent at night, when fewer people are watching, and washing from car workshops drains straight into the channel. The fish that remain are smaller, and some have developed sores that the older fishermen say they never saw as children.',
      'The damage reaches the people who depend on the river most. Women who wash clothes and collect water for cooking are often the first to notice that the surface smells of oil. Households that cannot afford a borehole have little choice but to use the river, and the boiling they practise does not remove chemicals or heavy metals dissolved in the water.',
      'Enforcement has been weak. Environmental agencies have the power to fine polluters, but inspection teams are few and their visits are usually announced in advance. Some factories have installed treatment plants that run only when an inspector is expected. Where communities have reported violations, they have often been asked to prove the source, a task that requires equipment they do not possess.',
      'A fairer arrangement would place more of the burden on the polluter. Companies could be required to monitor their discharge continuously and to publish the results, and communities could be given a formal role in reporting. Without such changes, the river will remain a drain for those who profit from it, and a lifeline for those who can least afford to lose it.',
    ],
  },
  {
    id: 'pass2-harvest',
    title: 'A Cooperative Harvest',
    kind: 'cloze',
    paragraphs: [
      'Cassava farmers in the northern part of the state have long sold their produce to middlemen who (1) ___ the price at harvest time. The farmers, (2) ___ little money to store their crops, usually accept whatever is offered. A cooperative formed in 2019 (3) ___ to change this. Its members pool their harvests, hire a truck and sell directly to processors in the city, so that the profit (4) ___ to those who did the work.',
      'The arrangement has not been without setbacks. Early members (5) ___ the rules on quality, and several loads were rejected at the factory gate. The cooperative responded by training its members in grading and by appointing a treasurer who (6) ___ every payment in a published ledger. Trust, once lost, took time to (7) ___. Today the cooperative keeps a reserve fund (8) ___ it can pay farmers promptly even when buyers are late. Members who (9) ___ this discipline are rewarded with better prices. Other communities have since asked how the scheme (10) ___ and whether it could be copied.',
    ],
  },
  {
    id: 'pass2-letter',
    title: 'The Headmaster’s Letter',
    kind: 'comprehension',
    paragraphs: [
      'The letter arrived on a Monday, folded twice and sealed with tape that had yellowed with age. Mr Okafor read the envelope three times before he opened it. He had not seen that handwriting in twenty years, not since the school on the hill had closed its doors and the boys had scattered to the towns.',
      'Inside was a single page. The writer, a former pupil named Chidi, apologised for the silence and asked whether the old register still existed. He wanted to find a name, he wrote, a boy who had once shared his lunch and then disappeared in the rains of their last year. Mr Okafor put the page down and looked out at the field, where children were kicking a ball against the wall of the new block.',
      'He did not go to the cupboard at once. Instead he made tea, let it cool and sat with the letter in his lap. The register was there, of course; he had never thrown anything away. But he was not certain he wanted to open it. Some names, he thought, are better left in the rain.',
      'At last he stood, walked to the store room and lifted the dusty ledger onto the table. The spine cracked when he opened it, and a pressed leaf slipped from between the pages. He smiled, bent to pick it up and began to turn the pages slowly, searching for the year.',
    ],
  },
];

const ROWS: Row[] = [
  // ---- Section A: Comprehension (passage: gardens above the street) ----
  ['eng2-cp-01', 'Comprehension', 'hard', 'The writer suggests that rooftop gardens are attractive mainly because they:', ['reduce the cost of food and of watering', 'require a large sum of money to start', 'replace the need for any rain', 'are easy to build on any roof'], 0, 'The second paragraph says the plants are watered from collected rainwater, so keeping them is cheap, and the surplus can be sold. The other options are not supported.', { passage: 'pass2-rooftops' }],
  ['eng2-cp-02', 'Comprehension', 'hard', 'The phrase “does more than feed a household” suggests that the garden also:', ['makes the household wealthy', 'encourages contact between neighbours', 'provides shade for the street below', 'lowers the rent of the building'], 1, 'The last paragraph says the garden brings neighbours together, talking over fences and exchanging seedlings.', { passage: 'pass2-rooftops' }],
  ['eng2-cp-03', 'Comprehension', 'medium', 'As used in the third paragraph, “exposed” most nearly means:', ['hidden', 'damaged', 'unprotected', 'watered'], 2, 'Plants exposed to birds and wind are open to them, so “unprotected” is the sense. The passage does not say the plants are hidden, damaged or watered.', { passage: 'pass2-rooftops' }],
  ['eng2-cp-04', 'Comprehension', 'hard', 'According to the third paragraph, which of the following is a risk to a rooftop garden?', ['the plants grow too quickly', 'neighbours refuse to exchange seedlings', 'the vegetables taste too strong', 'the roof may crack under the weight of wet soil'], 3, 'The paragraph names cracking under wet soil and leaking tanks as risks. The other options are not mentioned.', { passage: 'pass2-rooftops' }],
  ['eng2-cp-05', 'Comprehension', 'hard', 'The writer’s tone in the final paragraph is best described as:', ['warm and reflective', 'bitter and critical', 'cautious and doubtful', 'urgent and alarmed'], 0, 'The closing paragraph looks warmly at what the garden means for community life, and it is neither critical nor alarmed.', { passage: 'pass2-rooftops' }],

  // ---- Section A: Summary (passage: the river behind the factory) ----
  ['eng2-su-01', 'Summary', 'medium', 'Which option best summarises the first paragraph?', ['Fish populations are growing because the rivers are clean.', 'Factories and workshops pollute the rivers, leaving the water and fish in poor condition.', 'Fishermen have moved to new rivers because the old ones dried up.', 'Oil spills occur once a year and are cleaned quickly.'], 1, 'The paragraph describes effluent and washing that pollute the river, and the poor condition of the water and fish. The other options are not in the text.', { passage: 'pass2-river' }],
  ['eng2-su-02', 'Summary', 'hard', 'Which option best summarises the second paragraph?', ['Boiling water makes it safe to drink in every case.', 'Women no longer wash clothes in the river.', 'Pollution harms the poor most, since they depend on the river and boiling does not remove dissolved chemicals.', 'Households prefer the river to a borehole.'], 2, 'The paragraph says poorer households depend on the river and that boiling does not remove dissolved chemicals. The other options contradict or ignore the text.', { passage: 'pass2-river' }],
  ['eng2-su-03', 'Summary', 'hard', 'Which option best summarises the third paragraph?', ['Inspectors visit every factory without warning.', 'Treatment plants work all the time without supervision.', 'Polluters are always punished quickly and fairly.', 'Enforcement is weak: inspections are few and announced, and communities struggle to prove violations.'], 3, 'The paragraph lists few and announced inspections, plants run only when inspectors come, and communities asked to prove the source. The other options reverse these points.', { passage: 'pass2-river' }],
  ['eng2-su-04', 'Summary', 'hard', 'Which option best summarises the whole passage?', ['Pollution harms the poorest, and lasting protection needs monitoring, disclosure and a role for affected communities.', 'Rivers should be closed to all fishing.', 'Factories are the only cause of water problems in the country.', 'Boiling water is the best solution for river pollution.'], 0, 'The passage traces how pollution harms poor communities and proposes monitoring, publication and a formal role for communities. The other options are not supported.', { passage: 'pass2-river' }],
  ['eng2-su-05', 'Summary', 'medium', 'Which statement is NOT supported by the passage?', ['Inspections are often announced in advance.', 'Every river in the country has now been cleaned by the government.', 'Some treatment plants run only when inspectors are expected.', 'Communities are asked to prove the source of pollution.'], 1, 'The passage says inspections are announced and that the rivers are still polluted. It never says that every river has been cleaned.', { passage: 'pass2-river' }],

  // ---- Section A: Cloze (passage: a cooperative harvest) ----
  ['eng2-cz-01', 'Cloze', 'medium', 'Choose the word that best fills gap (1).', ['deliver', 'decorate', 'dictate', 'deposit'], 2, 'Middlemen “dictate” the price, meaning they set it. The other verbs do not fit the sense.', { passage: 'pass2-harvest' }],
  ['eng2-cz-02', 'Cloze', 'hard', 'Choose the word that best fills gap (2).', ['though', 'without', 'which', 'having'], 3, '“Having” forms a phrase that describes the farmers. “Though”, “without” and “which” do not fit the grammar of the sentence.', { passage: 'pass2-harvest' }],
  ['eng2-cz-03', 'Cloze', 'hard', 'Choose the word that best fills gap (3).', ['set out', 'set off', 'set down', 'set aside'], 0, '“Set out to” means to begin with a purpose. The other phrasal verbs do not express that intention.', { passage: 'pass2-harvest' }],
  ['eng2-cz-04', 'Cloze', 'medium', 'Choose the word that best fills gap (4).', ['accepts', 'accrues', 'accents', 'accuses'], 1, '“Accrues to” means passes to someone over time. The other words do not fit the sense.', { passage: 'pass2-harvest' }],
  ['eng2-cz-05', 'Cloze', 'hard', 'Choose the word that best fills gap (5).', ['ignorance', 'ignore', 'ignored', 'ignoring'], 2, 'The past tense “ignored” fits the account of earlier events. “Ignore” and “ignoring” do not form a finite verb here, and “ignorance” is a noun.', { passage: 'pass2-harvest' }],
  ['eng2-cz-06', 'Cloze', 'hard', 'Choose the word that best fills gap (6).', ['record', 'recorded', 'recording', 'records'], 3, 'The relative pronoun “who” refers to the singular treasurer, so the verb takes -s: “records”.', { passage: 'pass2-harvest' }],
  ['eng2-cz-07', 'Cloze', 'medium', 'Choose the word that best fills gap (7).', ['rebuild', 'rebuilt', 'rebuilds', 'rebuilding'], 0, 'After “to”, the base form is needed: “to rebuild”.', { passage: 'pass2-harvest' }],
  ['eng2-cz-08', 'Cloze', 'hard', 'Choose the word that best fills gap (8).', ['despite', 'so that', 'unless', 'in case'], 1, '“So that” expresses the purpose of the reserve. “Despite” and “unless” reverse the sense, and “in case” does not give the same purpose.', { passage: 'pass2-harvest' }],
  ['eng2-cz-09', 'Cloze', 'medium', 'Choose the word that best fills gap (9).', ['observed', 'observing', 'observe', 'observer'], 2, 'The present tense “observe” agrees with the plural “members” in a general statement.', { passage: 'pass2-harvest' }],
  ['eng2-cz-10', 'Cloze', 'hard', 'Choose the word that best fills gap (10).', ['worked', 'working', 'work', 'works'], 3, 'The present tense “works” fits a general question about how the scheme functions. “Worked” would place it in the past.', { passage: 'pass2-harvest' }],

  // ---- Section A: Reading text (passage: the headmaster’s letter) ----
  ['eng2-rt-01', 'Reading text', 'hard', 'Why does Mr Okafor read the envelope three times?', ['the handwriting and the sender stir memories he is not ready to face', 'the writing is too faint to read', 'he expects the letter to contain money', 'the postmark is unclear'], 0, 'He has not seen that handwriting for twenty years, and the letter brings back the past. The passage gives no other reason.', { passage: 'pass2-letter' }],
  ['eng2-rt-02', 'Reading text', 'hard', 'The phrase “some names are better left in the rain” suggests that Mr Okafor:', ['believes the rain erases old records', 'prefers that painful memories stay unexamined', 'wants to forget the school’s history entirely', 'thinks the boy has died'], 1, 'He hesitates to open the register and would rather leave some memories alone. The passage does not say the boy died or that rain erases records.', { passage: 'pass2-letter' }],
  ['eng2-rt-03', 'Reading text', 'medium', 'According to the passage, what does Chidi want?', ['money for the school', 'a job at the new block', 'to find a name in the old register', 'permission to visit the field'], 2, 'Chidi wants to find a boy’s name in the old register.', { passage: 'pass2-letter' }],
  ['eng2-rt-04', 'Reading text', 'hard', 'The pressed leaf slipping from the pages most likely suggests that the ledger:', ['was damaged by the rain', 'belongs to another school', 'has been copied from another register', 'has been kept untouched for many years'], 3, 'A leaf pressed between pages that have not been opened for years suggests the ledger has been left alone for a long time.', { passage: 'pass2-letter' }],
  ['eng2-rt-05', 'Reading text', 'hard', 'The writer’s main purpose in the passage is to:', ['show how an unexpected letter reawakens a past connection', 'describe the closing of a school', 'criticise former pupils for their silence', 'explain the rules for keeping school registers'], 0, 'The whole passage follows how a letter from a former pupil stirs memories in the headmaster.', { passage: 'pass2-letter' }],

  // ---- Section B: Sentence interpretation ----
  ['eng2-si-01', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The minister’s speech was a damp squib, and few delegates bothered to applaud.”', ['it was a speech delivered in the rain', 'it was a disappointing event that produced little effect', 'it was an angry outburst that offended the audience', 'it was a long address that tired the listeners'], 1, '“A damp squib” is something that fails to produce its expected effect.'],
  ['eng2-si-02', 'Sentence interpretation', 'hard', 'What does the sentence mean? “After months of silence, the company finally came clean about the faulty batch.”', ['the company cleaned its factory floor', 'the company paid off all its debts', 'the company admitted the truth openly', 'the company changed its name'], 2, '“To come clean” means to confess or reveal the truth.'],
  ['eng2-si-03', 'Sentence interpretation', 'hard', 'What does the sentence mean? “She has a finger in every pie, so she knows what is happening in the town.”', ['she cooks many different dishes', 'she dislikes sweet foods', 'she has hurt her hand', 'she is involved in many activities'], 3, '“To have a finger in every pie” means to be involved in many different activities.'],
  ['eng2-si-04', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The new manager is a fish out of water in the rural branch.”', ['he feels uncomfortable in unfamiliar surroundings', 'he enjoys fishing in the rural areas', 'he has been dismissed from the rural branch', 'he prefers city life to the countryside'], 0, '“A fish out of water” is someone who feels out of place in unfamiliar surroundings.'],
  ['eng2-si-05', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The negotiations hit a brick wall when the union refused to compromise.”', ['the talks were completed quickly', 'the talks reached a deadlock', 'the union built a new wall', 'the negotiators left the building in anger'], 1, '“To hit a brick wall” means to reach an impasse. Refusing to compromise stopped the talks from moving forward.'],

  // ---- Section B: Antonyms ----
  ['eng2-an-01', 'Antonyms', 'hard', 'The witness gave a candid account of the events. Choose the word most nearly OPPOSITE in meaning to “candid”.', ['honest', 'brief', 'evasive', 'detailed'], 2, 'Candid means frank and open. Its opposite is evasive. Honest and detailed are close in meaning to candid, not opposed to it.'],
  ['eng2-an-02', 'Antonyms', 'hard', 'The politician’s promise was sincere. Choose the word most nearly OPPOSITE in meaning to “sincere”.', ['modest', 'honest', 'careful', 'insincere'], 3, 'Sincere means genuine. Its opposite is insincere. Honest is close to sincere, so it is the trap.'],
  ['eng2-an-03', 'Antonyms', 'hard', 'The surgeon’s hands were steady throughout the operation. Choose the word most nearly OPPOSITE in meaning to “steady”.', ['unsteady', 'firm', 'careful', 'quick'], 0, 'Steady means not shaking or wavering. Its opposite is unsteady. Firm and careful are close to steady.'],
  ['eng2-an-04', 'Antonyms', 'hard', 'The town’s economy has been stagnant for years. Choose the word most nearly OPPOSITE in meaning to “stagnant”.', ['dull', 'prosperous', 'dirty', 'silent'], 1, 'Stagnant means not growing or moving. Its opposite is prosperous, meaning thriving.'],
  ['eng2-an-05', 'Antonyms', 'hard', 'Her tone was deferential to the elders. Choose the word most nearly OPPOSITE in meaning to “deferential”.', ['polite', 'gentle', 'disrespectful', 'silent'], 2, 'Deferential means showing respect to others. Its opposite is disrespectful. Polite and gentle are close to deferential.'],

  // ---- Section B: Synonyms ----
  ['eng2-sy-01', 'Synonyms', 'hard', 'The judge’s verdict was unequivocal. Choose the word nearly the same in meaning to “unequivocal”.', ['ambiguous', 'delayed', 'partial', 'clear'], 3, 'Unequivocal means leaving no doubt. Clear has the same sense. Ambiguous is its opposite.'],
  ['eng2-sy-02', 'Synonyms', 'hard', 'The students were disconcerted by the sudden change in the timetable. Choose the word nearly the same in meaning to “disconcerted”.', ['unsettled', 'pleased', 'amused', 'relaxed'], 0, 'Disconcerted means thrown off balance or unsettled. Unsettled has the same meaning.'],
  ['eng2-sy-03', 'Synonyms', 'hard', 'The villagers sought to avert a famine by rationing the grain. Choose the word nearly the same in meaning to “avert”.', ['cause', 'prevent', 'delay', 'celebrate'], 1, 'To avert something is to prevent it from happening. Delay is close, but it does not stop the event.'],
  ['eng2-sy-04', 'Synonyms', 'hard', 'The board’s decision was arbitrary. Choose the word nearly the same in meaning to “arbitrary”.', ['fair', 'wise', 'random', 'lengthy'], 2, 'Arbitrary means decided by chance or whim, without reason. Random has the same sense.'],
  ['eng2-sy-05', 'Synonyms', 'hard', 'He spoke with considerable eloquence. Choose the word nearly the same in meaning to “eloquence”.', ['stammering', 'silence', 'anger', 'fluency'], 3, 'Eloquence is skill in speaking, and fluency has the same sense. Stammering is its opposite.'],

  // ---- Section B: Basic grammar ----
  ['eng2-bg-01', 'Basic grammar', 'hard', 'Had I known about the delay, I ___ earlier.', ['would have left', 'would leave', 'will leave', 'left'], 0, 'The third conditional describes an unreal past, so “would have left” is correct.'],
  ['eng2-bg-02', 'Basic grammar', 'hard', 'The number of students who passed the test ___ encouraging.', ['are', 'was', 'were', 'have been'], 1, '“The number” is the singular subject here, so the verb is “was”.'],
  ['eng2-bg-03', 'Basic grammar', 'hard', 'She insisted that the committee ___ the report before the meeting.', ['reviews', 'reviewed', 'review', 'will review'], 2, 'After “insisted that”, the subjunctive uses the base form: “review”.'],
  ['eng2-bg-04', 'Basic grammar', 'hard', 'Not only ___ the results published late, but they were also incorrect.', ['the results were', 'the results have', 'have the results', 'were the results'], 3, 'After “not only” at the start of a sentence, the verb and subject are inverted: “were the results”.'],
  ['eng2-bg-05', 'Basic grammar', 'hard', 'The children were made ___ their rooms before dinner.', ['to clean', 'cleaning', 'cleaned', 'clean'], 0, 'In the passive, “made” is followed by “to” and the infinitive: “made to clean”.'],
  ['eng2-bg-06', 'Basic grammar', 'hard', 'Scarcely had the rain stopped ___ the children rushed outside.', ['than', 'when', 'then', 'that'], 1, '“Scarcely … when” is the fixed pattern for two events happening one after another.'],
  ['eng2-bg-07', 'Basic grammar', 'hard', 'The book, ___ was written in 1960, is still widely read.', ['who', 'whom', 'which', 'what'], 2, 'The non-defining clause refers to a thing, so the relative pronoun is “which”.'],
  ['eng2-bg-08', 'Basic grammar', 'hard', 'Each of the candidates ___ asked to bring a pen.', ['were', 'are', 'is', 'was'], 3, '“Each” takes a singular verb, so the answer is “was”.'],
  ['eng2-bg-09', 'Basic grammar', 'hard', 'This is ___ building in the city.', ['the tallest', 'the taller', 'the most tall', 'the tallest of'], 0, 'The superlative form is “the tallest”. “The most tall” is not standard, and “of” does not follow the adjective here.'],
  ['eng2-bg-10', 'Basic grammar', 'hard', 'I wish I ___ the answer to that question.', ['know', 'knew', 'would know', 'had known'], 1, '“I wish” plus the past simple expresses a present wish: “knew”.'],

  // ---- Section C: Oral forms ----
  ['eng2-v-01', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['book', 'look', 'boot', 'good'], 2, 'Book, look and good share the short vowel /ʊ/. Boot has the long vowel /uː/.'],
  ['eng2-v-02', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['bird', 'word', 'heard', 'bed'], 3, 'Bird, word and heard share the vowel /ɜː/. Bed has the vowel /e/.'],
  ['eng2-c-01', 'Consonants', 'medium', 'Which word begins with a consonant sound different from the other three?', ['chin', 'jam', 'gem', 'gym'], 0, 'Jam, gem and gym begin with /dʒ/. Chin begins with /tʃ/.'],
  ['eng2-c-02', 'Consonants', 'medium', 'Which word ends with a consonant sound different from the other three?', ['bath', 'bathe', 'path', 'mouth'], 1, 'Bath, path and mouth end with the voiceless /θ/. Bathe ends with the voiced /ð/.'],
  ['eng2-rh-01', 'Rhymes and homophones', 'medium', 'Which word rhymes with “brave”?', ['brain', 'bravery', 'grave', 'brass'], 2, 'Grave ends with the same vowel and consonant sounds as brave, /eɪv/. The other words do not rhyme with it.'],
  ['eng2-rh-02', 'Rhymes and homophones', 'medium', 'Which pair of words are homophones?', ['lead / lean', 'moose / mouse', 'thick / sick', 'sent / scent'], 3, 'Sent and scent are both pronounced /sent/ but have different meanings. The other pairs differ in sound.'],
  ['eng2-ws-01', 'Word stress', 'hard', 'The word “contract” is stressed on its first syllable when it is used as:', ['a noun', 'a verb', 'an adjective', 'an adverb'], 0, 'As a noun (a contract), the stress falls on the first syllable: CON-tract. As a verb, it falls on the second: con-TRACT.'],
  ['eng2-ws-02', 'Word stress', 'medium', 'Which word is stressed on its second syllable?', ['CANdid', 'aMAZing', 'PREsent', 'TEACHer'], 1, 'In “aMAZing” the stress falls on the second syllable. The other three words stress the first.'],
  ['eng2-es-01', 'Emphatic stress', 'hard', '“I never said he stole the money.” With stress on “never”, the speaker is:', ['stating that he said it once', 'asking whether he stole the money', 'emphatically denying that he said it', 'confirming the theft'], 2, 'Stressing “never” gives the strongest possible denial that the speaker said it.'],
  ['eng2-es-02', 'Emphatic stress', 'hard', '“She is coming TOMORROW.” The stress on “tomorrow” shows that:', ['she is not coming at all', 'she is coming, but the verb is unclear', 'someone else will come on her behalf', 'it is tomorrow, and not another day, that she is coming'], 3, 'Stress on “tomorrow” contrasts the day with another day. The other options do not follow from it.'],
];

export const ENGLISH_MOCK2_QUESTIONS = build('english', ROWS, 2);
