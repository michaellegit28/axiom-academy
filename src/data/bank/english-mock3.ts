import type { Passage } from '../../types';
import { build, type Row } from './author';

/**
 * Use of English, Gen Mock 3 of 5: 60 questions to the JAMB blueprint, with its own
 * four passages. Original texts, not the prescribed JAMB reading.
 *
 *   Section A (25): comprehension 5, summary 5, cloze 10, reading text 5.
 *   Section B (25): sentence interpretation 5, antonyms 5, synonyms 5, basic grammar 10.
 *   Section C (10): vowels, consonants, rhymes and homophones, word stress, emphatic stress (two each).
 */
export const ENGLISH_MOCK3_PASSAGES: readonly Passage[] = [
  {
    id: 'pass3-clock',
    title: 'Time Under the Palm Tree',
    kind: 'comprehension',
    paragraphs: [
      'In many villages, the day was once measured by events rather than by numbers. People spoke of the time the cockerel crows, the hour when the farm women return from the stream, or the moment the market drums begin to sound. A man arranging a meeting would say that he would come after the second rain, and everyone understood him perfectly well.',
      'The arrival of the wristwatch, and later the mobile phone, changed this habit gradually. Clock time, with its exact hours and minutes, brought advantages to those who travelled for work or sold goods in distant towns. Yet it also brought a new anxiety. A labourer who once worked until the light failed now watched the clock, and a child who had learnt the rhythm of the seasons began to measure the day against a schedule set by others.',
      'Some elders regret the change, but the picture is more mixed than nostalgia suggests. Event time was never precise; it depended on the weather, the health of the farmer and the mood of the village. Those who keep both systems often find them complementary: the watch settles appointments in the city, while the sun and the crops still guide the planting.',
      'What is lost is not the accuracy of the clock but the patience it discourages. When time is counted in hours, people forget that some tasks, like cooking a stew or waiting for rain, cannot be hurried. Wisdom, in this sense, may lie in knowing which kind of time a particular task requires.',
    ],
  },
  {
    id: 'pass3-tongue',
    title: 'Learning in the First Language',
    kind: 'comprehension',
    paragraphs: [
      'For decades, many Nigerian primary schools have taught young children to read in English from their first day. The policy rests on the belief that English is the key to the future, and parents often prefer it because they see it as a passport to better jobs. Yet many pupils struggle to follow their lessons, and some leave primary school unable to read a simple sentence in either language.',
      'Research on early learning suggests that children grasp new ideas more quickly in the language they speak at home. When a child first learns to read in a familiar language, the mechanics of decoding are easier to master, and the child can concentrate on meaning. Once those skills are secure, learning a second language becomes faster rather than slower.',
      'The difficulties of teaching in the mother tongue are real. Many languages lack standard textbooks, and teachers may not have been trained to write in them. In cities where families speak several languages, choosing one for a classroom can cause resentment. Some schools have responded by teaching in the local language for the first three years and introducing English gradually, a compromise that has produced encouraging results in several states.',
      'The question, then, is not whether English should be taught, but when and how. A child who reads well in one language can usually learn to read in another. The schools that succeed are those that treat both languages as tools for understanding, rather than as rivals for the child’s attention.',
    ],
  },
  {
    id: 'pass3-scholarship',
    title: 'Applying for a Scholarship',
    kind: 'cloze',
    paragraphs: [
      'Every year, thousands of secondary school leavers apply for scholarships that promise to (1) ___ the cost of university. The forms are long, and many applicants are unable to (2) ___ the documents required, so they lose the chance before the interview even begins. An applicant who (3) ___ the instructions carefully is far more likely to succeed than one who relies on luck.',
      'The essay is often the decisive part of the application. Selectors look for a clear account of the applicant’s ambitions, and they are wary of vague promises. A good essay does not (4) ___ grand claims; it describes a specific problem, explains what the applicant has done about it and says what (5) ___ next. Teachers who have read many such essays advise students to write several drafts and to ask a trusted reader to (6) ___ the weak points before submission.',
      'Deadlines are unforgiving. A form that arrives a single day late is usually (7) ___, however strong the application. Applicants should therefore prepare their certificates early, have photocopies (8) ___ certified, and keep a list of contact details for their referees. Nothing is more (9) ___ than a referee who cannot be reached when the committee calls. Above all, students should remember that a scholarship is not a gift but a (10) ___, and that the people who award it are looking for those who will repay it with effort.',
    ],
  },
  {
    id: 'pass3-mango',
    title: 'The Last Lesson Under the Mango Tree',
    kind: 'comprehension',
    paragraphs: [
      'The school had no roof, only a mango tree and a row of benches made from old planks. Mrs Eze had taught there for nineteen years, and every morning she arrived before the children to sweep the earth floor and to set out the chalk. On the last day of term she did the same, although the education office had written to say that the new block would open the following week.',
      'The children arrived in their usual rush, shouting and pushing, and then fell silent when they saw the boards already marked with the day’s lesson. She asked them to copy a poem she had written years ago, and as they bent over their slates she watched the shadow of the tree move slowly across the ground. She did not tell them that this was the last lesson under its branches.',
      'When the bell rang, the children ran out to play. Mrs Eze stayed behind to wipe the boards. Her hands trembled a little as she pressed the cloth against the dust, and she told herself it was only the heat. Outside, the new block stood white and square against the sky, with its glass windows and its tidy rows of desks. It was a better school, everyone said. She was not sure that it would be the same.',
      'She gathered the chalk, tucked the register under her arm and walked to the gate. Before she left she looked back once. A single yellow leaf had fallen onto the bench where the youngest pupils sat. She bent to lift it, folded it carefully and placed it in her bag, as though it were something she could take with her.',
    ],
  },
];

const ROWS: Row[] = [
  // ---- Section A: Comprehension (passage: time under the palm tree) ----
  ['eng3-cp-01', 'Comprehension', 'hard', 'The writer suggests that event time was:', ['flexible, depending on weather, health and mood', 'always precise and reliable', 'used only by the elders', 'replaced completely by the wristwatch'], 0, 'The third paragraph says event time depended on the weather, the farmer’s health and the mood of the village. It was never precise in the clock’s sense.', { passage: 'pass3-clock' }],
  ['eng3-cp-02', 'Comprehension', 'hard', 'The phrase “a new anxiety” refers to:', ['fear of losing a wristwatch', 'pressure from measuring the day against a fixed schedule', 'worry about the rain falling', 'concern about the price of mobile phones'], 1, 'The second paragraph says that clock time made labourers watch the clock and made children measure their day against schedules set by others.', { passage: 'pass3-clock' }],
  ['eng3-cp-03', 'Comprehension', 'medium', 'As used in the third paragraph, “complementary” most nearly means:', ['opposed', 'expensive', 'supporting each other', 'identical'], 2, 'The watch and the sun each serve a different purpose and support the other. “Opposed” is the opposite of the sense.', { passage: 'pass3-clock' }],
  ['eng3-cp-04', 'Comprehension', 'hard', 'According to the final paragraph, what is lost with clock time?', ['the accuracy of the clock', 'the ability to count', 'the desire to travel', 'the sense that some tasks cannot be hurried'], 3, 'The paragraph says the loss is not accuracy but the patience that clock time discourages, since some tasks cannot be hurried.', { passage: 'pass3-clock' }],
  ['eng3-cp-05', 'Comprehension', 'hard', 'The writer’s attitude towards the change is best described as:', ['balanced and reflective', 'nostalgic and hostile', 'enthusiastic and celebratory', 'indifferent'], 0, 'The writer acknowledges the gains and losses of clock time and considers both, so the tone is balanced and reflective.', { passage: 'pass3-clock' }],

  // ---- Section A: Summary (passage: learning in the first language) ----
  ['eng3-su-01', 'Summary', 'medium', 'Which option best summarises the first paragraph?', ['Children learn best in English from their first day, so the mother tongue should end in schools.', 'English-only teaching is popular with parents, yet many pupils struggle to follow lessons and read in either language.', 'Schools that teach only in English have produced excellent readers in every state.', 'Parents dislike English because it is hard to learn.'], 1, 'The paragraph says parents prefer English, but many pupils struggle and cannot read in either language. The other options misstate it.', { passage: 'pass3-tongue' }],
  ['eng3-su-02', 'Summary', 'hard', 'Which option best summarises the second paragraph?', ['Children should never learn to read in a language other than their mother tongue.', 'Reading in any language is pointless before secondary school.', 'Children grasp ideas faster in a familiar language, and early reading in that language makes a second language easier to learn.', 'Second languages are learnt faster when the first language is forgotten.'], 2, 'The paragraph argues that learning to read in a familiar language builds skills that make a second language easier to learn.', { passage: 'pass3-tongue' }],
  ['eng3-su-03', 'Summary', 'hard', 'Which option best summarises the third paragraph?', ['Mother-tongue teaching has no difficulties and works everywhere.', 'Teachers refuse to use local languages in class.', 'Cities should abandon all local languages at once.', 'Mother-tongue teaching faces real obstacles, such as missing textbooks and untrained teachers, though some schools combine it with gradual English.'], 3, 'The paragraph lists the obstacles and then a compromise that has worked in several states. The other options contradict it.', { passage: 'pass3-tongue' }],
  ['eng3-su-04', 'Summary', 'hard', 'Which option best summarises the whole passage?', ['The question is not whether English should be taught, but when and how, and schools succeed when both languages serve understanding.', 'English should be dropped from every primary school.', 'Local languages are useless for learning in the modern world.', 'Schools in cities have no need for teachers.'], 0, 'The final paragraph states the central argument: the timing and method of teaching English matter, and both languages should help understanding.', { passage: 'pass3-tongue' }],
  ['eng3-su-05', 'Summary', 'medium', 'Which statement is NOT supported by the passage?', ['Many parents prefer English because they see it as a route to better jobs.', 'Every language in Nigeria now has standard textbooks.', 'Some schools teach in the local language for three years before introducing English.', 'A child who reads well in one language can usually learn to read in another.'], 1, 'The passage says many languages lack standard textbooks. It never claims that every language has them.', { passage: 'pass3-tongue' }],

  // ---- Section A: Cloze (passage: applying for a scholarship) ----
  ['eng3-cz-01', 'Cloze', 'medium', 'Choose the word that best fills gap (1).', ['meeting', 'met', 'meet', 'meets'], 2, 'After “to”, the base form is needed: “to meet the cost”.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-02', 'Cloze', 'hard', 'Choose the word that best fills gap (2).', ['assembly', 'assembled', 'assembling', 'assemble'], 3, 'After “to”, the base verb “assemble” is needed. “Assembly” is a noun.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-03', 'Cloze', 'medium', 'Choose the word that best fills gap (3).', ['follows', 'followed', 'following', 'follow'], 0, 'The subject “an applicant who …” is singular, so the present form “follows” agrees with it.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-04', 'Cloze', 'hard', 'Choose the word that best fills gap (4).', ['made', 'make', 'making', 'makes'], 1, 'The auxiliary “does not” takes the base form, so “make” is correct.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-05', 'Cloze', 'hard', 'Choose the word that best fills gap (5).', ['come', 'came', 'comes', 'coming'], 2, '“What comes next” is the fixed phrase for what follows. The other forms do not fit.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-06', 'Cloze', 'medium', 'Choose the word that best fills gap (6).', ['identified', 'identifying', 'identity', 'identify'], 3, 'After “to”, the base form is needed: “to identify the weak points”.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-07', 'Cloze', 'medium', 'Choose the word that best fills gap (7).', ['rejected', 'rejecting', 'rejection', 'reject'], 0, 'The passive “is usually rejected” needs the past participle.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-08', 'Cloze', 'hard', 'Choose the word that best fills gap (8).', ['official', 'officially', 'officiate', 'officer'], 1, 'An adverb is needed to modify the participle: “officially certified”.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-09', 'Cloze', 'medium', 'Choose the word that best fills gap (9).', ['frustration', 'frustrate', 'frustrating', 'frustrated'], 2, 'The phrase “nothing is more” is followed by an adjective. “Frustrating” describes the referee’s effect.', { passage: 'pass3-scholarship' }],
  ['eng3-cz-10', 'Cloze', 'hard', 'Choose the word that best fills gap (10).', ['committal', 'committee', 'committed', 'commitment'], 3, 'A scholarship is a commitment: a promise to repay it with effort. “Committee” is the body that awards it.', { passage: 'pass3-scholarship' }],

  // ---- Section A: Reading text (passage: the last lesson under the mango tree) ----
  ['eng3-rt-01', 'Reading text', 'hard', 'Why does Mrs Eze arrive early on the last day?', ['she habitually prepares the room before the children come', 'the education office has asked her to prepare the new block', 'she wants to rest under the mango tree', 'the children always arrive late on the last day'], 0, 'The second paragraph shows her sweeping and setting out the chalk every morning, as she has always done.', { passage: 'pass3-mango' }],
  ['eng3-rt-02', 'Reading text', 'hard', 'The phrase “she did not tell them that this was the last lesson under its branches” suggests that she:', ['was unaware the school was closing', 'wanted to keep a sad occasion private', 'had forgotten the date of the last lesson', 'planned to celebrate with a party'], 1, 'She keeps the occasion to herself, which suggests she wants to hide her feelings about it.', { passage: 'pass3-mango' }],
  ['eng3-rt-03', 'Reading text', 'hard', 'What does the writer suggest by describing the new block as “white and square”?', ['it is poorly built and unsafe', 'it is a better place for mango trees', 'it is a more modern but less personal place', 'it is too small for the children'], 2, 'The writer adds that everyone says it is a better school, but Mrs Eze is not sure it will be the same. The contrast is modern but less personal.', { passage: 'pass3-mango' }],
  ['eng3-rt-04', 'Reading text', 'hard', 'What does the yellow leaf most likely represent for Mrs Eze?', ['a warning about the weather', 'a gift from the children', 'a sign that the tree is dying', 'a memory of the school she is leaving behind'], 3, 'She keeps the leaf as something to take with her, which suggests it stands for her memories of the school.', { passage: 'pass3-mango' }],
  ['eng3-rt-05', 'Reading text', 'hard', 'The writer’s main purpose in the passage is to:', ['show a teacher’s reluctance to give up a familiar place', 'explain the building of new schools', 'criticise the education office for its policies', 'describe a typical day at a village school'], 0, 'The whole passage follows a teacher’s quiet reluctance to leave the school she has known for nineteen years.', { passage: 'pass3-mango' }],

  // ---- Section B: Sentence interpretation ----
  ['eng3-si-01', 'Sentence interpretation', 'hard', 'What does the sentence mean? “He has been burning the midnight oil for weeks, preparing for the examination.”', ['wasting oil in the lamp', 'working late into the night', 'sleeping during the day', 'burning papers for fun'], 1, '“To burn the midnight oil” means to work late into the night.'],
  ['eng3-si-02', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The headmaster turned a blind eye to the late arrivals.”', ['he punished the latecomers severely', 'he closed his eyes while speaking', 'he deliberately overlooked the problem', 'he asked the students to arrive early'], 2, '“To turn a blind eye” means to ignore something on purpose.'],
  ['eng3-si-03', 'Sentence interpretation', 'hard', 'What does the sentence mean? “Her proposal was shot down in flames by the committee.”', ['the committee accepted it with praise', 'the proposal was burned in a fire', 'the committee postponed a decision', 'the committee rejected it completely'], 3, '“To shoot down in flames” means to reject something completely and harshly.'],
  ['eng3-si-04', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The two brothers have been at loggerheads since their father’s death.”', ['they have been quarrelling and disagreeing', 'they have been working as loggers', 'they are planning a journey together', 'they have been reconciled'], 0, '“At loggerheads” means in constant disagreement or conflict.'],
  ['eng3-si-05', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The politician’s speech was full of hot air and contained no real plan.”', ['the speech was delivered in a hot room', 'the speech was full of empty talk', 'the politician was angry while speaking', 'the speech contained a detailed plan'], 1, '“Hot air” is empty talk with no substance behind it.'],

  // ---- Section B: Antonyms ----
  ['eng3-an-01', 'Antonyms', 'hard', 'The new law is ambiguous about who must pay the tax. Choose the word most nearly OPPOSITE in meaning to “ambiguous”.', ['vague', 'hidden', 'clear', 'contested'], 2, 'Ambiguous means open to more than one reading. Its opposite is clear. Vague and contested are close in meaning to ambiguous.'],
  ['eng3-an-02', 'Antonyms', 'hard', 'The villagers were hospitable to the visiting researchers. Choose the word most nearly OPPOSITE in meaning to “hospitable”.', ['generous', 'curious', 'suspicious', 'inhospitable'], 3, 'Hospitable means welcoming to guests. Its opposite is inhospitable. Generous is close to hospitable.'],
  ['eng3-an-03', 'Antonyms', 'hard', 'His explanation was concise, so the committee quickly understood it. Choose the word most nearly OPPOSITE in meaning to “concise”.', ['wordy', 'brief', 'clever', 'precise'], 0, 'Concise means brief and to the point. Its opposite is wordy. Brief is close to concise, so it is the trap.'],
  ['eng3-an-04', 'Antonyms', 'hard', 'The soldiers displayed remarkable courage in the battle. Choose the word most nearly OPPOSITE in meaning to “courage”.', ['bravery', 'cowardice', 'strength', 'discipline'], 1, 'Courage means bravery. Its opposite is cowardice. Bravery is the same in meaning, so it is the trap.'],
  ['eng3-an-05', 'Antonyms', 'hard', 'The crowd grew increasingly restless during the delay. Choose the word most nearly OPPOSITE in meaning to “restless”.', ['lively', 'anxious', 'calm', 'noisy'], 2, 'Restless means unable to keep still or settle. Its opposite is calm. Anxious and noisy are close to restless.'],

  // ---- Section B: Synonyms ----
  ['eng3-sy-01', 'Synonyms', 'hard', 'The minister’s remarks were intended to appease the protesters. Choose the word nearly the same in meaning to “appease”.', ['provoke', 'ignore', 'inform', 'pacify'], 3, 'To appease is to calm or soothe. Pacify has the same meaning. Provoke is its opposite.'],
  ['eng3-sy-02', 'Synonyms', 'hard', 'The novel is replete with vivid descriptions of village life. Choose the word nearly the same in meaning to “replete”.', ['full of', 'empty of', 'lacking', 'fond of'], 0, 'Replete means filled or full of something. “Full of” has the same sense.'],
  ['eng3-sy-03', 'Synonyms', 'hard', 'The chairman was reluctant to commit the company to the project. Choose the word nearly the same in meaning to “reluctant”.', ['eager', 'unwilling', 'certain', 'able'], 1, 'Reluctant means unwilling or hesitant. Unwilling has the same meaning. Eager is its opposite.'],
  ['eng3-sy-04', 'Synonyms', 'hard', 'Her explanation was lucid and easy to follow. Choose the word nearly the same in meaning to “lucid”.', ['confused', 'lengthy', 'clear', 'hidden'], 2, 'Lucid means clear and easy to understand. Clear has the same sense. Confused is its opposite.'],
  ['eng3-sy-05', 'Synonyms', 'hard', 'The farmers were disheartened by the poor harvest. Choose the word nearly the same in meaning to “disheartened”.', ['encouraged', 'amused', 'determined', 'discouraged'], 3, 'To be disheartened is to lose hope or courage. Discouraged has the same sense.'],

  // ---- Section B: Basic grammar ----
  ['eng3-bg-01', 'Basic grammar', 'hard', 'Neither the teacher nor the students ___ aware of the change.', ['were', 'was', 'is', 'be'], 0, 'With “neither … nor”, the verb agrees with the nearer subject, here the plural “students”, so “were” is correct.'],
  ['eng3-bg-02', 'Basic grammar', 'hard', 'The report, together with the attachments, ___ on the director’s desk.', ['are', 'is', 'were', 'have'], 1, 'The phrase “together with the attachments” does not change the number of the subject, which is the singular “report”.'],
  ['eng3-bg-03', 'Basic grammar', 'hard', 'If the rain had not fallen, the harvest ___ much better.', ['would be', 'will be', 'would have been', 'had been'], 2, 'The third conditional describes an unreal past, so “would have been” is correct.'],
  ['eng3-bg-04', 'Basic grammar', 'hard', 'He asked me where ___ the previous evening.', ['had I been', 'was I', 'I was', 'I had been'], 3, 'In reported questions the word order is statement order: “where I had been”.'],
  ['eng3-bg-05', 'Basic grammar', 'hard', 'The meeting has been ___ until next Thursday.', ['postponed', 'postponing', 'postpone', 'postpones'], 0, 'The passive “has been” takes the past participle: “postponed”.'],
  ['eng3-bg-06', 'Basic grammar', 'hard', 'She has lived in Enugu ___ 2015.', ['for', 'since', 'from', 'during'], 1, '“Since” is used with a point in time, here 2015. “For” is used with a period of time.'],
  ['eng3-bg-07', 'Basic grammar', 'hard', 'Not until the examiner called his name ___ he realise his mistake.', ['does', 'was', 'did', 'had'], 2, 'After “not until” at the start of a sentence, the auxiliary comes before the subject: “did he realise”.'],
  ['eng3-bg-08', 'Basic grammar', 'hard', 'The efficiency of the new machine is ___ than that of the old one.', ['more greater', 'greatest', 'most great', 'greater'], 3, 'The comparative of “great” is “greater”. “More greater” is a double comparative and is not standard.'],
  ['eng3-bg-09', 'Basic grammar', 'hard', 'Each of the boys had ___ own bicycle.', ['his', 'their', 'its', 'her'], 0, 'With “each of the boys”, the formal singular possessive is “his”.'],
  ['eng3-bg-10', 'Basic grammar', 'hard', 'The thief was caught ___ he tried to leave the building.', ['which', 'when', 'whom', 'where'], 1, '“When” introduces the time of the event. The other words do not fit a time clause.'],

  // ---- Section C: Oral forms ----
  ['eng3-v-01', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['bread', 'head', 'great', 'said'], 2, 'Bread, head and said share the vowel /e/. Great has the diphthong /eɪ/.'],
  ['eng3-v-02', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['bit', 'tip', 'sit', 'feet'], 3, 'Bit, tip and sit share the short vowel /ɪ/. Feet has the long vowel /iː/.'],
  ['eng3-c-01', 'Consonants', 'medium', 'Which word begins with a consonant sound different from the other three?', ['chop', 'shop', 'ship', 'sheep'], 0, 'Shop, ship and sheep begin with /ʃ/. Chop begins with /tʃ/.'],
  ['eng3-c-02', 'Consonants', 'medium', 'Which word ends with a consonant sound different from the other three?', ['bag', 'back', 'flag', 'hug'], 1, 'Bag, flag and hug end with the voiced /g/. Back ends with the voiceless /k/.'],
  ['eng3-rh-01', 'Rhymes and homophones', 'medium', 'Which word rhymes with “pain”?', ['pen', 'pin', 'rain', 'pine'], 2, 'Rain ends with the same vowel and consonant sounds as pain, /eɪn/. Pine ends in /aɪn/.'],
  ['eng3-rh-02', 'Rhymes and homophones', 'medium', 'Which pair of words are homophones?', ['tall / tail', 'cent / cell', 'hole / hall', 'flower / flour'], 3, 'Flower and flour are both pronounced /flaʊə/ but have different meanings. The other pairs differ in sound.'],
  ['eng3-ws-01', 'Word stress', 'hard', 'The word “present” is stressed on its second syllable when it is used as:', ['a verb', 'a noun', 'an adjective', 'a pronoun'], 0, 'As a verb (to present), the stress falls on the second syllable: pre-SENT. As a noun it falls on the first: PRE-sent.'],
  ['eng3-ws-02', 'Word stress', 'medium', 'Which word is stressed on its first syllable?', ['desPAIR', 'PHOtograph', 'reCEIVE', 'comPLETE'], 1, '“PHOtograph” takes the stress on its first syllable. The other three stress the second.'],
  ['eng3-es-01', 'Emphatic stress', 'hard', '“YOU should apologise,” he said. With stress on “you”, the speaker means:', ['everyone should apologise', 'the listener has already apologised', 'the listener, and not someone else, should apologise', 'the speaker is unsure about apologies'], 2, 'Stress on “you” contrasts the listener with other people who might be expected to apologise.'],
  ['eng3-es-02', 'Emphatic stress', 'hard', 'The sentence “I did not take the MONEY” with stress on “money” means:', ['he took the money but denies it', 'he did not take anything at all', 'he gave the money back', 'he took something else, but not the money'], 3, 'Stress on “money” implies that the speaker took something else, while denying only the money.'],
];

export const ENGLISH_MOCK3_QUESTIONS = build('english', ROWS, 3);
