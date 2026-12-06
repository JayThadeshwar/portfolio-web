/** Smaller projects shown as archive rows on /projects (sources: projects/*.md, mini-projects/INDEX.md). */

export interface ArchiveItem {
  year: string;
  title: string;
  description: string;
  stack: string[];
  href?: string;
}

export const archive: ArchiveItem[] = [
  {
    year: '2021',
    title: 'Tripling',
    description: 'Road trip planner: route directions on a map, with attractions and stays marked along the way.',
    stack: ['React', 'Leaflet', 'Mapbox'],
    href: 'https://github.com/JayThadeshwar/Tripling',
  },
  {
    year: '2021',
    title: 'Car price prediction',
    description: 'A random forest regression model predicting used-car prices.',
    stack: ['Python', 'scikit-learn'],
    href: 'https://github.com/JayThadeshwar/Machine-Learning-Projects/blob/main/CarPricePrediction.ipynb',
  },
  {
    year: '2021',
    title: 'House price prediction',
    description: 'Regression models predicting house prices.',
    stack: ['Python', 'scikit-learn'],
    href: 'https://github.com/JayThadeshwar/Machine-Learning-Projects/blob/main/HousePricePrediction.ipynb',
  },
  {
    year: '2021',
    title: 'Chess engine',
    description: 'A chess engine using alpha-beta pruning, with chess.js for moves and chessboard.js for the board.',
    stack: ['JavaScript'],
  },
  {
    year: '2021',
    title: 'Communique',
    description: 'A blog and ideas platform built for a front-end frameworks course.',
    stack: ['Bootstrap', 'JavaScript'],
    href: 'https://github.com/JayThadeshwar/Communique',
  },
  {
    year: '2020',
    title: 'ComePost',
    description:
      'A circular supply chain for urban food waste, linking households and restaurants, composters and farmers. Best Social Impact at a state-level project competition.',
    stack: ['Flutter', 'Spring Boot', 'PostgreSQL'],
    href: 'https://github.com/JayThadeshwar/ComePost',
  },
  {
    year: 'Diploma',
    title: 'Welfare',
    description: 'Disaster relief platform connecting NGOs and volunteers. Finalist, SBMP MultiTech Hackathon.',
    stack: ['PHP', 'MySQL', 'Leaflet'],
    href: 'https://github.com/JayThadeshwar/Welfare',
  },
];
