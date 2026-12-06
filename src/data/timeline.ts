/** Career milestones for the hero timeline (sources: profile.md, academics.md, work-experience/). */

export interface Milestone {
  year: number;
  label: string;
  detail: string;
}

export const timelineStart = 2017;

export const milestones: Milestone[] = [
  { year: 2017, label: 'Diploma begins', detail: 'Diploma in Information Technology, Shri Bhagubhai Mafatlal Polytechnic' },
  { year: 2020, label: 'Diploma', detail: 'Graduated with 96.6%, first class with distinction' },
  { year: 2021, label: 'B.Tech', detail: 'Lateral entry into B.Tech IT at DJSCE; virtual lab with C-DAC' },
  { year: 2022, label: 'SIH winner', detail: 'MESA wins Smart India Hackathon 2022' },
  { year: 2023, label: 'AlphaGrep', detail: 'B.Tech (CGPA 9.28) · joined AlphaGrep as an intern, then Analyst' },
  { year: 2024, label: 'Senior Analyst', detail: 'Senior Analyst, Data Engineer' },
  { year: 2026, label: 'Associate', detail: 'Associate, Data Engineer' },
];
