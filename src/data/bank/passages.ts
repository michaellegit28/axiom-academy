import type { Passage } from '../../types';

/**
 * Original reading passages for the Use of English section. Each is written
 * for Gen 300+; none is taken from the prescribed JAMB reading text.
 */
export const PASSAGES: readonly Passage[] = [
  {
    id: 'pass-rain',
    title: 'The Rain That Does Not Come',
    kind: 'comprehension',
    paragraphs: [
      'For three seasons running, the rains that once arrived in March have come late, and sometimes not at all. Farmers on the outskirts of the city now plant cautiously, watching the sky before they commit their seed. In the city itself, the effect is quieter but no less real. Households that once relied on the municipal supply now queue at boreholes, and those who can afford it buy water by the jerrycan from vendors who have grown rich on the shortage.',
      'Scientists attribute the change to a shift in the regional weather pattern, one that moves moisture away from the plains and towards the coast. Yet the city has also added to its own difficulty. Concrete now covers land that once soaked up rainfall, so when water does fall it rushes into drains instead of sinking into the ground to refill the aquifers beneath.',
      'Some residents have responded with ingenuity. A secondary school has fitted guttering along its classroom blocks, feeding rainwater into tanks that supply the kitchen and the toilets. In one district, a group of women has organised a shared savings scheme to buy a storage tank for each household. Their example suggests that the crisis, though serious, need not be fatal. It requires patience, cooperation and a willingness to treat water as a shared resource rather than a commodity to be hoarded.',
      'Whether the authorities will match this local effort with long-term investment remains uncertain. Plans for a new treatment plant have been announced twice in the past decade, and both times they stalled. Until something changes, the city’s residents will continue to do what they have always done in hard times: improvise, share and wait for the rain.',
    ],
  },
  {
    id: 'pass-ledger',
    title: 'The Ledger on the Shelf',
    kind: 'comprehension',
    paragraphs: [
      'In the back room of the municipal library, a wooden shelf holds forty-two ledgers, their spines cracked and their pages stained brown at the corners. Each one records, in a careful and sometimes cramped hand, the daily business of a market that no longer exists. Prices of yams, salt and cloth are noted beside the names of the traders who sold them. Here and there, a clerk has added a remark about a quarrel, a flood or a funeral.',
      'For years the ledgers were consulted only by the occasional researcher, who had to climb the stairs, wipe the dust from a table and read by a window that let in more noise than light. Last year the library began a project to scan every page. The work is slow. Each page must be photographed, checked against the original and tagged with its date. Volunteers have discovered that the handwriting changes from one clerk to the next, and that some entries were written in a shorthand now understood by only a few elderly residents.',
      'The librarian in charge admits that digitisation is not a perfect substitute. A scanned page cannot show the feel of paper, the smell of old ink or the small blots where a pen was set down too heavily. Yet the scans allow a student in another city to study the prices of a century ago without travelling, and they protect the originals from the handling that was slowly destroying them.',
      'Perhaps the most surprising discovery has been how much the ledgers reveal about ordinary life. Traders recorded credit extended to neighbours, debts that were cancelled and the births of children whose names later appeared on the register of a local school. The ledgers, it turns out, were not merely accounts. They were a record of how a community kept track of itself.',
    ],
  },
  {
    id: 'pass-cloze-rice',
    title: 'Patience in the Pot',
    kind: 'cloze',
    paragraphs: [
      'Learning to cook jollof rice well is less about speed than about technique. A cook who rushes the frying of the tomato paste will find the final dish tastes flat, while one who lets the paste deepen until it turns a rich red brings out a sweetness that cannot be (1) by spices alone. The rice itself demands similar care. It must absorb the stock (2) it becomes tender without turning soft, and the pot must be covered so that steam can rise and settle back over the grains. Many beginners lift the lid too often, (3) the heat escapes and the rice cooks unevenly.',
      'Experienced cooks learn to trust their senses: the smell that signals the paste is ready, the sound of the pot when the water has gone, the feel of a grain between the fingers. These are not skills that appear in a textbook. They are acquired slowly, through repetition and through (4) mistakes. A pot that is burnt once is remembered for years, and the lesson it teaches is often more (5) than any written instruction.',
      'Families who cook together pass these habits down without ever naming them. A grandmother may say only that the rice is “ready when it is ready”, yet her grandchild, (6) watching for long enough, learns to recognise the moment. In this way a kitchen becomes a classroom in which patience is the chief (7). Modern cooks, pressed for time, sometimes (8) the process with pressure cookers and seasoning cubes. The results can be acceptable, but they rarely (9) the depth of flavour that comes from attention.',
      'Perhaps that is the real lesson: the best dishes are not made quickly, but made (10).',
    ],
  },
];
