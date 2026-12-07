import type { Passage } from '../../types';

/**
 * Original reading passages for the Use of English section. Each is written
 * for Gen 300+; none is taken from the prescribed JAMB reading text. Each
 * comprehension passage runs to roughly 400 words so that a student has to
 * read closely, not skim, to answer its ten questions.
 */
export const PASSAGES: readonly Passage[] = [
  {
    id: 'pass-shade',
    title: 'The Price of Shade',
    kind: 'comprehension',
    paragraphs: [
      'Walk through any older neighbourhood in the city and you will notice the trees first. Mango and neem trees lean over the pavements, and their shade makes a difference that is easy to overlook until it is gone. Where trees have been felled to widen a road or to make room for a shop, the afternoon heat seems to rise from the tarmac itself, and the walk to the bus stop becomes an ordeal.',
      'Urban planners have a name for the phenomenon: the heat island effect. Buildings, roads and car parks absorb sunlight during the day and release it slowly after dark, so the centre of a city can be several degrees warmer than the countryside around it. Trees counter this in two ways. Their canopy blocks direct sunlight, and their leaves cool the air through transpiration, the same process by which evaporating sweat cools the human body.',
      'The cost of losing trees is rarely counted in the budget of a construction project. A new road may be finished on time and within its allocated funds, yet the families who live beside it pay the difference in electricity bills, in illness during heatwaves and in hours lost waiting in the sun. Economists who have tried to measure these hidden costs suggest that they often exceed the savings made by clearing the land in the first place.',
      'Replanting is not a simple remedy. A sapling takes many years to provide meaningful shade, and it needs water during the dry months, precisely when the city’s supply is most stretched. Several neighbourhoods have nonetheless begun to act. Residents of one street have agreed to share the watering of a row of young trees, taking turns with buckets through the dry season, and a local school has adopted the saplings along its fence and measures their growth each term.',
      'The lesson, then, is not that trees are merely decorative. They are infrastructure, as much as drains or streetlights, and they fail slowly and quietly. A city that cuts them down in the name of progress may discover, decades later, that it has bought a faster road at the price of a cooler and healthier place to live.',
    ],
  },
  {
    id: 'pass-clockmender',
    title: 'The Clockmender’s Apprentice',
    kind: 'comprehension',
    paragraphs: [
      'When Emeka was sent to work for Mr Ogbu, the clockmender on Market Road, he expected to spend his first months sweeping. Instead, he was handed a tray of brass wheels, a pot of thin oil and a magnifying glass, and told to look. For a week he did nothing else. He studied the teeth of the wheels until they blurred, and he learnt that a clock rarely fails with a single dramatic break. It fails through a slow accumulation of dust and dryness that no one notices until the hands stop.',
      'Mr Ogbu seldom spoke while he worked. He had a way of humming when a repair was going well and falling silent when it was not, and Emeka learnt to read these changes in the air the way a farmer reads the sky. Customers came in with clocks that had belonged to dead fathers, clocks that had been wound each night for forty years and were now running slow. Mr Ogbu treated each one as if it were a patient in a hospital, speaking softly and taking his time over it.',
      'The apprentice’s first real task was to strip down an old alarm clock whose case had cracked. He worked for two days, lost one tiny spring and was ashamed to admit it. When he finally confessed, Mr Ogbu did not shout. He simply opened a drawer, took out a spring of exactly the same size and said that every clockmender in the city had lost one at the start. The difference, he said, was whether you admitted it before the clock suffered for it.',
      'Over the following years Emeka became skilful, and his hands grew steady enough to set a balance wheel without trembling. Yet he came to see that skill mattered less than the patience beneath it. A rushed repair, he learnt, would often run perfectly for a week and then fail at the most inconvenient moment, which was worse than a clock that had never been touched at all.',
      'When Mr Ogbu died, Emeka inherited the shop, the tools and a ledger listing every clock he had repaired. Customers still arrive with broken clocks, and some of them ask whether he is as good as his master. He tells them the truth: he is slower, and he is still learning. The clocks, he has found, do not care who repairs them. They care only that the work is done with attention, and that someone is willing to wait for them to begin again.',
    ],
  },
  {
    id: 'pass-cloze-reading',
    title: 'Reading in a Noisy City',
    kind: 'cloze',
    paragraphs: [
      'Reading has become a difficult habit to (1) in a city where every screen competes for attention. A student who once spent an hour with a novel may now find that her concentration (2) after a few minutes, as messages arrive and tabs multiply. Teachers have noticed the change, and many now (3) that pupils should be given quiet periods during the school day in which they read without interruption. Such periods are not a (4) of time. They are the foundation on which the ability to follow a complex argument is built.',
      '(5) the habit is neglected, that ability (6) weakens, and the reader is left with only the shortest and most superficial forms of text. Parents, too, have a role to (7). A family that reads together, even briefly, shows children that books are worth (8) time. The rewards are not immediate, and they are rarely visible in examination results (9) the years have passed. Yet those who (10) the discipline often discover that it returns more than it costs.',
    ],
  },
];
