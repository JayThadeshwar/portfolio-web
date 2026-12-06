/** Roles for the Work and Resume pages (sources: work-experience/, internships/). */

export interface Role {
  title: string;
  period: string;
}

export interface Experience {
  org: string;
  since: string;
  location: string;
  roles: Role[];
  summary: string;
  ownership?: string[];
  stack: string[];
}

export const current: Experience = {
  org: 'AlphaGrep Securities',
  since: 'Jan 2023',
  location: 'Mumbai',
  roles: [
    { title: 'Associate, Data Engineer', period: 'Jul 2026 – now' },
    { title: 'Senior Analyst, Data Engineer', period: 'Jul 2024 – Jun 2026' },
    { title: 'Analyst, Data Engineer', period: 'Jul 2023 – Jun 2024' },
    { title: 'Data Engineering Intern', period: 'Jan – Jun 2023' },
  ],
  summary:
    'AlphaGrep is a proprietary trading firm, and reference data is the quiet layer that tells its trading software what every instrument is. Get one entry wrong and an order gets rejected or a risk number lies. I architect and run the Prefect workflows that keep that layer right, across 40+ global exchanges.',
  ownership: [
    'The publishers that put new crypto listings in front of trading within the day',
    'Our Refinitiv Elektron catalogue: about 90,000 instruments across 97 exchange codes',
    'The firm-wide mapping of exchange trading calendars',
  ],
  stack: ['Python', 'Prefect', 'PostgreSQL', 'ClickHouse', 'SQLAlchemy', 'Docker', 'Protobuf', 'WebSocket'],
};

export interface EarlierRole {
  org: string;
  title: string;
  period: string;
  years: string;
  description: string;
  href?: string;
}

export const earlier: EarlierRole[] = [
  {
    org: 'Frshr Technologies',
    title: 'Flutter Developer',
    period: 'Nov 2021 – May 2022',
    years: '2021–22',
    description:
      'Built a health and fitness app in Flutter, with trackers for nutrition, periods, workouts, steps and heart rate. We shipped it a month ahead of the deadline.',
  },
  {
    org: 'C-DAC Mumbai',
    title: 'Project Developer (Lead)',
    period: 'May – Sep 2021',
    years: '2021',
    description:
      'As lead developer in a team of three, I built a virtual science experiment for Class 9 students, with C-DAC Mumbai’s Executive Director as our guide.',
    href: '/projects/cdac-virtual-lab/',
  },
  {
    org: 'Psyber Technologies',
    title: 'Mobile Application Developer',
    period: 'Jun – Aug 2020',
    years: '2020',
    description:
      'Built Flutter apps for clients, including two learning apps that went live on Google Play, plus a referral system with Branch.io.',
  },
  {
    org: 'IV Consultancy Services',
    title: 'Software Developer (diploma capstone)',
    period: 'Dec 2019 – Sep 2020',
    years: '2019–20',
    description:
      'My diploma capstone: I designed the database and wrote the entire Java and Spring Boot backend of a CRM for field sales teams, wired up to our Flutter app.',
    href: '/projects/ivcrm/',
  },
  {
    org: 'IV Consultancy Services',
    title: 'Web Developer',
    period: 'May – Jun 2019',
    years: '2019',
    description:
      'My first internship: a support-ticket automation system that pulls requests into one dashboard, connected to the OpenProject API.',
  },
];

export const skills: Array<{ group: string; items: string[] }> = [
  { group: 'Languages', items: ['Python', 'C/C++', 'Java', 'Bash'] },
  { group: 'Data', items: ['Prefect', 'PostgreSQL', 'ClickHouse', 'MySQL', 'MongoDB', 'Pandas', 'NumPy'] },
  { group: 'AI / ML', items: ['PyTorch', 'scikit-learn', 'TensorFlow/Keras', 'spaCy', 'SHAP', 'Hugging Face'] },
  { group: 'Web & apps', items: ['React', 'Node.js', 'Spring Boot', 'Django', 'Flask', 'Flutter'] },
  { group: 'Tools', items: ['Docker', 'AWS (S3, Lambda, EC2)', 'Git', 'GoCD'] },
];
