/**
 * Exam boards and their key dates, shown on the Exam dates page and the Home card.
 *
 * Dates are ISO days (YYYY-MM-DD) in Nigeria time (WAT, UTC+1). A deadline closes at the end
 * of its day. Update this file through a pull request. Each board records the date it was
 * last checked against its sources, so students can see how current the page is.
 *
 * Status:
 *  - official: published by the board or the government calendar.
 *  - unverified: not yet confirmed by an official source for the whole country. Shown at the bottom.
 *  - proposed: a proposal or window, not yet a final timetable.
 *  - pending:  no date published yet.
 */

export type DateStatus = 'official' | 'unverified' | 'proposed' | 'pending';
/** registration: a window with an opening and a closing day. deadline: a single closing day. */
export type EventKind = 'registration' | 'deadline' | 'mock' | 'exam' | 'results' | 'update';

export interface ExamEvent {
  id: string;
  kind: EventKind;
  label: string;
  /** First day, YYYY-MM-DD. Omit for events with no exact date. */
  start?: string;
  /** Last day, YYYY-MM-DD. For a single day, omit it and use start. */
  end?: string;
  /** Plain-text timing when no exact date is known, for example "May–June 2027". */
  when?: string;
  status: DateStatus;
  note?: string;
}

export interface BoardSource {
  label: string;
  url: string;
}

export interface ExamBoard {
  id: string;
  name: string;
  country: string;
  exam: string;
  events: ExamEvent[];
  sources: BoardSource[];
  /** The date this board's entries were last checked, YYYY-MM-DD. */
  checked: string;
  /** Optional invitation for students to contribute material for this board. */
  contribute?: { text: string; url: string; cta: string };
}

export interface Announcement {
  id: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  boardId: string;
  title: string;
  body: string;
  source?: BoardSource;
}

/** The team leader, who receives novel questions and summaries for the JAMB board. */
export const TEAM_LEADER_TELEGRAM = { label: 'Nova Henry on Telegram', url: 'https://t.me/novahenry78' };

const JAMB_SOURCES: BoardSource[] = [
  { label: 'JAMB news: 2027 UTME timetable', url: 'https://www.jamb.gov.ng/NewsDetail?id=12' },
];

export const EXAM_BOARDS: readonly ExamBoard[] = [
  {
    id: 'jamb',
    name: 'JAMB',
    country: 'Nigeria',
    exam: 'UTME 2027 and mock',
    checked: '2026-12-16',
    sources: JAMB_SOURCES,
    contribute: {
      text: 'Send novel questions, chapter summaries and study notes for the JAMB reading text to our team leader. Send only your own original work. Do not send copied passages from the book.',
      url: TEAM_LEADER_TELEGRAM.url,
      cta: 'Send to Nova Henry on Telegram',
    },
    events: [
      {
        id: 'jamb-epin',
        kind: 'registration',
        label: 'Sale of UTME application documents (ePIN)',
        start: '2026-12-03',
        end: '2027-01-19',
        status: 'official',
      },
      {
        id: 'jamb-reg',
        kind: 'registration',
        label: 'UTME registration at CBT centres',
        start: '2026-12-09',
        end: '2027-01-17',
        status: 'official',
        note: 'Close of registration is 15 Jan 2027 (see the timetable row below).',
      },
      {
        id: 'jamb-mock-select',
        kind: 'deadline',
        label: 'Close of mock exam selection',
        start: '2026-12-20',
        status: 'official',
      },
      {
        id: 'jamb-reg-close',
        kind: 'deadline',
        label: 'Close of UTME registration',
        start: '2027-01-15',
        status: 'official',
      },
      {
        id: 'jamb-de',
        kind: 'registration',
        label: 'Sale and registration of Direct Entry (JAMB offices only)',
        start: '2027-01-18',
        end: '2027-03-10',
        status: 'official',
      },
      {
        id: 'jamb-mock',
        kind: 'mock',
        label: 'JAMB mock examination',
        start: '2027-02-20',
        status: 'official',
      },
      {
        id: 'jamb-utme',
        kind: 'exam',
        label: 'UTME',
        start: '2027-03-15',
        end: '2027-03-25',
        status: 'official',
      },
    ],
  },
  {
    id: 'neco',
    name: 'NECO',
    country: 'Nigeria',
    exam: 'SSCE Internal 2027',
    checked: '2026-12-16',
    sources: [
      { label: 'NECO 2027 SSCE Internal timetable (PDF)', url: 'https://neco.gov.ng/2027%20SSCE%20INTERNAL%20TIMETABLE.pdf' },
      { label: 'NECO registration guidelines (PDF)', url: 'https://neco.gov.ng/2027%20SSCE%20INTERNAL%20REGISTRATION%20GUIDELINES.pdf' },
    ],
    events: [
      {
        id: 'neco-reg',
        kind: 'deadline',
        label: 'Registration through your school closes',
        start: '2027-02-26',
        status: 'official',
        note: 'Opened 2 Nov 2026. Late registration runs to 5 Mar 2027.',
      },
      {
        id: 'neco-exam',
        kind: 'exam',
        label: 'SSCE Internal examination',
        start: '2027-04-01',
        end: '2027-05-11',
        status: 'official',
      },
    ],
  },
  {
    id: 'waec',
    name: 'WAEC',
    country: 'Nigeria',
    exam: 'WASSCE for school candidates',
    checked: '2026-12-16',
    sources: [
      { label: 'WAEC Nigeria', url: 'https://waecnigeria.org' },
      { label: 'Harmonised 2027 timetable (Vanguard)', url: 'https://www.vanguardngr.com/2026/10/fg-fixes-august-2027-deadline-for-waec-neco-results/' },
    ],
    events: [
      {
        id: 'waec-offline',
        kind: 'deadline',
        label: 'Offline registration closes',
        start: '2026-12-22',
        status: 'official',
        note: 'Reported from WAEC’s registration notice.',
      },
      {
        id: 'waec-online',
        kind: 'deadline',
        label: 'Online registration closes',
        start: '2027-01-22',
        status: 'official',
        note: 'Reported from WAEC’s registration notice.',
      },
      {
        id: 'waec-exam',
        kind: 'exam',
        label: 'WASSCE examination window',
        start: '2027-05-11',
        end: '2027-06-18',
        status: 'proposed',
        note: 'Proposed by the Federal Ministry of Education. WAEC has not released the final timetable.',
      },
    ],
  },
  {
    id: 'nabteb',
    name: 'NABTEB',
    country: 'Nigeria',
    exam: 'Technical and business examinations',
    checked: '2026-12-16',
    sources: [{ label: 'Harmonised 2027 timetable (Vanguard)', url: 'https://www.vanguardngr.com/2026/10/fg-fixes-august-2027-deadline-for-waec-neco-results/' }],
    events: [
      {
        id: 'nabteb-exam',
        kind: 'exam',
        label: 'NABTEB examinations',
        when: 'June–July 2027',
        status: 'proposed',
        note: 'Proposed window. No day-by-day timetable published yet.',
      },
    ],
  },
  {
    id: 'waec-gh',
    name: 'WAEC Ghana',
    country: 'Ghana',
    exam: 'WASSCE for school candidates',
    checked: '2026-12-16',
    sources: [{ label: 'GESHub: 2027 WASSCE date (GES calendar)', url: 'https://geshub.org/2027-wassee-date-ges-official/' }],
    events: [
      {
        id: 'gh-exam',
        kind: 'exam',
        label: 'WASSCE school window',
        start: '2027-04-06',
        end: '2027-06-18',
        status: 'official',
        note: 'From the Ghana Education Service calendar. WAEC’s paper timetable is not yet published.',
      },
    ],
  },
  {
    id: 'knec',
    name: 'KNEC',
    country: 'Kenya',
    exam: 'KCSE and national assessments',
    checked: '2026-12-16',
    sources: [{ label: 'Kenya 2027 school calendar (Kenyans.co.ke)', url: 'https://www.kenyans.co.ke/news/129119-schools-open-january-4-education-ministry-releases-2027-school-calendar' }],
    events: [
      {
        id: 'ke-assess',
        kind: 'exam',
        label: 'KPSEA, KJSEA, KILEA and KPLEA assessments',
        start: '2027-11-01',
        end: '2027-11-05',
        status: 'official',
        note: 'From the Ministry of Education circular of 19 Oct 2026.',
      },
      {
        id: 'ke-kcse',
        kind: 'exam',
        label: 'KCSE 2027',
        start: '2027-11-08',
        end: '2027-11-26',
        status: 'official',
        note: 'The last KCSE under the 8-4-4 curriculum.',
      },
    ],
  },
  {
    id: 'nsc-za',
    name: 'DBE South Africa',
    country: 'South Africa',
    exam: 'National Senior Certificate (NSC)',
    checked: '2026-12-16',
    sources: [
      { label: 'DBE statement on 2027 registration', url: 'https://x.com/DBE_SA/status/2109635987978526820' },
      {
        label: 'DBE past papers: 2026 May/June',
        url: 'https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/2026MayJuneExamPapers.aspx',
      },
      {
        label: 'DBE past papers: 2025 November',
        url: 'https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/2025NovemberExamPapers.aspx',
      },
    ],
    events: [
      {
        id: 'za-reg',
        kind: 'deadline',
        label: 'Registration for May/June 2027 closes',
        when: 'Early February 2027 (varies by province)',
        status: 'unverified',
        note: 'Registration closes on different days in each province. Check with your district office. Second Chance classes are free, but attending them does not register you for the exam.',
      },
      {
        id: 'za-results',
        kind: 'results',
        label: '2026 matric results',
        when: 'Expected January 2027',
        status: 'unverified',
        note: 'Release date not yet confirmed nationally.',
      },
      {
        id: 'za-exam',
        kind: 'exam',
        label: 'May/June 2027 NSC examinations',
        when: 'May–June 2027',
        status: 'pending',
        note: 'The timetable has not been published.',
      },
      {
        id: 'za-exam-oct',
        kind: 'exam',
        label: 'October/November 2027 NSC examinations',
        when: 'October–November 2027',
        status: 'pending',
        note: 'The timetable has not been published.',
      },
    ],
  },
  {
    id: 'zimsec',
    name: 'ZIMSEC',
    country: 'Zimbabwe',
    exam: 'O Level and A Level',
    checked: '2026-12-16',
    sources: [{ label: 'Herald: ZIMSEC 2026 examinations', url: 'https://www.heraldonline.co.zw/zimsec-moves-into-final-gear-for-2026-exams/' }],
    events: [
      {
        id: 'zw-2027',
        kind: 'exam',
        label: 'O and A Level examinations 2027',
        when: 'Dates not yet published',
        status: 'pending',
        note: 'From 2027, all schools must register candidates through ZIMSEC.',
      },
    ],
  },
];

export const ANNOUNCEMENTS: readonly Announcement[] = [
  {
    id: 'ann-jamb-timetable',
    date: '2026-11-30',
    boardId: 'jamb',
    title: 'JAMB publishes the 2027 UTME timetable',
    body: 'Mock selection closes 20 December 2026, the mock is on 20 February 2027, and UTME runs 15–25 March 2027.',
    source: JAMB_SOURCES[0],
  },
  {
    id: 'ann-neco-timetable',
    date: '2026-11-23',
    boardId: 'neco',
    title: 'NECO publishes the 2027 SSCE Internal timetable',
    body: 'The examination runs from 1 April to 11 May 2027. Registration through schools is open until 26 February 2027.',
    source: { label: 'NECO timetable (PDF)', url: 'https://neco.gov.ng/2027%20SSCE%20INTERNAL%20TIMETABLE.pdf' },
  },
  {
    id: 'ann-harmonised',
    date: '2026-10-14',
    boardId: 'waec',
    title: 'Federal Government proposes a harmonised 2027 timetable',
    body: 'JAMB, NECO, WAEC and NABTEB dates were agreed in principle. WAEC’s final timetable is still pending.',
    source: { label: 'Vanguard', url: 'https://www.vanguardngr.com/2026/10/fg-fixes-august-2027-deadline-for-waec-neco-results/' },
  },
  {
    id: 'ann-kenya',
    date: '2026-10-19',
    boardId: 'knec',
    title: 'Kenya releases the 2027 school calendar',
    body: 'KCSE 2027 runs from 8 to 26 November 2027.',
    source: { label: 'Kenyans.co.ke', url: 'https://www.kenyans.co.ke/news/129119-schools-open-january-4-education-ministry-releases-2027-school-calendar' },
  },
  {
    id: 'ann-za-registration',
    date: '2026-10-01',
    boardId: 'nsc-za',
    title: 'South Africa opens 2027 matric registration',
    body: 'Registration for May/June 2027 closes on 5 February 2027 in the Western Cape and 6 February in Gauteng.',
    source: { label: 'Western Cape NSC exams', url: 'https://www.westerncape.gov.za/education/national-senior-certificate-nsc-exams' },
  },
  {
    id: 'ann-ghana',
    date: '2026-06-01',
    boardId: 'waec-gh',
    title: 'Ghana sets the 2027 WASSCE window',
    body: 'The school examination runs from 6 April to 18 June 2027.',
    source: { label: 'GESHub', url: 'https://geshub.org/2027-wassee-date-ges-official/' },
  },
  {
    id: 'ann-zimsec',
    date: '2026-05-06',
    boardId: 'zimsec',
    title: 'Zimbabwe makes ZIMSEC compulsory from 2027',
    body: 'All schools must register candidates through ZIMSEC. Cambridge is allowed only with approval.',
    source: { label: 'APA News', url: 'https://apanews.net/zimbabwe-orders-all-learners-to-sit-for-zimsec-exams-by-2027/' },
  },
];
