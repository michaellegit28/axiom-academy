import type { Passage } from '../../types';
import { build, type Row } from './author';

/**
 * Use of English, Gen Mock 5 of 5: 60 questions to the JAMB blueprint, with its own
 * four passages. Original texts, not the prescribed JAMB reading.
 *
 *   Section A (25): comprehension 5, summary 5, cloze 10, reading text 5.
 *   Section B (25): sentence interpretation 5, antonyms 5, synonyms 5, basic grammar 10.
 *   Section C (10): vowels, consonants, rhymes and homophones, word stress, emphatic stress (two each).
 */
export const ENGLISH_MOCK5_PASSAGES: readonly Passage[] = [
  {
    id: 'pass5-solar',
    title: 'Sunlight for Village Schools',
    kind: 'comprehension',
    paragraphs: [
      'In many rural communities, the school day ends when the sun goes down, and pupils who wish to study after dark must do so by the light of a kerosene lamp. The smoke from these lamps stains the walls and harms the eyes of children who already spend long hours reading in dim rooms. For a generation, this was simply accepted as part of village life.',
      'Solar panels have begun to change that picture. A single panel, mounted on the roof of a classroom, can charge a battery that powers a few bulbs and a radio for several evenings. Teachers now use the light to run adult literacy classes, and pupils who once had to leave early to help at home can stay for extra lessons after the day’s work is done.',
      'The technology is not free of problems. Batteries wear out after a few years and must be replaced at a cost that many communities cannot easily meet. Panels are sometimes stolen, and where no one has been trained to repair them, a broken inverter may sit unused for months. Some projects have failed because the donor who installed the equipment left without arranging maintenance.',
      'The most successful schemes share one feature: the community owns the system. When parents contribute a small monthly sum, and a trained local technician is paid to look after the equipment, the lights stay on long after the visitors have gone. Light, in this sense, is less a gift than a responsibility shared among those who benefit from it.',
    ],
  },
  {
    id: 'pass5-trust',
    title: 'Trust in the Market',
    kind: 'comprehension',
    paragraphs: [
      'In a busy market, a trader’s reputation may be worth more than the goods on her table. Customers who return year after year do so because they know that the scale will not be tampered with and that the cloth is exactly what it appears to be. Such trust is built slowly, through small honesties repeated over many seasons.',
      'Economists sometimes describe this trust as social capital, a resource that lowers the cost of doing business. A buyer who trusts a seller need not inspect every bag or bargain endlessly over each price. The transaction is quicker, and both parties save time and effort. Markets that lack this trust, by contrast, tend to be slower, more suspicious and less productive.',
      'Trust can also be damaged quickly. A single trader caught selling counterfeit goods may lose the custom of entire families, and the story travels faster than any apology could. Some traders therefore join associations that vouch for their members and expel those who cheat. The threat of exclusion, in these cases, does more to protect buyers than any police patrol.',
      'Yet trust has limits. Groups that trust only their own members may exclude outsiders, and a market dominated by a few well-connected families can become unfair to newcomers. A healthy market needs trust that extends beyond family and tribe, and that is protected by rules that apply to everyone equally.',
    ],
  },
  {
    id: 'pass5-letter-to-editor',
    title: 'The Drains of Our Street',
    kind: 'cloze',
    paragraphs: [
      'Dear Editor, for three months the drains on our street have been blocked by refuse, and every heavy rain now (1) ___ the road. Children wade through brown water on their way to school, and the smell from the gutters (2) ___ many residents to keep their windows closed even in the afternoon. We have written to the local council twice, yet no officer has (3) ___ to inspect the site.',
      'The council’s silence is hard to (4) ___. Our residents pay their rates each year, and we expect the drains to be cleared (5) ___ the rainy season begins. A neighbour who (6) ___ the council last week was told that the request had been logged, but no date was given. Several of us have agreed to clear the blockage ourselves, (7) ___ we are not officially permitted to do so. Surely a public service that (8) ___ its own duty should not depend on the goodwill of its residents.',
      'We do not wish to (9) ___ the council’s officers, many of whom are overworked. We ask only that they (10) ___ a visit to our street this month and give us a clear timetable for repairs. Until then, we will keep recording the damage and the complaints, so that the record is ready if the matter is raised again. Yours faithfully, the residents of Ajoke Street.',
    ],
  },
  {
    id: 'pass5-engineer',
    title: 'The Bridge Builder’s Notebook',
    kind: 'comprehension',
    paragraphs: [
      'The notebook belonged to an engineer who had supervised the building of a river crossing in the 1960s. Its pages were filled with careful sketches of cables and piers, and with the names of the labourers who had worked through the rains. On the last page, in pencil, he had written a single sentence: a bridge is only finished when someone has crossed it in a storm.',
      'His granddaughter read the notebook in the summer she turned sixteen. She had grown up hearing the story of the bridge, but she had never understood why her grandfather spoke of it with such quiet pride. The notes explained it. He had insisted on testing the structure with heavy lorries, not in fair weather but when the river was swollen and the wind was strong.',
      'Some of his colleagues had considered the tests reckless. The river could take a bridge, they argued, and the cost of delay was high. He answered that the people who would cross the bridge had no say in the testing, and so the testing must be honest. When the storm came the following year, the bridge held, and the engineers who had doubted him stood on the bank and said nothing.',
      'The granddaughter closed the notebook and looked out at the river. A bridge, she thought, is not built by calculation alone. It is built by those who are willing to be accountable for it, and by those who refuse to call a task complete until it has been proven under pressure.',
    ],
  },
];

const ROWS: Row[] = [
  // ---- Section A: Comprehension (passage: sunlight for village schools) ----
  ['eng5-cp-01', 'Comprehension', 'hard', 'According to the first paragraph, the kerosene lamps were harmful because they:', ['stained the walls and damaged children’s eyes', 'made the classrooms too hot', 'attracted insects into the schools', 'were too expensive for families to buy'], 0, 'The first paragraph says the smoke stains the walls and harms the eyes of children who already read in dim rooms.', { passage: 'pass5-solar' }],
  ['eng5-cp-02', 'Comprehension', 'hard', 'The writer mentions pupils who “once had to leave early to help at home” in order to show that solar light:', ['made school hours shorter', 'allowed some pupils to attend extra lessons', 'replaced the need for teachers', 'removed the need for homework'], 1, 'Solar light allows those pupils to stay for extra lessons after the day’s work, which means it lets them study more.', { passage: 'pass5-solar' }],
  ['eng5-cp-03', 'Comprehension', 'medium', 'As used in the third paragraph, “dim” most nearly means:', ['bright', 'noisy', 'poorly lit', 'crowded'], 2, 'Dim rooms are poorly lit. “Bright” is the opposite.', { passage: 'pass5-solar' }],
  ['eng5-cp-04', 'Comprehension', 'hard', 'Which of the following is given in the passage as a reason some solar projects failed?', ['the panels were too large for the roofs', 'pupils refused to study in the light', 'the schools were closed by the government', 'the donor left without arranging maintenance'], 3, 'The third paragraph says some projects failed because the donor left without arranging maintenance.', { passage: 'pass5-solar' }],
  ['eng5-cp-05', 'Comprehension', 'hard', 'The writer concludes that the most successful schemes are those in which:', ['the community owns the system and pays for its upkeep', 'the government controls all the equipment', 'the lights are used only for adult classes', 'donors install the equipment and never return'], 0, 'The final paragraph says the community ownership, with parents contributing and a technician paid, is the key feature.', { passage: 'pass5-solar' }],

  // ---- Section A: Summary (passage: trust in the market) ----
  ['eng5-su-01', 'Summary', 'medium', 'Which option best summarises the first paragraph?', ['Customers never return to the same trader.', 'A trader’s reputation for honesty, built over time, keeps customers coming back.', 'Traders keep their goods on tables to attract buyers.', 'Scales are rarely used in markets.'], 1, 'The paragraph says customers return because they trust the trader, and that trust is built slowly over many seasons.', { passage: 'pass5-trust' }],
  ['eng5-su-02', 'Summary', 'hard', 'Which option best summarises the second paragraph?', ['Trust is unnecessary in markets that have good scales.', 'Buyers should always bargain endlessly over prices.', 'Trust makes transactions quicker and cheaper, while markets without trust tend to be slower and less productive.', 'Economists believe trust has no effect on business.'], 2, 'The paragraph says trust lowers the cost of business, making transactions faster, while distrustful markets are slower and less productive.', { passage: 'pass5-trust' }],
  ['eng5-su-03', 'Summary', 'hard', 'Which option best summarises the third paragraph?', ['Traders who cheat are always rewarded.', 'Police patrols are the only way to protect buyers.', 'Apologies restore lost trust immediately.', 'Trust can be lost quickly, so some traders join associations that expel members who cheat.'], 3, 'The paragraph says trust is easily lost and that associations protect buyers by expelling those who cheat. The other options contradict it.', { passage: 'pass5-trust' }],
  ['eng5-su-04', 'Summary', 'hard', 'Which option best summarises the whole passage?', ['Trust is valuable for markets, but it must extend beyond family and be protected by rules that apply to everyone.', 'Trust is always beneficial and needs no rules.', 'Markets would work better if buyers never trusted anyone.', 'Only large families should run markets.'], 0, 'The passage argues that trust is valuable but has limits, and that fair rules are needed so trust extends beyond family groups.', { passage: 'pass5-trust' }],
  ['eng5-su-05', 'Summary', 'medium', 'Which statement is NOT supported by the passage?', ['A single trader caught selling counterfeit goods may lose many customers.', 'Trust is never damaged once it has been built.', 'Groups that trust only their own members may exclude outsiders.', 'Some associations expel members who cheat.'], 1, 'The passage says trust can be damaged quickly, so the statement that it is never damaged contradicts the text.', { passage: 'pass5-trust' }],

  // ---- Section A: Cloze (passage: the drains of our street) ----
  ['eng5-cz-01', 'Cloze', 'medium', 'Choose the word that best fills gap (1).', ['flooded', 'flooding', 'floods', 'flood'], 2, 'The habitual present “floods” describes what every heavy rain does, and it agrees with the singular subject “every heavy rain”.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-02', 'Cloze', 'hard', 'Choose the word that best fills gap (2).', ['force', 'forced', 'forcing', 'forces'], 3, 'The subject “the smell” is singular, so the present form “forces” agrees with it.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-03', 'Cloze', 'hard', 'Choose the word that best fills gap (3).', ['come', 'came', 'coming', 'comes'], 0, 'The present perfect “has come to inspect” needs the past participle “come”, which is the base form.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-04', 'Cloze', 'hard', 'Choose the word that best fills gap (4).', ['understanding', 'understand', 'understood', 'understands'], 1, '“Hard to understand” is the fixed adjective pattern, so the base form is needed.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-05', 'Cloze', 'hard', 'Choose the word that best fills gap (5).', ['after', 'until', 'before', 'despite'], 2, '“Before the rainy season begins” gives the deadline the residents expect. The other words do not give that sense.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-06', 'Cloze', 'medium', 'Choose the word that best fills gap (6).', ['contacts', 'contact', 'contacting', 'contacted'], 3, 'The relative clause “who … the council” is in the past, so the simple past “contacted” fits.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-07', 'Cloze', 'hard', 'Choose the word that best fills gap (7).', ['although', 'because', 'so', 'unless'], 0, '“Although” introduces the contrast between clearing the blockage and not being permitted to do so.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-08', 'Cloze', 'hard', 'Choose the word that best fills gap (8).', ['neglect', 'neglects', 'neglected', 'neglecting'], 1, 'The relative clause “that … its own duty” refers to a public service, which is singular, so the verb takes -s: “neglects”.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-09', 'Cloze', 'medium', 'Choose the word that best fills gap (9).', ['offended', 'offensive', 'offend', 'offence'], 2, 'After “to”, the base form is needed: “to offend”. The other forms are not verbs in this position.', { passage: 'pass5-letter-to-editor' }],
  ['eng5-cz-10', 'Cloze', 'hard', 'Choose the word that best fills gap (10).', ['made', 'making', 'makes', 'make'], 3, 'After “ask that they”, the subjunctive base form “make” is used.', { passage: 'pass5-letter-to-editor' }],

  // ---- Section A: Reading text (passage: the bridge builder’s notebook) ----
  ['eng5-rt-01', 'Reading text', 'hard', 'The sentence written on the last page of the notebook suggests that the engineer believed a bridge:', ['must be proven under real conditions before it is finished', 'should be built quickly to save money', 'is only useful for lorries', 'needs no testing once it is built'], 0, 'The sentence says a bridge is only finished when someone has crossed it in a storm, meaning it must be tested in real conditions.', { passage: 'pass5-engineer' }],
  ['eng5-rt-02', 'Reading text', 'hard', 'Why did the engineer insist on testing the bridge in bad weather?', ['the weather was cheaper for the testing', 'the people who crossed it had no say, so the testing had to be honest', 'his colleagues had asked him to', 'the lorries could not travel in fair weather'], 1, 'The engineer argued that the people who would use the bridge had no say, so the testing must be honest, which requires real conditions.', { passage: 'pass5-engineer' }],
  ['eng5-rt-03', 'Reading text', 'medium', 'The phrase “the engineers who had doubted him stood on the bank and said nothing” suggests that they:', ['were angry that the bridge held', 'had left the site before the storm', 'were proved wrong and had no reply', 'wanted to test the bridge again'], 2, 'Their silence after the bridge held suggests that they had been proved wrong and had no answer.', { passage: 'pass5-engineer' }],
  ['eng5-rt-04', 'Reading text', 'hard', 'The granddaughter’s final reflection suggests that a bridge is built by:', ['calculation alone', 'the labourers who work only in fair weather', 'the colleagues who opposed the testing', 'those who are willing to be accountable and who refuse to call a task complete until it is proven'], 3, 'Her reflection says a bridge is built by people willing to be accountable and who refuse to call it finished until it is tested.', { passage: 'pass5-engineer' }],
  ['eng5-rt-05', 'Reading text', 'hard', 'The main purpose of the passage is to:', ['show how an engineer’s integrity is passed down through a family', 'explain how to design a river crossing', 'criticise engineers who work in the 1960s', 'describe a summer holiday by a river'], 0, 'The passage follows the engineer’s principles as the granddaughter discovers them, showing how his integrity is remembered and passed on.', { passage: 'pass5-engineer' }],

  // ---- Section B: Sentence interpretation ----
  ['eng5-si-01', 'Sentence interpretation', 'hard', 'What does the sentence mean? “After the scandal, the director was forced to step down, and the board washed its hands of the matter.”', ['the board cleaned its office', 'the board refused to take responsibility for it', 'the board washed the director’s clothes', 'the board asked the director to wash the floors'], 1, '“To wash one’s hands of something” means to refuse to take responsibility for it.'],
  ['eng5-si-02', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The new law will cut the ground from under the feet of the smugglers.”', ['the law will make the smugglers stand taller', 'the law will build a road for the smugglers', 'the law will remove the basis on which the smugglers operate', 'the law will punish the smugglers’ families'], 2, '“To cut the ground from under someone’s feet” means to undermine the basis of their position.'],
  ['eng5-si-03', 'Sentence interpretation', 'hard', 'What does the sentence mean? “He was in two minds about accepting the job offer.”', ['he had accepted two jobs', 'he was certain about the job', 'he had turned down the offer completely', 'he was undecided'], 3, '“To be in two minds” means to be undecided or uncertain.'],
  ['eng5-si-04', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The chairman’s comments were a thinly veiled threat to the union.”', ['the comments were a warning hidden behind polite words', 'the comments were a clear and open promise', 'the chairman covered his face while speaking', 'the union was invited to a veil ceremony'], 0, '“Thinly veiled” means barely hidden. Here a threat is disguised by polite language.'],
  ['eng5-si-05', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The project was a white elephant that drained the council’s budget.”', ['the project was a success that earned money', 'the project was expensive and of little practical use', 'the project used white animals in its design', 'the project was finished ahead of schedule'], 1, 'A “white elephant” is an expensive possession that is of little use to its owner.'],

  // ---- Section B: Antonyms ----
  ['eng5-an-01', 'Antonyms', 'hard', 'The minister’s explanation was vague and left many questions unanswered. Choose the word most nearly OPPOSITE in meaning to “vague”.', ['obscure', 'unclear', 'precise', 'general'], 2, 'Vague means not clearly defined. Its opposite is precise. Obscure, unclear and general are close in meaning to vague.'],
  ['eng5-an-02', 'Antonyms', 'hard', 'The teacher’s attitude towards the pupils was lenient. Choose the word most nearly OPPOSITE in meaning to “lenient”.', ['kind', 'patient', 'generous', 'strict'], 3, 'Lenient means permissive and not severe. Its opposite is strict. Kind, patient and generous are not opposites of lenient.'],
  ['eng5-an-03', 'Antonyms', 'hard', 'The old house was spacious, with high ceilings and wide rooms. Choose the word most nearly OPPOSITE in meaning to “spacious”.', ['cramped', 'roomy', 'ample', 'large'], 0, 'Spacious means having much room. Its opposite is cramped. Roomy, ample and large are close in meaning to spacious.'],
  ['eng5-an-04', 'Antonyms', 'hard', 'The village chief was known for his tolerance of different views. Choose the word most nearly OPPOSITE in meaning to “tolerance”.', ['patience', 'intolerance', 'acceptance', 'forgiveness'], 1, 'Tolerance means accepting views different from one’s own. Its opposite is intolerance. Patience, acceptance and forgiveness are close to tolerance.'],
  ['eng5-an-05', 'Antonyms', 'hard', 'The artist’s early work was crude, but her later paintings were refined. Choose the word most nearly OPPOSITE in meaning to “crude”.', ['rough', 'primitive', 'sophisticated', 'clumsy'], 2, 'Crude means lacking refinement. Its opposite is sophisticated. Rough, primitive and clumsy are close in meaning to crude.'],

  // ---- Section B: Synonyms ----
  ['eng5-sy-01', 'Synonyms', 'hard', 'The lawyer’s argument was convincing to the judge. Choose the word nearly the same in meaning to “convincing”.', ['confusing', 'weak', 'lengthy', 'persuasive'], 3, 'Convincing means persuasive or believable. Persuasive has the same meaning. Confusing and weak are not synonyms.'],
  ['eng5-sy-02', 'Synonyms', 'hard', 'The crowd was jubilant when the team won the final. Choose the word nearly the same in meaning to “jubilant”.', ['elated', 'gloomy', 'angry', 'puzzled'], 0, 'Jubilant means full of joy. Elated has the same sense. Gloomy is its opposite.'],
  ['eng5-sy-03', 'Synonyms', 'hard', 'The committee’s report was thorough and exhaustive. Choose the word nearly the same in meaning to “exhaustive”.', ['brief', 'complete', 'careless', 'rushed'], 1, 'Exhaustive means thorough and complete. Complete has the same sense. Brief and rushed are opposites.'],
  ['eng5-sy-04', 'Synonyms', 'hard', 'The officials were determined to curb the spread of the disease. Choose the word nearly the same in meaning to “curb”.', ['encourage', 'expand', 'restrain', 'advertise'], 2, 'To curb is to restrain or control. Restrain has the same meaning. Encourage and expand are its opposites or unrelated.'],
  ['eng5-sy-05', 'Synonyms', 'hard', 'The rebels were defiant in the face of the army’s warnings. Choose the word nearly the same in meaning to “defiant”.', ['obedient', 'submissive', 'cooperative', 'resistant'], 3, 'Defiant means openly resisting authority. Resistant has the same sense. Obedient, submissive and cooperative are its opposites.'],

  // ---- Section B: Basic grammar ----
  ['eng5-bg-01', 'Basic grammar', 'hard', 'The players, ___ the coach had praised, were rewarded with a holiday.', ['whom', 'who', 'which', 'whose'], 0, 'The object of “praised” is the relative pronoun “whom”, referring to the players.'],
  ['eng5-bg-02', 'Basic grammar', 'hard', 'By the time the rescue team arrived, the climbers ___ down the mountain.', ['came', 'had come', 'have come', 'were coming'], 1, 'The past perfect “had come” shows an action completed before the rescue team arrived.'],
  ['eng5-bg-03', 'Basic grammar', 'hard', 'The directors suggested that the budget ___ reviewed at the next meeting.', ['is', 'was', 'be', 'will be'], 2, 'After “suggested that”, the subjunctive base form “be” is used.'],
  ['eng5-bg-04', 'Basic grammar', 'hard', 'You should have ___ the warning before you started the engine.', ['heed', 'heeding', 'heeds', 'heeded'], 3, 'After “should have”, the past participle is needed: “heeded”.'],
  ['eng5-bg-05', 'Basic grammar', 'hard', 'The new hospital is ___ than the old one, but it is still too small.', ['much larger', 'more large', 'the larger', 'largest'], 0, 'The comparative of “large” with an intensifier is “much larger”.'],
  ['eng5-bg-06', 'Basic grammar', 'hard', 'It was ___ the storm that the roof collapsed.', ['while', 'during', 'when', 'as'], 1, 'The preposition “during” is followed by a noun phrase, “the storm”. The other words are conjunctions and do not fit.'],
  ['eng5-bg-07', 'Basic grammar', 'hard', 'Not only did the company reduce its prices, ___ it also improved the service.', ['and', 'so', 'but', 'yet'], 2, 'The correlative pattern “not only … but also” uses “but” to introduce the second item.'],
  ['eng5-bg-08', 'Basic grammar', 'hard', 'The students were advised to ___ the instructions before they began.', ['reading', 'reads', 'to read', 'read'], 3, 'After the verb “advise” in this structure, the base form “read” is used.'],
  ['eng5-bg-09', 'Basic grammar', 'hard', 'She has been working on the project ___ March.', ['since', 'for', 'during', 'from'], 0, '“Since” is used with a point in time. “March” is a point in time, so “since” is correct.'],
  ['eng5-bg-10', 'Basic grammar', 'hard', 'The police have ___ the missing car to a garage on the outskirts of the city.', ['traces', 'traced', 'tracing', 'trace'], 1, 'The present perfect needs the past participle “traced”.'],

  // ---- Section C: Oral forms ----
  ['eng5-v-01', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['meat', 'seat', 'sit', 'heat'], 2, 'Meat, seat and heat share the long vowel /iː/. Sit has the short vowel /ɪ/.'],
  ['eng5-v-02', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['coat', 'boat', 'note', 'cot'], 3, 'Coat, boat and note share the diphthong /əʊ/. Cot has the short vowel /ɒ/.'],
  ['eng5-c-01', 'Consonants', 'medium', 'Which word begins with a consonant sound different from the other three?', ['chin', 'cat', 'key', 'cool'], 0, 'Cat, key and cool begin with /k/. Chin begins with /tʃ/.'],
  ['eng5-c-02', 'Consonants', 'medium', 'Which word ends with a consonant sound different from the other three?', ['rose', 'house', 'nose', 'lose'], 1, 'Rose, nose and lose end with the voiced /z/. House ends with the voiceless /s/.'],
  ['eng5-rh-01', 'Rhymes and homophones', 'medium', 'Which word rhymes with “sound”?', ['sun', 'sand', 'around', 'sign'], 2, 'Around ends with the same /aʊnd/ sound as sound. The other words do not rhyme with it.'],
  ['eng5-rh-02', 'Rhymes and homophones', 'medium', 'Which pair of words are homophones?', ['hat / hate', 'cup / cop', 'bit / beat', 'weak / week'], 3, 'Weak and week are both pronounced /wiːk/ but have different meanings. The other pairs differ in sound.'],
  ['eng5-ws-01', 'Word stress', 'hard', 'The word “object” is stressed on its first syllable when it is used as:', ['a noun', 'a verb', 'an adverb', 'an adjective'], 0, 'As a noun (an object), the stress falls on the first syllable: OB-ject. As a verb (to object), it falls on the second.'],
  ['eng5-ws-02', 'Word stress', 'medium', 'Which word is stressed on its second syllable?', ['ENgineer', 'comPUter', 'MOUNtain', 'FORtune'], 1, '“comPUter” is stressed on its second syllable. The other three stress the first.'],
  ['eng5-es-01', 'Emphatic stress', 'hard', '“I WANT to go home.” With stress on “want”, the speaker is:', ['contrasting the going with the staying', 'asking whether the listener wants to go', 'stressing a strong desire to go home', 'denying that they will go home'], 2, 'Stress on “want” emphasises the speaker’s strong desire to go home.'],
  ['eng5-es-02', 'Emphatic stress', 'hard', '“She was not happy about the DECISION.” With stress on “decision”, the speaker means:', ['she was not happy about anything at all', 'she made the decision herself', 'the decision was announced in the morning', 'she was not happy about the decision specifically, though she may have been happy about other things'], 3, 'Stress on “decision” narrows the unhappiness to that one thing, leaving open that she may have been pleased about others.'],
];

export const ENGLISH_MOCK5_QUESTIONS = build('english', ROWS, 5);
