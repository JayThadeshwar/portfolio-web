/**
 * About page content (sources: SOP questionnaire Q2, Q3, Q7; profile.md; academics.md).
 * The story is drafted from Jay's confirmed answers and is his to rewrite.
 */

export const story = [
  'It all started with my sister’s five-year-old laptop. I was trying to run Eclipse, a browser and a database at the same time, and Windows kept freezing. Out of desperation I dual-booted Ubuntu, and the same tired machine suddenly ran everything smoothly. I didn’t fully understand why back then, but it stuck with me: how a system is built matters as much as the hardware underneath.',
  'By Class 10 I knew I wanted to study computing, so I took the diploma route in IT and then jumped straight into the second year of a B.Tech at DJSCE. Somewhere between hackathons, client projects and an AI course that changed how I saw software, I fell for machine learning, and I picked every ML elective I could after that.',
  'In January 2023 I walked into AlphaGrep as a data engineering intern and never really left. Today I look after systems that trading depends on every day. Outside work, I’m happiest learning how models learn, and how the data plumbing underneath shapes what they can do.',
];

export const interests = [
  {
    title: 'Data that tells the truth',
    text: 'Pipelines finishing isn’t the goal. I care about data that downstream people can trust, which means validation, careful migrations and alerts that catch problems before anyone else does.',
    color: 'blue',
  },
  {
    title: 'How models learn',
    text: 'I keep coming back to machine learning: how models learn and behave, and the infrastructure that makes training and serving them possible.',
    color: 'lime',
  },
  {
    title: 'Software people actually use',
    text: 'From students to field agents, I like building around what people really need, then watching it make their day a little easier.',
    color: 'coral',
  },
] as const;

export const education = [
  {
    years: '2021–23',
    degree: 'B.Tech, Information Technology',
    school: 'Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai',
    result: 'CGPA 9.28 / 10',
  },
  {
    years: '2017–20',
    degree: 'Diploma, Information Technology',
    school: 'Shri Bhagubhai Mafatlal Polytechnic, Mumbai',
    result: '96.6%, first class with distinction',
  },
];

export const honours = [
  { year: '2022', text: 'Winner, Smart India Hackathon 2022 (DRDO problem statement), with MESA' },
  { year: '2022', text: 'Top 150 of 1,000+ teams, ZS Associates Campus Beats tech challenge' },
  { year: '2020', text: 'State rank 163 of 62,024 students, Diploma in Information Technology' },
  { year: '2020', text: 'Best Social Impact, state-level online project competition (KJSP), with ComePost' },
  { year: '2019', text: 'Winner, C-Way competition, VJTI Technovanza' },
  { year: '2019', text: 'Runner-up, Code Carnival, SBMP Ignite IT' },
];

export const community = [
  {
    title: 'DJ InIT.AI, the college AI club',
    period: '2021–23',
    text: 'I started as a Junior Mentor, teaching machine learning and Python to 50+ juniors. As Vice President I helped lead a club of about 40 members, kicked off DataToKnowledge, our first datathon (55–60 teams, 180+ participants), and guided 12 junior mentors through their first research projects.',
  },
  {
    title: 'Stack Overflow',
    period: 'since 2019',
    text: 'My question on recording calls in a Flutter app has passed 13,000 views and earned the gold “Famous Question” badge.',
    href: 'https://stackoverflow.com/u/11591725',
  },
  {
    title: 'Competitive programming',
    period: '',
    text: '500+ problems solved across LeetCode, CodeChef and HackerRank. LeetCode rating 1650+; CodeChef 3-star (highest 1664).',
  },
];
