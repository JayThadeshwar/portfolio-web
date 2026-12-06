/**
 * Milestones for the hero timeline, in two lanes: study (above the line) and work (below).
 * Sources: academics.md, profile.md, internships/, work-experience/.
 * `date` is YYYY-MM and sets the position on the tape, so events in the same year don't collide.
 */

export type Lane = 'study' | 'work';

export interface Milestone {
  date: `${number}-${number}`;
  lane: Lane;
  label: string;
  detail: string;
}

export const laneNames: Record<Lane, string> = { study: 'Study', work: 'Work' };

export const timelineStart = 2017;

export const milestones: Milestone[] = [
  {
    date: '2017-09',
    lane: 'study',
    label: 'Diploma starts',
    detail: 'Started a diploma in Information Technology at Shri Bhagubhai Mafatlal Polytechnic',
  },
  {
    date: '2019-12',
    lane: 'work',
    label: 'IV Consultancy',
    detail: 'Built the backend of a CRM app for IV Consultancy Services as my diploma capstone',
  },
  {
    date: '2021-01',
    lane: 'study',
    label: 'Diploma → B.Tech',
    detail: 'Finished the diploma with 96.6%, then lateral entry into B.Tech IT at DJSCE',
  },
  {
    date: '2021-05',
    lane: 'work',
    label: 'C-DAC',
    detail: 'Lead developer in a team of three, building a virtual chemistry lab with C‑DAC Mumbai',
  },
  {
    date: '2022-08',
    lane: 'study',
    label: 'SIH winner',
    detail: 'MESA wins Smart India Hackathon 2022',
  },
  {
    date: '2023-01',
    lane: 'work',
    label: 'AlphaGrep intern',
    detail: 'Joined AlphaGrep as a data engineering intern in my final semester, then Analyst from July',
  },
  {
    date: '2023-06',
    lane: 'study',
    label: 'B.Tech done',
    detail: 'Graduated in B.Tech IT from DJSCE with a CGPA of 9.28',
  },
  {
    date: '2024-07',
    lane: 'work',
    label: 'Senior Analyst',
    detail: 'Senior Analyst, Data Engineer at AlphaGrep',
  },
  {
    date: '2026-07',
    lane: 'work',
    label: 'Associate',
    detail: 'Associate, Data Engineer at AlphaGrep',
  },
];
