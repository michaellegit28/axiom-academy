import type { Passage } from '../../types';
import { ENGLISH_MOCK2_PASSAGES } from './english-mock2';
import { ENGLISH_MOCK3_PASSAGES } from './english-mock3';
import { ENGLISH_MOCK4_PASSAGES } from './english-mock4';
import { ENGLISH_MOCK5_PASSAGES } from './english-mock5';

/**
 * Original reading passages for the Use of English section. Each is written
 * for Gen 300+ at roughly the length JAMB uses. None is taken from the
 * prescribed JAMB reading text. The cloze passage carries numbered gaps.
 */
export const MOCK_1_PASSAGES: readonly Passage[] = [
  {
    id: 'pass-signs',
    title: 'Signs in the Sky',
    kind: 'comprehension',
    paragraphs: [
      'For generations, farmers in the savanna towns read the weather from what lay around them. A ring around the moon, the early flowering of a particular tree, or the restlessness of ants before a storm were all taken as warnings to be heeded. Such signs were rarely written down. They lived in proverbs and in the memories of elders, who passed them on to the young.',
      'Today, many of the same farmers carry phones that receive a forecast every morning. The forecasts are more precise than any proverb, yet they are not always followed. A farmer who hears on the radio that the rains will arrive on Thursday may still plant on Monday, trusting the flowering of the shea tree he has watched since childhood. The reluctance is understandable, for earlier forecasts were wrong in ways that cost crops and, in some seasons, whole livelihoods.',
      'Neither source is sufficient alone. Traditional signs describe local conditions over many years, but they have weakened as forests were cleared and seasons grew irregular, so the link between a sign and the rain is no longer as dependable as it once was. Scientific forecasts cover large areas and reach farmers quickly, yet they can miss the fine detail of a single valley or hillside.',
      'The most useful approach may be to combine the two. Extension officers who sit with farmers, compare the old signs with the new data and explain where each one fails do more good than either a radio bulletin or a proverb could do alone. A farmer who understands why a forecast might be wrong is better placed to decide when to plant, and when to wait.',
    ],
  },
  {
    id: 'pass-water',
    title: 'Water for Sale',
    kind: 'comprehension',
    paragraphs: [
      'In many Nigerian neighbourhoods, a household connected to the public water supply is the exception rather than the rule. Pipes laid decades ago have cracked or been sealed, and the mains often run dry for days. Residents have responded by digging boreholes, which they fit with pumps and, in some streets, sell to neighbours by the bucket.',
      'The private boreholes solve one problem and create another. Because no agency inspects most of them, few are tested for bacteria, and some draw from shallow aquifers polluted by nearby soakaway pits. An owner who charges a fair price for fuel may still sell water that causes diarrhoea, and buyers, who have no alternative, have little power to refuse.',
      'Public authorities have been slow to respond. Licensing schemes exist on paper, but enforcing them requires staff and funds that are scarce, and the owners of the most profitable boreholes are often well connected. Some state governments have begun to register boreholes and test samples, though the work is uneven and its results are rarely published.',
      'A more lasting solution would combine three things: repair of the public network, so that households need not depend on private sellers; regular testing of every source sold for drinking; and clear rules on pricing, so that the poorest residents are not forced to pay the most. Without all three, the market for water will keep rewarding whoever can afford a drill rather than whoever needs the water most.',
    ],
  },
  {
    id: 'pass-mobile',
    title: 'Mobile Money',
    kind: 'cloze',
    paragraphs: [
      'Mobile money has transformed the way many Nigerians handle small sums of money. A market woman who once carried notes (1) ___ her blouse can now receive payment for her goods through a simple text message. Yet the convenience has a hidden cost. Each transfer (2) ___ a fee, and users who are careless with their PINs may find their accounts emptied (3) ___ warning. Providers have promised to tighten security, but fraudsters have (4) ___ every new safeguard almost as quickly as it was introduced.',
      'Some customers, (5) ___ an unfamiliar number calls them with an offer of a loan, are tempted to share their details. The lesson is simple: no legitimate bank will ask for a PIN. Those who (6) ___ this advice rarely lose money. Regulators, too, have a part to play. They must ensure that complaints are (7) ___ promptly and that refunds are paid without delay. Otherwise, customers will (8) ___ their trust in digital money and return to cash, which is harder to count, harder to store and far easier to lose. The aim should be a system in which convenience and safety (9) ___ together, not one in which users must choose between them. With sensible habits and firmer oversight, mobile money can (10) ___ the lives of ordinary traders as it was meant to do.',
    ],
  },
  {
    id: 'pass-harmattan',
    title: 'The Sweeping',
    kind: 'comprehension',
    paragraphs: [
      'The harmattan arrived early that year, and Tunde woke to find the courtyard grey with dust. His grandmother was already outside, sweeping the leaves into a heap with the short broom she had used for as long as he could remember. She did not look up when he came out. ‘The wind brings the dust from the north,’ she said. ‘It will not leave until the rains are ready to come back.’',
      'He had heard this before, but he had never believed that the wind kept a timetable. He sat on the step and watched her work. Her movements were slow, yet nothing she did was wasted. Each stroke gathered a little more of the yard, and each heap was carried to the back fence, where it would be burnt in the evening, when the air was cool enough for the smoke to rise.',
      '‘Why do you sweep if the dust will be back tomorrow?’ he asked. She straightened her back and looked at him for a long moment. ‘Because today the yard is mine,’ she said. ‘Tomorrow is the wind’s business.’',
    ],
  },
];

/** Every English passage, Gen Mocks 1 to 5, followed by the reading passages of the other subjects (none). */
export const PASSAGES: readonly Passage[] = [
  ...MOCK_1_PASSAGES,
  ...ENGLISH_MOCK2_PASSAGES,
  ...ENGLISH_MOCK3_PASSAGES,
  ...ENGLISH_MOCK4_PASSAGES,
  ...ENGLISH_MOCK5_PASSAGES,
];
