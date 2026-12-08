import type { Passage } from '../../types';

/**
 * Original reading passages for the Use of English section. Each is written
 * for Gen 300+ at about 200 words, the length JAMB uses. None is taken from
 * the prescribed JAMB reading text.
 */
export const PASSAGES: readonly Passage[] = [
  {
    id: "pass-learning",
    title: "Learning From Mistakes",
    kind: "comprehension",
    paragraphs: [
      "Most students are taught to fear failure. A wrong answer in class is often met with silence, and a poor test result is treated as a final verdict rather than a signal. Yet the people who achieve most in any field are rarely those who never fail. They are those who fail often and learn quickly from it.",
      "Consider a young tailor who sews a sleeve on backwards. If she hides the error, she loses the lesson along with the money. If she examines the mistake, she learns how the pattern should be read, and she is unlikely to repeat it. The same principle applies to a student who gets a mathematics problem wrong: the error shows exactly which step needs attention.",
      "Learning from failure is not automatic, however. It requires honesty about what went wrong, and that is uncomfortable. Many students prefer to blame the examiner, the teacher or bad luck. Others become so anxious about making errors that they avoid difficult questions altogether, which guarantees that they never improve.",
      "Teachers can help by treating errors as information. When a teacher asks a student to explain how an answer was reached, the mistake becomes a conversation rather than a punishment. Over time, the student learns that a wrong answer is not the end of the matter but the beginning of a better one.",
    ],
  },
  {
    id: "pass-power",
    title: "Power and the Small Trader",
    kind: "comprehension",
    paragraphs: [
      "In many Nigerian towns, a small trader’s day is measured by the hours of electricity. A tailor who cannot run her sewing machine loses orders, and a provision seller whose freezer thaws loses stock. Because the national grid is unreliable, many traders depend on petrol generators, whose fuel is costly and whose noise disturbs their neighbours.",
      "The cost of these generators is not always visible. A trader who spends much of her earnings on fuel has less to reinvest in stock or equipment, so her business grows slowly, or not at all. Some traders have therefore turned to solar panels, which cost far more at first but save money over time.",
      "Solar power has its own difficulties. Panels require a sum that many small traders cannot borrow, and banks often ask for collateral that they do not have. Where cooperatives have pooled savings to buy shared panels, the results have been encouraging, though the arrangement depends on members trusting one another.",
      "The lesson is that reliable power is not a luxury for large firms alone. It is a condition for the small trader’s growth, and until it is secured, many entrepreneurs will remain caught between high costs and uncertain profits.",
    ],
  },
  {
    id: "pass-sleep",
    title: "Sleep and Revision",
    kind: "cloze",
    paragraphs: [
      "Many students believe that the best way to prepare for an examination is to study late into the night. Yet research on sleep (1) ___ that the brain consolidates what it has learnt while a person rests. A student who (2) ___ sleep in order to read another chapter may therefore remember less the next morning than a classmate who went to bed early. This habit is not (3) ___ to a few careless students; it is common among those who (4) ___ their revision until the final week. Such students tend to cram, and cramming (5) ___ knowledge that fades quickly.",
      "A better arrangement is to spread study across several weeks, with short sessions (6) ___ by regular rest. Teachers often advise students to review each topic within a day of learning it, because memory (7) ___ most strongly when it is revisited. Breaks are also important. A student who studies for an hour and then (8) ___ for ten minutes often understands more than one who studies without stopping. Nutrition and exercise (9) ___ a part in this. Finally, students should remember that preparation is not measured by hours alone. A well-rested mind, (10) ___ with sensible planning, will usually outperform an exhausted one.",
    ],
  },
  {
    id: "pass-letter",
    title: "The Letter in the Tin",
    kind: "comprehension",
    paragraphs: [
      "Mama had kept the letter in a biscuit tin under her bed for eleven years. When Ngozi finally found it, the envelope had turned yellow at the edges and the stamp had come loose. She sat on the floor to read it. The chair stood too close to the window, and the afternoon sun made the paper hard to see. The letter was short. Her uncle wrote that the family plot had been sold, that the old house had been pulled down, and that he was sorry he had not written sooner. He did not say why he had waited.",
      "Ngozi read it twice, then folded it along its old creases and held it against her chest. Across the room, the wall clock ticked on, as it had done every afternoon of her childhood. She had always assumed that the past was shut away, like the tin under the bed. Now she understood that some things are only waiting to be opened.",
    ],
  },
];
