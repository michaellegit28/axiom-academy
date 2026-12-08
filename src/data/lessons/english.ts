import type { LessonDraft } from './types';

/** English Language lessons, in the order a course would teach them. */
export const ENGLISH_LESSONS: LessonDraft[] = [
  {
    topic: "Comprehension",
    summary: "Reading a passage closely to answer questions on its meaning, tone and details.",
    concepts: [
      "A comprehension question tests whether you understood what the passage says, not what you already know about the subject. Read the question first, then find the sentence or paragraph where the answer is stated or clearly implied.",
      "The correct answer is supported by the passage. An option that is true in the real world but is not in the text is wrong, however sensible it sounds. Eliminate options that go beyond the text before choosing between the rest.",
    ],
    facts: [
      "Use the key words of the question to scan the passage; you do not need to reread everything.",
      "An inference is a conclusion the passage supports without stating it directly.",
      "Tone words such as ironic, cautious or enthusiastic describe the writer's attitude, not the topic.",
    ],
    pitfalls: [
      "Choosing an option that is generally true but not stated or implied in this passage.",
      "Spending too long on one question. Mark it, move on and return.",
    ],
  },
  {
    topic: "Summary",
    summary: "Condensing a passage into a shorter statement that keeps its main points.",
    concepts: [
      "A summary keeps the main ideas and drops examples, repetition and detail. Identify the main point of each paragraph first, then combine those points into one short statement in your own words.",
      "A good summary is shorter than the original, adds no opinion of its own, and reads as a whole. Check it by asking whether someone who has never seen the passage would understand its central message.",
    ],
    facts: [
      "The main idea is the claim the whole passage supports.",
      "Supporting detail includes examples, figures and reasons, which a summary can leave out.",
      "Use the passage's key terms, but do not copy long phrases.",
    ],
    pitfalls: [
      "Including a minor example instead of the central idea.",
      "Adding a conclusion the writer did not reach.",
    ],
  },
  {
    topic: "Cloze",
    summary: "Filling gaps in a passage with the word that fits its grammar and meaning.",
    concepts: [
      "In a cloze passage a word has been removed from each gap. The right word must fit the grammar of the sentence and make sense in the paragraph, so read the sentence before and after the gap as well as the sentence itself.",
      "Decide what kind of word is needed first: a verb, a preposition or a linking word. Then choose among the options that fit. Linking words such as however, therefore and although show how one idea relates to the next.",
    ],
    facts: [
      "Many words follow fixed patterns: depend on, interested in, responsible for.",
      "However signals contrast, therefore signals result and moreover signals addition.",
      "Read the completed sentence in your head to check that it sounds natural.",
    ],
    pitfalls: [
      "Choosing a word that fits the grammar but changes the meaning of the passage.",
      "Ignoring the sentence that follows the gap.",
    ],
  },
  {
    topic: "Reading text",
    summary: "Reading a passage for its purpose, structure and the meaning of words in context.",
    concepts: [
      "A reading text tests how quickly and accurately you can take in information and follow how a writer builds an argument. Skim first to get the topic and the structure, then read closely wherever the questions point.",
      "Vocabulary questions in a passage ask for the meaning a word has in that passage, which is not always its most common meaning. Use the surrounding sentences to decide which sense the writer intends.",
    ],
    facts: [
      "Skimming means reading the first and last sentence of each paragraph to get the outline.",
      "Scanning means looking for names, dates, numbers and key terms named in the question.",
      "A word's meaning in context can differ from its most familiar meaning.",
    ],
    pitfalls: [
      "Answering from memory instead of from the text.",
      "Choosing the most familiar meaning of a word rather than the one used in the passage.",
    ],
  },
  {
    topic: "Sentence interpretation",
    summary: "Working out what a sentence means, including its implied meaning and its tone.",
    concepts: [
      "Some questions ask what a sentence means, or which statement restates it best. Look at the literal words and at what they imply. The best answer usually expresses the same meaning in different words, not the same words in a different order.",
      "Idioms and figures of speech have meanings that cannot be worked out word by word. Decide whether a sentence is literal, figurative or ironic, and read the whole sentence before deciding what any one phrase means.",
    ],
    facts: [
      "A paraphrase keeps the meaning and changes the wording.",
      "A negative can reverse a meaning: \"not uncommon\" means \"fairly common\".",
      "The situation and the speaker often decide whether a sentence is sincere or sarcastic.",
    ],
    pitfalls: [
      "Choosing an option that repeats a key word but changes the meaning.",
      "Reading an idiom literally.",
    ],
  },
  {
    topic: "Antonyms",
    summary: "Words with opposite meanings, and choosing the right opposite in context.",
    concepts: [
      "An antonym is a word with the opposite meaning. Many words have more than one opposite depending on the sense in which they are used, so choose the opposite that matches the meaning of the word in the question.",
      "Antonyms come in kinds. Gradable pairs such as hot and cold have a middle position, complementary pairs such as alive and dead have no middle, and converse pairs such as buy and sell describe the same event from two sides.",
    ],
    facts: [
      "Prefixes often reverse a meaning: un-, dis-, im-, in-, non-, mis-.",
      "Warm sits between hot and cold, so it is not an antonym of hot.",
      "The antonym should be the same part of speech as the word it opposes.",
    ],
    pitfalls: [
      "Choosing a near-synonym instead of an opposite.",
      "Assuming a prefix always makes an opposite; some prefixed words have a different meaning altogether.",
    ],
  },
  {
    topic: "Synonyms",
    summary: "Words with the same or nearly the same meaning, chosen to fit the context.",
    concepts: [
      "Synonyms share a core meaning but differ in strength, formality or connotation. The right synonym must fit the sentence exactly. A word that is close in meaning but too strong, too informal or too general will be wrong.",
      "Learn words in groups that show their shades of meaning, such as glad, pleased, delighted and ecstatic. Practise by substituting a candidate into a sentence and reading the result aloud.",
    ],
    facts: [
      "Test each candidate by putting it into the sentence in place of the word.",
      "Formal words suit writing; informal words suit speech.",
      "A word can be a synonym only in one sense: run in a race is not the same as run a shop.",
    ],
    pitfalls: [
      "Choosing a synonym that changes the grammatical role of the word.",
      "Ignoring register: a formal sentence needs a formal synonym.",
    ],
  },
  {
    topic: "Basic grammar",
    summary: "Parts of speech, verb tenses, agreement and sentence structure.",
    concepts: [
      "Grammar questions test whether a sentence is correct and which form of a word fits. The main areas are the parts of speech, verb tenses, agreement between subject and verb, the correct use of pronouns, and the placing of words that describe other words.",
      "Find the subject and the main verb before deciding anything else. Most errors come from a verb that does not agree with its subject, a wrong tense, or a pronoun that does not match the noun it replaces.",
    ],
    facts: [
      "A singular subject takes a singular verb: \"The list of items is long.\"",
      "A collective noun such as committee usually takes a singular verb in British English.",
      "The past perfect, had plus a past participle, shows the earlier of two past actions.",
    ],
    pitfalls: [
      "Making the verb agree with a nearby noun instead of the subject.",
      "Confusing who (subject) with whom (object).",
    ],
  },
  {
    topic: "Vowels",
    summary: "Vowel sounds in English, and why spelling does not always show the sound.",
    concepts: [
      "English has around twenty vowel sounds but only five vowel letters. Pronunciation questions ask you to identify the sound a letter or group of letters makes, so learn to recognise sounds rather than spellings.",
      "Short and long vowels differ in length and quality: the vowel in bit is shorter than the vowel in beat. Diphthongs, as in day and boy, glide from one vowel sound to another within a single syllable.",
    ],
    facts: [
      "The letter a can sound like the a in cat, day, father or all.",
      "The digraph ea can sound different in head, great and bear.",
      "Say the word slowly and listen for the sound before choosing an answer.",
    ],
    pitfalls: [
      "Judging a sound from the spelling alone.",
      "Confusing short and long vowels in pairs such as full and fool.",
    ],
  },
  {
    topic: "Consonants",
    summary: "Consonant sounds, voiced and voiceless pairs, and silent letters.",
    concepts: [
      "Consonant sounds are made by blocking or narrowing the airflow. Many consonants form voiced and voiceless pairs made in the same place in the mouth, such as p and b, or s and z. The only difference is whether the vocal cords vibrate.",
      "Silent letters are common in English: the k in knife, the b in climb and the gh in night. Exam questions often ask for the word whose underlined letter has a different consonant sound from the others.",
    ],
    facts: [
      "The letter c is a k sound before a, o and u, and an s sound before e, i and y.",
      "The letter g is soft, as in giant, before e, i and y.",
      "The digraph th is voiced in this and voiceless in think.",
    ],
    pitfalls: [
      "Giving c and g one sound each.",
      "Missing that the same spelling can be voiced in one word and voiceless in another.",
    ],
  },
  {
    topic: "Rhymes and homophones",
    summary: "Words that sound alike, words that rhyme, and why the two are not the same.",
    concepts: [
      "Homophones are words that sound the same but have different meanings and usually different spellings, such as their, there and they're. A rhyme matches the stressed vowel and the sounds after it, as in light and bite. Rhyming words need not be spelt alike, and homophones need not rhyme.",
      "Questions usually give a word and ask for its homophone, or ask which word does not rhyme with the others. Say each word aloud and attend to the vowel and the ending, not the spelling.",
    ],
    facts: [
      "Common homophones: right and write, sea and see, flour and flower.",
      "Homographs are spelt the same but pronounced differently, as lead the metal and lead the verb.",
      "A near rhyme shares the vowel or the final consonant, but not both.",
    ],
    pitfalls: [
      "Treating words that look alike as rhymes.",
      "Confusing homophones with homographs.",
    ],
  },
  {
    topic: "Word stress",
    summary: "Which syllable of a word is stressed, and why it matters for meaning.",
    concepts: [
      "Every English word of more than one syllable has one syllable that is said louder, longer and on a higher pitch. Stress can change a word's class and meaning: REcord is a noun, while reCORD is a verb.",
      "Stress is often predictable from the word's ending. Words ending in -tion, -ity and -ic usually stress the syllable before the ending, while many two-syllable nouns and adjectives stress the first syllable.",
    ],
    facts: [
      "Endings such as -ion, -ic, -ity and -ial move the stress.",
      "Two-syllable nouns and adjectives usually stress the first syllable: PREsent, HAPpy.",
      "Two-syllable verbs often stress the second syllable: preSENT, reLAX.",
    ],
    pitfalls: [
      "Stressing the first syllable of every word.",
      "Forgetting that unstressed syllables are shorter and their vowels are often weakened.",
    ],
  },
  {
    topic: "Emphatic stress",
    summary: "Stressing a particular word in a sentence to change its emphasis and implied meaning.",
    concepts: [
      "Emphatic or contrastive stress falls on the word that carries the new or important information. The position of the stress changes what the sentence implies. Stress on car in \"I didn't take the car\" suggests I took something else; stress on didn't suggests I refused the idea altogether.",
      "In speech the stressed word is usually a content word such as a noun, verb or adjective. Questions ask you to identify the word that receives the most stress, so listen for the word that answers an unspoken question.",
    ],
    facts: [
      "Contrastive stress answers an implied question: \"I wanted the blue one, not the red.\"",
      "Stressed syllables are spoken with a rise in pitch and extra length.",
      "Small grammatical words such as a, the and of are normally unstressed.",
    ],
    pitfalls: [
      "Stressing a grammatical word such as the article.",
      "Recognising that a word is contrasted without identifying the word that carries the contrast.",
    ],
  },
];
