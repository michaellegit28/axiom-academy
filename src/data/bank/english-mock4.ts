import type { Passage } from '../../types';
import { build, type Row } from './author';

/**
 * Use of English, Gen Mock 4 of 5: 60 questions to the JAMB blueprint, with its own
 * four passages. Original texts, not the prescribed JAMB reading.
 *
 *   Section A (25): comprehension 5, summary 5, cloze 10, reading text 5.
 *   Section B (25): sentence interpretation 5, antonyms 5, synonyms 5, basic grammar 10.
 *   Section C (10): vowels, consonants, rhymes and homophones, word stress, emphatic stress (two each).
 */
export const ENGLISH_MOCK4_PASSAGES: readonly Passage[] = [
  {
    id: 'pass4-okada',
    title: 'Two Wheels and a Promise',
    kind: 'comprehension',
    paragraphs: [
      'Motorcycle taxis, known in many Nigerian cities as okada, have become a fixture of daily life. They carry traders to market, students to lectures and office workers to the bus stop when the roads are flooded. For many young men with little schooling, a motorcycle and a helmet represent the quickest route to an income that is not dependent on a boss.',
      'The trade is not without danger. Riders often work fourteen hours a day, weaving through traffic with passengers who may not be wearing helmets. Accidents are common, and the cost of treating a broken leg can take months of earnings to repay. Many riders do not own their machines; they hire them by the day from owners who expect a fixed sum whatever the weather or the state of the road.',
      'Some state governments have tried to regulate the trade by registering riders, issuing numbered vests and restricting motorcycles from certain highways. The rules are often welcomed in principle, but enforcement is uneven. Riders who lose their registration may still work in quieter streets, where the police are less likely to check their papers, and passengers pay the price in higher fares and lower safety.',
      'A more lasting solution would combine three measures: training that teaches riders to handle traffic safely, insurance that covers both rider and passenger, and a system of hire-purchase that allows young riders to own their machines. Such a scheme would turn a precarious trade into a respectable profession, and it would give the riders a stake in the safety of the roads they use.',
    ],
  },
  {
    id: 'pass4-language',
    title: 'Why Proverbs Survive',
    kind: 'comprehension',
    paragraphs: [
      'Proverbs are among the oldest forms of knowledge in African societies. They are short, memorable and often rhythmic, which made them easy to pass from elders to children long before anyone wrote anything down. A well-chosen proverb could settle an argument, soften a rebuke or teach a lesson about patience without the speaker having to state it plainly.',
      'Critics sometimes dismiss proverbs as outdated, arguing that they belong to a village world that has given way to schools and offices. Yet proverbs continue to appear in court speeches, church sermons and political campaigns. Their survival suggests that they still do useful work: they allow people to express a moral view in a way that sounds neither harsh nor personal.',
      'The meaning of a proverb, however, is not fixed. The same saying can be used to praise a person or to criticise them, depending on the speaker and the situation. Listeners must therefore judge the context as well as the words. A person who quotes a proverb carelessly may be misunderstood, while a skilled speaker can use one to say a great deal in a few words.',
      'For this reason, many educators argue that proverbs should be taught in classrooms, not as museum pieces but as tools for reasoning. Students who learn to examine a proverb, to ask who uses it and why, are learning the same skill that good readers bring to any text: attention to meaning beneath the surface.',
    ],
  },
  {
    id: 'pass4-cocoa',
    title: 'The Cocoa Season',
    kind: 'cloze',
    paragraphs: [
      'The cocoa season begins when the first pods turn yellow and the farmers (1) ___ their knives to the trees. Harvesting is hard work, and the pods must be split open with care so that the beans inside are not (2) ___. Those who (3) ___ the job well are paid better by the buying agents, who check every sack before it leaves the village.',
      'Fermentation is the stage that most affects the final price. The beans are piled under banana leaves for several days, and the heat (4) ___ the sweet pulp, giving the beans their flavour. A farmer who (5) ___ the process too early will find that the beans taste bitter. Experienced growers keep a record of each heap, so that they (6) ___ which methods produced the best results.',
      'Drying is equally important. The beans must be spread on raised mats and turned regularly, so that they (7) ___ evenly. Damp beans attract mould, and a single wet sack can (8) ___ an entire consignment. Farmers who cannot afford a proper drying floor often find that their profits (9) ___ sharply. Many cooperatives now lend their members tarpaulins and drying racks, a practice that has (10) ___ the quality of the crop in several districts.',
    ],
  },
  {
    id: 'pass4-city-night',
    title: 'The City After Dark',
    kind: 'comprehension',
    paragraphs: [
      'When the sun sets over the port city, a second town comes awake. The night market opens beside the wharf, where women fry plantain and fish under kerosene lamps, and young men haggle over the price of imported phones. Music spills from a dozen shops at once, and the air smells of smoke and roasting groundnuts.',
      'Night workers keep the city running. Bakers rise at midnight, drivers move goods between warehouses before the traffic thickens, and cleaners sweep the offices that will be busy by morning. For many of them the night is not a choice but a necessity, and the rhythm of their lives has little in common with the daytime world of salaried employees.',
      'The night brings its own problems. Streetlights fail in some districts, and residents complain of robbery on quiet roads. Women who work late often prefer to travel in groups, and parents worry about children who wander home alone. Local associations have organised night patrols, but their members are volunteers, and many of them must work the next day.',
      'Still, the city after dark has a character that the daylight hides. Strangers share tables at the roadside, neighbours sit outside to escape the heat, and the sound of conversation carries far into the early hours. Whatever its dangers, the night reveals a generosity that the busy day often conceals.',
    ],
  },
];

const ROWS: Row[] = [
  // ---- Section A: Comprehension (passage: two wheels and a promise) ----
  ['eng4-cp-01', 'Comprehension', 'hard', 'According to the first paragraph, the attraction of motorcycle taxis for young men is that they:', ['offer an income without depending on an employer', 'require a university degree', 'are cheaper to buy than bicycles', 'are allowed on every highway'], 0, 'The first paragraph says the trade gives young men with little schooling an income not dependent on a boss.', { passage: 'pass4-okada' }],
  ['eng4-cp-02', 'Comprehension', 'hard', 'The writer mentions the cost of treating a broken leg to show that:', ['riders are rarely injured', 'the accidents can impose heavy long-term costs on riders', 'hospitals in the city are very expensive to build', 'helmets are too costly to buy'], 1, 'The second paragraph says treatment can take months of earnings to repay, which shows the long-term financial cost of accidents.', { passage: 'pass4-okada' }],
  ['eng4-cp-03', 'Comprehension', 'medium', 'As used in the third paragraph, “uneven” most nearly means:', ['smooth', 'excessive', 'inconsistent', 'expensive'], 2, 'Enforcement that is uneven varies from place to place and from time to time. “Inconsistent” has the same sense.', { passage: 'pass4-okada' }],
  ['eng4-cp-04', 'Comprehension', 'hard', 'Which of the following is a result of weak enforcement, according to the passage?', ['riders work fewer hours', 'the government builds more highways', 'helmets become compulsory for all passengers', 'passengers pay higher fares and face lower safety'], 3, 'The third paragraph says passengers pay the price in higher fares and lower safety when enforcement is weak.', { passage: 'pass4-okada' }],
  ['eng4-cp-05', 'Comprehension', 'hard', 'The writer’s final paragraph suggests that the best solution is one that:', ['combines training, insurance and ownership schemes', 'bans motorcycles from all cities', 'depends entirely on police checks', 'returns the trade to the owners of the machines'], 0, 'The last paragraph proposes training, insurance and hire-purchase together. It does not favour a ban or police checks alone.', { passage: 'pass4-okada' }],

  // ---- Section A: Summary (passage: why proverbs survive) ----
  ['eng4-su-01', 'Summary', 'medium', 'Which option best summarises the first paragraph?', ['Proverbs are recent inventions created by schools.', 'Proverbs were memorable forms of knowledge passed on orally, and they could teach a lesson gently.', 'Proverbs can only be learnt from written books.', 'Proverbs are used only to start arguments.'], 1, 'The paragraph describes proverbs as memorable forms of knowledge passed on orally that taught lessons without plain statements.', { passage: 'pass4-language' }],
  ['eng4-su-02', 'Summary', 'hard', 'Which option best summarises the second paragraph?', ['Proverbs are dismissed by all speakers today.', 'Proverbs have become useless in modern courts.', 'Critics think proverbs are outdated, yet they remain in use because they express views in a measured way.', 'Proverbs survive only in churches.'], 2, 'The paragraph says critics find proverbs outdated, but they still appear in speeches and campaigns because they express moral views without harshness.', { passage: 'pass4-language' }],
  ['eng4-su-03', 'Summary', 'hard', 'Which option best summarises the third paragraph?', ['A proverb always has one fixed meaning.', 'Proverbs should be avoided in conversation.', 'Speakers never misunderstand proverbs.', 'A proverb can praise or criticise, so listeners must judge the context as well as the words.'], 3, 'The paragraph says the same proverb may praise or criticise, so context matters. The other options contradict it.', { passage: 'pass4-language' }],
  ['eng4-su-04', 'Summary', 'hard', 'Which option best summarises the whole passage?', ['Proverbs remain valuable, and teaching students to examine them builds the skill of reading for meaning.', 'Proverbs belong only in museums and should be removed from schools.', 'Proverbs are a poor way to communicate moral ideas.', 'Students should memorise proverbs without discussing them.'], 0, 'The passage argues that proverbs still do useful work and that examining them teaches reading for meaning.', { passage: 'pass4-language' }],
  ['eng4-su-05', 'Summary', 'medium', 'Which statement is NOT supported by the passage?', ['Proverbs were often passed from elders to children.', 'Proverbs are always used to praise people.', 'Proverbs still appear in court speeches and sermons.', 'Many educators want proverbs taught as tools for reasoning.'], 1, 'The passage says the same saying can praise or criticise, so it is not always praise.', { passage: 'pass4-language' }],

  // ---- Section A: Cloze (passage: the cocoa season) ----
  ['eng4-cz-01', 'Cloze', 'medium', 'Choose the word that best fills gap (1).', ['rise', 'arise', 'raise', 'rose'], 2, '“Raise” is a transitive verb that takes “their knives” as its object: the farmers raise their knives.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-02', 'Cloze', 'hard', 'Choose the word that best fills gap (2).', ['damage', 'damaging', 'damages', 'damaged'], 3, 'The passive “are not damaged” takes the past participle, which is “damaged”.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-03', 'Cloze', 'medium', 'Choose the word that best fills gap (3).', ['do', 'does', 'doing', 'done'], 0, 'The relative clause “those who … the job well” has a plural antecedent, so the base form “do” is used.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-04', 'Cloze', 'hard', 'Choose the word that best fills gap (4).', ['softened', 'softens', 'softening', 'soften'], 1, 'The heat softens the pulp. The subject “the heat” is singular, so the present form “softens” agrees.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-05', 'Cloze', 'hard', 'Choose the word that best fills gap (5).', ['abandoned', 'abandoning', 'abandons', 'abandon'], 2, 'The relative pronoun “who” refers to the singular “farmer”, so the verb takes -s: “abandons”.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-06', 'Cloze', 'hard', 'Choose the word that best fills gap (6).', ['discovers', 'discovered', 'discovering', 'discover'], 3, 'The purpose clause after “so that” needs the base form of the verb: “so that they discover”.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-07', 'Cloze', 'medium', 'Choose the word that best fills gap (7).', ['dry', 'dries', 'dried', 'drying'], 0, 'After “so that they”, the base form “dry” is needed.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-08', 'Cloze', 'hard', 'Choose the word that best fills gap (8).', ['contaminated', 'contaminate', 'contaminates', 'contaminating'], 1, 'The infinitive after “can” takes the base form: “can contaminate”.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-09', 'Cloze', 'medium', 'Choose the word that best fills gap (9).', ['plummets', 'plummeted', 'plummet', 'plummeting'], 2, 'This is a general statement in the present tense. The plural subject “profits” takes the base form “plummet”.', { passage: 'pass4-cocoa' }],
  ['eng4-cz-10', 'Cloze', 'hard', 'Choose the word that best fills gap (10).', ['improve', 'improving', 'improvement', 'improved'], 3, 'The present perfect “has improved” needs the past participle, which is “improved”.', { passage: 'pass4-cocoa' }],

  // ---- Section A: Reading text (passage: the city after dark) ----
  ['eng4-rt-01', 'Reading text', 'hard', 'The writer describes the night market mainly to show:', ['the variety and liveliness of the night world', 'that the city has few shops', 'that traders prefer kerosene lamps to electricity', 'that phones are cheaper at night'], 0, 'The first paragraph is full of sensory detail about food, music, bargaining and light, which conveys the liveliness of the night world.', { passage: 'pass4-city-night' }],
  ['eng4-rt-02', 'Reading text', 'hard', 'The phrase “for many of them the night is not a choice but a necessity” suggests that night workers:', ['enjoy the freedom of the night', 'have been forced to work at night by economic need', 'are paid more than daytime workers', 'dislike their employers'], 1, 'Calling the night a necessity implies that economic pressure, not preference, drives them to work at night.', { passage: 'pass4-city-night' }],
  ['eng4-rt-03', 'Reading text', 'hard', 'According to the third paragraph, why is the night patrol limited in its effectiveness?', ['the patrols are too large', 'the police refuse to cooperate', 'the members are volunteers who must also work the next day', 'the streets are too dark to patrol'], 2, 'The third paragraph says the members are volunteers, and many must work the next day.', { passage: 'pass4-city-night' }],
  ['eng4-rt-04', 'Reading text', 'hard', 'In the final paragraph, the writer suggests that the night reveals:', ['only the dangers of the city', 'the way that shops are closed', 'a need for more streetlights', 'a generosity that the busy day often hides'], 3, 'The final paragraph says the night shows a generosity that the day often conceals.', { passage: 'pass4-city-night' }],
  ['eng4-rt-05', 'Reading text', 'hard', 'The writer’s overall attitude towards the city after dark is best described as:', ['warm, though aware of its risks', 'fearful and hostile', 'indifferent and detached', 'nostalgic and sad'], 0, 'The writer acknowledges dangers such as robbery but also celebrates the warmth and generosity of night life, so the tone is warm but aware.', { passage: 'pass4-city-night' }],

  // ---- Section B: Sentence interpretation ----
  ['eng4-si-01', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The committee was asked to thrash out the details before the deadline.”', ['to ignore the details entirely', 'to discuss the details thoroughly until they are settled', 'to reject the details immediately', 'to print the details in a newspaper'], 1, '“To thrash out” means to discuss something thoroughly until a solution is reached.'],
  ['eng4-si-02', 'Sentence interpretation', 'hard', 'What does the sentence mean? “She was over the moon when she won the scholarship.”', ['she was on a journey to the moon', 'she was angry about the result', 'she was very happy', 'she was confused by the award'], 2, '“Over the moon” means extremely happy or delighted.'],
  ['eng4-si-03', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The rumours were nothing but a red herring meant to distract the investigators.”', ['a fish dish served at dinner', 'an important piece of evidence', 'a report written in red ink', 'a misleading clue that diverts attention'], 3, 'A “red herring” is something that misleads or distracts attention from the real issue.'],
  ['eng4-si-04', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The new chief has a reputation for being a stickler for the rules.”', ['he is someone who insists on strict observance of the rules', 'he sticks stamps on letters', 'he often breaks the rules', 'he is careless about small details'], 0, 'A “stickler” is someone who insists strictly on rules or standards.'],
  ['eng4-si-05', 'Sentence interpretation', 'hard', 'What does the sentence mean? “The company decided to bite the bullet and accept the loss.”', ['to eat food quickly', 'to face an unpleasant situation with courage', 'to fire a gun at the loss', 'to avoid any responsibility'], 1, '“To bite the bullet” means to accept an unpleasant situation with courage.'],

  // ---- Section B: Antonyms ----
  ['eng4-an-01', 'Antonyms', 'hard', 'The new policy is controversial among the staff. Choose the word most nearly OPPOSITE in meaning to “controversial”.', ['disputed', 'debated', 'uncontroversial', 'contentious'], 2, 'Controversial means causing disagreement. Its opposite is uncontroversial. The other three are close in meaning to controversial.'],
  ['eng4-an-02', 'Antonyms', 'hard', 'The prisoner’s release brought great relief to his family. Choose the word most nearly OPPOSITE in meaning to “relief”.', ['comfort', 'gratitude', 'delight', 'distress'], 3, 'Relief is the feeling of ease after worry. Its opposite is distress. Comfort and delight are close to relief in feeling.'],
  ['eng4-an-03', 'Antonyms', 'hard', 'The student’s essay was original and imaginative. Choose the word most nearly OPPOSITE in meaning to “imaginative”.', ['unimaginative', 'creative', 'inventive', 'clever'], 0, 'Imaginative means full of new ideas. Its opposite is unimaginative. Creative and inventive are close in meaning.'],
  ['eng4-an-04', 'Antonyms', 'hard', 'The government’s intervention was prompt and decisive. Choose the word most nearly OPPOSITE in meaning to “prompt”.', ['quick', 'delayed', 'timely', 'willing'], 1, 'Prompt means done without delay. Its opposite is delayed. Quick and timely are close in meaning to prompt.'],
  ['eng4-an-05', 'Antonyms', 'hard', 'The old bridge was fragile and unsafe for heavy vehicles. Choose the word most nearly OPPOSITE in meaning to “fragile”.', ['weak', 'delicate', 'sturdy', 'brittle'], 2, 'Fragile means easily broken. Its opposite is sturdy, meaning strong. Weak, delicate and brittle are close to fragile.'],

  // ---- Section B: Synonyms ----
  ['eng4-sy-01', 'Synonyms', 'hard', 'The company’s profits were meagre during the recession. Choose the word nearly the same in meaning to “meagre”.', ['abundant', 'generous', 'regular', 'scanty'], 3, 'Meagre means small in amount or insufficient. Scanty has the same sense. Abundant is its opposite.'],
  ['eng4-sy-02', 'Synonyms', 'hard', 'The witness’s story was implausible to the jury. Choose the word nearly the same in meaning to “implausible”.', ['unlikely', 'believable', 'honest', 'detailed'], 0, 'Implausible means not likely to be true or believable. Unlikely has the same sense.'],
  ['eng4-sy-03', 'Synonyms', 'hard', 'The lecturer was renowned for his patience with weak students. Choose the word nearly the same in meaning to “renowned”.', ['obscure', 'famous', 'hated', 'retired'], 1, 'Renowned means famous or well known. Famous has the same sense. Obscure is its opposite.'],
  ['eng4-sy-04', 'Synonyms', 'hard', 'The landlord was reluctant to hand over the keys. Choose the word nearly the same in meaning to “reluctant”.', ['eager', 'prompt', 'hesitant', 'happy'], 2, 'Reluctant means unwilling or hesitant. Hesitant has the same sense. Eager is its opposite.'],
  ['eng4-sy-05', 'Synonyms', 'hard', 'The new road will alleviate traffic congestion in the city centre. Choose the word nearly the same in meaning to “alleviate”.', ['worsen', 'ignore', 'increase', 'relieve'], 3, 'To alleviate is to lessen or relieve. Relieve has the same meaning. Worsen and increase are its opposites.'],

  // ---- Section B: Basic grammar ----
  ['eng4-bg-01', 'Basic grammar', 'hard', 'The students, along with their teacher, ___ going on the excursion next week.', ['are', 'is', 'was', 'be'], 0, 'The phrase “along with their teacher” does not change the number of the subject. The subject is the plural “the students”, so the verb is “are”.'],
  ['eng4-bg-02', 'Basic grammar', 'hard', 'The more carefully you plan, the ___ the risk of failure.', ['least', 'less', 'lesser', 'fewer'], 1, 'The pattern “the more … the less” expresses a proportional relationship. The comparative “less” is needed.'],
  ['eng4-bg-03', 'Basic grammar', 'hard', 'Hardly ___ the lecture begun when the power went off.', ['has', 'have', 'had', 'was'], 2, '“Hardly … when” takes the past perfect in the first clause: “had the lecture begun”.'],
  ['eng4-bg-04', 'Basic grammar', 'hard', 'The committee has recommended that the new office ___ in the city centre.', ['will be', 'would be', 'is being', 'be'], 3, 'After “recommended that”, the subjunctive base form “be” is used.'],
  ['eng4-bg-05', 'Basic grammar', 'hard', 'I would rather you ___ the matter privately.', ['discussed', 'discuss', 'will discuss', 'discussing'], 0, 'After “would rather” with a different subject, the past simple is used: “discussed”.'],
  ['eng4-bg-06', 'Basic grammar', 'hard', 'Despite ___ tired, she continued the journey.', ['to be', 'being', 'be', 'been'], 1, 'After a preposition like “despite”, the gerund is used: “being”.'],
  ['eng4-bg-07', 'Basic grammar', 'hard', 'The house, ___ roof was damaged in the storm, is being repaired.', ['which', 'whom', 'whose', 'that'], 2, 'The relative pronoun showing possession of the roof is “whose”.'],
  ['eng4-bg-08', 'Basic grammar', 'hard', 'The children are ___ to bed at nine every evening.', ['send', 'sending', 'sends', 'sent'], 3, 'The passive “are sent to bed” takes the past participle: “sent”.'],
  ['eng4-bg-09', 'Basic grammar', 'hard', 'Neither of the two candidates ___ the required qualification.', ['has', 'have', 'are', 'were'], 0, '“Neither of” takes a singular verb in standard usage, so “has” is correct.'],
  ['eng4-bg-10', 'Basic grammar', 'hard', 'He speaks as if he ___ the entire company.', ['owns', 'owned', 'will own', 'owning'], 1, 'After “as if”, the past simple expresses an unreal situation: “owned”.'],

  // ---- Section C: Oral forms ----
  ['eng4-v-01', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['cat', 'bat', 'cut', 'hat'], 2, 'Cat, bat and hat share the vowel /æ/. Cut has the vowel /ʌ/.'],
  ['eng4-v-02', 'Vowels', 'medium', 'Which word has a vowel sound different from the other three?', ['pool', 'food', 'tool', 'foot'], 3, 'Pool, food and tool share the long vowel /uː/. Foot has the short vowel /ʊ/.'],
  ['eng4-c-01', 'Consonants', 'medium', 'Which word begins with a consonant sound different from the other three?', ['this', 'thin', 'think', 'thick'], 0, 'Thin, think and thick begin with the voiceless /θ/. This begins with the voiced /ð/.'],
  ['eng4-c-02', 'Consonants', 'medium', 'Which word ends with a consonant sound different from the other three?', ['cage', 'cash', 'page', 'badge'], 1, 'Cage, page and badge end with the voiced /dʒ/. Cash ends with /ʃ/.'],
  ['eng4-rh-01', 'Rhymes and homophones', 'medium', 'Which word rhymes with “fight”?', ['fit', 'fig', 'fright', 'feet'], 2, 'Fright ends with the same /aɪt/ sound as fight. The other words do not rhyme with it.'],
  ['eng4-rh-02', 'Rhymes and homophones', 'medium', 'Which pair of words are homophones?', ['mouse / moose', 'bear / beard', 'sea / sigh', 'hour / our'], 3, 'Hour and our are both pronounced /aʊə/ but have different meanings. The other pairs differ in sound, though bear and beard are close.'],
  ['eng4-ws-01', 'Word stress', 'hard', 'The word “record” is stressed on its second syllable when it is used as:', ['a verb', 'a noun', 'an adjective', 'a pronoun'], 0, 'As a verb (to record), the stress falls on the second syllable: re-CORD. As a noun it falls on the first: REC-ord.'],
  ['eng4-ws-02', 'Word stress', 'medium', 'Which word is stressed on its second syllable?', ['EConomy', 'eCONomic', 'PREvent', 'MOMent'], 1, '“eCONomic” is stressed on the second syllable. The other words stress the first.'],
  ['eng4-es-01', 'Emphatic stress', 'hard', '“I told you the MEETING was cancelled.” With stress on “meeting”, the speaker is:', ['stating that the meeting did not happen at all', 'asking whether the meeting was cancelled', 'contrasting the meeting with some other event', 'confirming that the meeting will be held'], 2, 'Stress on “meeting” contrasts it with another event, showing which thing was cancelled.'],
  ['eng4-es-02', 'Emphatic stress', 'hard', '“He DID finish the report.” With stress on “did”, the speaker is:', ['stating that he finished a different report', 'denying that he finished the report', 'asking when the report was finished', 'emphasising that the report was completed'], 3, 'Stress on the auxiliary “did” emphasises that the action actually took place.'],
];

export const ENGLISH_MOCK4_QUESTIONS = build('english', ROWS, 4);
