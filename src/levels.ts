import { talents } from './content';

export type LevelId = 'undergrad' | 'work' | 'startup' | 'masters' | 'lucky';

export type LevelDef = {
  id: LevelId;
  code: string;
  name: string;
  sub: string;
  blurb: string;
  /** pixel logos shown under the level title */
  logos: string[];
  /** the mascot outfit for this level, shown in its dialogue boxes */
  mascot: string;
  /** position on the world map, in % of the map box */
  x: number;
  y: number;
  bonus?: boolean;
};

export const LEVELS: LevelDef[] = [
  {
    id: 'undergrad',
    code: '1',
    name: 'Undergrad',
    sub: 'B.Tech Data Science · NMIMS, Mumbai · 2021–2025',
    logos: ['SVKM NMIMS Mukesh Patel School of Technology Management & Engineering'],
    mascot: '/mascot/levels/undergrad.png',
    blurb: 'Where it started: a B.Tech in Data Science, an IEEE paper, and projects from emotion recognition to OCR and stock prediction.',
    x: 12,
    y: 66,
  },
  {
    id: 'work',
    code: '2',
    name: 'Work & Internships',
    sub: 'Unilever · Kypsa · Agilityx.ai · Mumbai · 2024–2026',
    logos: [],
    mascot: '/mascot/levels/work.png',
    blurb: 'From my first internship building ML pipelines on Azure to consumer R&D at Unilever: claim prediction and statistical modeling.',
    x: 31,
    y: 30,
  },
  {
    id: 'startup',
    code: '3',
    name: 'Start Up',
    sub: 'MEDHA · Co-founder (1 of 3) · Oct 2025 – Present · Piloting',
    logos: [],
    mascot: '/mascot/levels/startup.png',
    blurb: 'MEDHA helps brands that make everyday products like shampoo, toothpaste and snacks figure out which marketing lines will actually work, before they spend money testing them.',
    x: 50,
    y: 66,
  },
  {
    id: 'masters',
    code: '4',
    name: 'Masters & Academia',
    sub: 'M.S. Computer Science · USC · Expected May 2028',
    logos: ['University of Southern California'],
    mascot: '/mascot/levels/masters.png',
    blurb: "Now: a CS master's at USC, research on how LLMs behave, and the papers that got me here.",
    x: 69,
    y: 30,
  },
  {
    id: 'lucky',
    code: '★',
    name: "I'm Feeling Lucky",
    sub: 'Bonus stage',
    logos: [],
    mascot: '/mascot-tennis.png',
    blurb: 'Off the clock: club-level tennis (you can play), a monthly magazine, and other side quests.',
    x: 87,
    y: 66,
    bonus: true,
  },
];

/** Opening level on the map: the newest, strongest work. */
export const DEFAULT_LEVEL = LEVELS.findIndex((l) => l.id === 'startup');

/** Each level's super powers: the 6–8 strongest tools used there. */
export const SUPERPOWERS: Record<LevelId, string[]> = {
  undergrad: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'CNNs', 'LSTM', 'NLP', 'Streamlit'],
  work: ['Python', 'Deep Learning', 'Power BI', 'Microsoft Azure', 'ETL Pipelines', 'Statistical Modeling', 'Excel'],
  startup: ['XGBoost', 'SentenceTransformers', 'NLP', 'Qdrant', 'FastAPI', 'Web Scraping'],
  masters: ['LLM Evaluation', 'AI Reliability', 'Parameter Tuning', 'Deep Learning', 'Computer Vision', 'Bayesian Optimization'],
  lucky: talents.superpowers,
};
