// Single source of truth for everything on the site.
// Old portfolio content is kept; 2026 resume updates are merged in (marked NEW / UPDATED).

/** Pixel-art logos in /public/logos, keyed by the org/school name used below. */
export const logos: Record<string, string> = {
  'University of Southern California': '/logos/usc.png',
  'SVKM NMIMS Mukesh Patel School of Technology Management & Engineering': '/logos/nmims.png',
  Unilever: '/logos/unilever.png',
  Kypsa: '/logos/kypsa.png',
  'Agilityx.ai': '/logos/agilityx.png',
};

export const profile = {
  name: 'Rahul Jiandani',
  role: 'ML / Software Engineer',
  tagline: 'Software · ML · Research',
  location: 'Los Angeles, CA',
  seeking: 'ML/SWE internships',
  grad: 'May 2028',
  /** one-line hook for the title screen */
  hook: 'Seeking ML/SWE internships · MS CS @ USC, May 2028 · ex-Unilever R&D · Co-founder, MEDHA',
  interests: ['machine learning', 'NLP', 'magazines', 'tennis'],
  bio: [
    "I build ML systems that predict how people will react to products, and I truly believe building great tools should always empower people and businesses. At Unilever R&D I built a deep-learning model for pre-launch claim prediction, and I'm one of three co-founders of MEDHA, a claim-scoring startup. Now I'm doing an MS in CS at USC, researching how LLMs behave, and I've published at IEEE. Off the clock I wrote and designed 12 issues of a magazine, Jack of All.",
  ],
};

export const contact = {
  email: 'rjiandan@usc.edu', // UPDATED (resume)
  altEmail: 'rahuljiandani03@gmail.com', // old site
  phone: '+1 (213) 298-8398', // UPDATED (resume); old site had +91 82910 75009
  linkedin: 'https://www.linkedin.com/in/rahul-jiandani-386b2321a/',
  github: 'https://github.com/RahulJ15',
  resume: '/Rahul_Jiandani_Resume_2026.pdf', // served from /public
};

export type Job = {
  org: string;
  role: string;
  team?: string;
  dates: string;
  place: string;
  summary?: string;
  bullets: string[];
  tags: string[];
  kind: 'internship' | 'work' | 'research';
  link?: { label: string; href: string };
};

export const experience: Job[] = [
  {
    // NEW
    org: 'University of Southern California',
    role: 'Research Assistant',
    team: 'USC AI Trust Lab',
    dates: 'Oct 2026 – Present',
    place: 'Los Angeles, CA',
    bullets: [
      'Working under Professor Shub Agarwal on the Reliability pillar, one of the lab’s nine pillars for building measurable trust in how AI products are created, evaluated, and scaled.',
      'Testing how LLMs behave and respond when given different commands, and probing what is happening underneath.',
      'Looking for patterns in model answers while testing and tuning internal parameters such as temperature.',
    ],
    tags: ['LLM Evaluation', 'AI Reliability', 'Parameter Tuning'],
    kind: 'research',
    link: { label: 'lab website', href: 'https://aiproducttrust.org/' },
  },
  {
    org: 'Unilever',
    role: 'Research & Development (Contract)',
    team: 'Consumer Technical Insights · contract via Kypsa',
    dates: 'Jul 2025 – May 2026', // UPDATED
    place: 'Mumbai, India',
    bullets: [
      // NEW
      'Built a deep learning model for pre-launch product claim prediction, improving accuracy by 5% across consumer testing datasets.',
      'Automated ETL and analysis pipelines for the Consumer Home Testing model, streamlining claims testing and hotspot identification with Power BI dashboards.',
      'Designed interactive Power BI reports for eye-tracking analysis, identifying high-attention advertisement segments to inform creative strategy.',
    ],
    tags: ['Python', 'Power BI', 'Machine Learning', 'NLP'],
    kind: 'work',
  },
  {
    org: 'Kypsa',
    role: 'Junior Associate', // UPDATED (was "Market Research Analyst")
    team: 'Market Research · Unilever partner',
    dates: 'Jan 2025 – May 2026', // UPDATED
    place: 'Mumbai, India',
    bullets: [
      'Applied statistical techniques (MaxDiff, T-tests, Attraction Score models) in Python and Excel to quantify consumer preferences and trade-offs, turning raw survey data into product-strategy insights.',
      'Placed on the Unilever R&D contract from July 2025 (see Unilever).',
    ],
    tags: ['Excel', 'Python', 'Statistical Modeling', 'Data Visualization'],
    kind: 'work',
  },
  {
    org: 'Agilityx.ai',
    role: 'Data Engineer Intern',
    team: 'Data Engineering',
    dates: 'May 2024 – Oct 2024',
    place: 'Mumbai, India',
    bullets: [
      'Designed scalable ML/AI pipelines on Microsoft Azure for predictive sales trend analysis and forecasting.',
      'Optimized data pipelines to reduce compute time by 12–15%, lowering processing costs and improving delivery speed.',
    ],
    tags: ['Azure', 'ETL', 'Data Pipelines', 'Optimization'],
    kind: 'internship',
  },
];

export const education = [
  {
    // NEW
    school: 'University of Southern California',
    degree: 'M.S. in Computer Science',
    dates: 'Expected May 2028',
    place: 'Los Angeles, CA',
  },
  {
    school: 'SVKM NMIMS Mukesh Patel School of Technology Management & Engineering',
    short: 'SVKM NMIMS',
    campus: 'Mukesh Patel School of Technology Management & Engineering',
    degree: 'B.Tech in Data Science',
    dates: '2021 – May 2025',
    place: 'Mumbai, India',
    note: 'CGPA 3.52 / 4.00',
  },
];

export type Project = {
  title: string;
  dates: string;
  description: string;
  bullets?: string[];
  tags: string[];
  link?: string;
  badge?: string;
  role?: string;
  era: 'undergrad' | 'work' | 'startup';
};

export const projects: Project[] = [
  {
    // NEW
    title: 'MEDHA',
    dates: 'Oct 2025 – Present',
    description: 'Pre-launch marketing claim prediction engine.',
    role: 'Co-founder (1 of 3)',
    bullets: [
      'Co-developed a predictive analytics tool for consumer products across three categories, now piloting, that scores marketing claims before consumer testing and reduces evaluation time and costs.',
      'Built a custom scoring model combining gradient boosting and NLP embeddings to predict claim strength, achieving 70%+ accuracy and replacing costly survey-based testing.',
      'Engineered a self-learning inference pipeline with cascading fallbacks, competitor analysis via web-scraped benchmarks, and client-specific custom databases.',
    ],
    tags: ['XGBoost', 'SentenceTransformers', 'Qdrant', 'FastAPI', 'NLP'],
    era: 'startup',
  },
  {
    // NEW as a project (was only listed as a publication)
    title: 'Facial Emotion Recognition for Ad Analytics',
    dates: 'Apr – Dec 2024',
    badge: 'IEEE Published',
    description: 'Real-time emotion analytics for video advertisements.',
    bullets: [
      'Designed a CNN model using TensorFlow and OpenCV to detect seven facial emotions, improving validation accuracy from ~63% to ~82%.',
      'Built a real-time emotion recognition system analyzing video ads frame-by-frame, generating reports with per-emotion counts and timestamps.',
    ],
    tags: ['TensorFlow', 'OpenCV', 'CNN', 'Computer Vision'],
    link: 'https://ieeexplore.ieee.org/document/11015145',
    era: 'undergrad',
  },
  {
    title: 'Adaptxt',
    dates: 'Sep 2024',
    description:
      'A versatile OCR and translation tool that processes images and PDF documents, using NLP to translate text into different languages and summarize documents in the language of your choice.',
    tags: ['Python', 'Tesseract', 'NLP', 'Streamlit'],
    link: 'https://adaptxt.streamlit.app/',
    era: 'undergrad',
  },
  {
    title: 'LSTM Based Stock Prediction',
    dates: 'Dec 2024',
    description:
      'Forecasts stock price movements using LSTM networks and real-time Yahoo Finance data. Users can log in, build a portfolio and track tickers, with news via news.api and a SQLite user database.',
    tags: ['Python', 'LSTM', 'SQL', 'Streamlit'],
    link: 'https://github.com/RahulJ15/Stock-Prediction',
    era: 'undergrad',
  },
  {
    title: 'American Sign Language',
    dates: 'Aug 2024',
    description:
      'A CNN that recognizes American Sign Language hand signs, trained on Sign Language MNIST and deployed for real-time prediction from a webcam feed.',
    tags: ['CNN', 'OpenCV', 'TensorFlow', 'Keras', 'MediaPipe'],
    link: 'https://github.com/RahulJ15/American-Sign-Language-',
    era: 'undergrad',
  },
  {
    title: 'Fruit Ninja Dupe',
    dates: 'Oct 2023',
    description:
      'A Pygame slicing game with selectable themes, fruit facts, and difficulty that scales with your score.',
    tags: ['Python', 'Pygame'],
    link: 'https://github.com/RahulJ15/fruitninja-dupe',
    era: 'undergrad',
  },
];

export type Publication = {
  venue: string;
  title: string;
  dates: string;
  status: string;
  description: string;
  links: { label: string; href: string }[];
  tags: string[];
};

export const publications: Publication[] = [
  {
    venue: 'IEEE ICCCSMD',
    title: 'Automating Video Frame Analysis for Emotion Recognition & Captioning in Real Time',
    dates: 'Dec 2024',
    status: 'Published · IEEE Xplore · ISBN 979-8-3315-0962-0',
    description:
      'An automated real-time FER system that detects emotions from video frames, generates captions, and identifies key emotional moments. Built on the Indian Spontaneous Expression Database (ISED) using CNN-RNN hybrids, attention mechanisms, and Bayesian Optimization, improving validation accuracy from ~63% to ~82%.',
    links: [
      { label: 'paper', href: 'https://ieeexplore.ieee.org/document/11015145' },
      { label: 'certificate', href: 'https://drive.google.com/drive/folders/1ipjmVZWEFkpC62afDSkTMXdz8dnh403I?usp=sharing' },
    ],
    tags: ['Deep Learning', 'Emotion Recognition', 'CNN-RNN', 'Computer Vision', 'Real-time Processing'],
  },
  {
    venue: 'ICETIGT',
    title: 'Building Smart Cities: Utilizing Data Science and AI for Better Energy Consumption and Management',
    dates: 'Sep 2024',
    status: 'Presented',
    description:
      'How data science, machine learning, and predictive analytics optimize energy generation, storage, and distribution in renewable systems, with analysis of consumption patterns for efficiency and sustainability.',
    links: [
      { label: 'paper', href: 'https://drive.google.com/file/d/1BpICuo6XaxBPIIiFhPtu1T1uTYdWIcN_/view?usp=drive_link' },
      { label: 'certificate', href: 'https://drive.google.com/file/d/1blOQItt_uVFtkLBQUBlndzbHMsNZJGou/view?usp=drive_link' },
    ],
    tags: ['Data Science', 'Smart Cities', 'Renewable Energy', 'Machine Learning', 'Sustainability'],
  },
  {
    venue: 'NMIMS MPSTME',
    title: 'Research Embedded Learning Poster Symposium — Adaptxt',
    dates: 'Mar 2024',
    status: 'Presented',
    description:
      'Adaptxt, a multilingual OCR application combining recognition, translation, and summarization across eight languages, achieving 75–90% accuracy depending on script complexity.',
    links: [{ label: 'poster', href: 'https://drive.google.com/drive/folders/1pYCfEqe0ymbhQF_4cq7CxoifVGnILhYb?usp=drive_link' }],
    tags: ['OCR', 'Multilingual Processing', 'Machine Learning', 'NLP', 'Document Processing'],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ['Python', 'SQL', 'C++', 'TypeScript'],
  'ML & Data': ['XGBoost', 'TensorFlow', 'SentenceTransformers', 'Transformers', 'CNNs', 'LSTM', 'ARIMA', 'KMeans', 'OpenCV', 'Qdrant'],
  'Tools & Platforms': ['FastAPI', 'React', 'Docker', 'Git/GitHub', 'Microsoft Azure', 'Power BI', 'Tableau', 'Streamlit', 'MySQL', 'Excel'],
};

export const magazine = {
  name: 'Jack of All',
  blurb: '12 monthly issues (2024–25) exploring technology, culture, and everyday life, written and designed by me.',
  /** each issue opens its pubhtml5 page; the full archive of posts lives on Instagram */
  instagram: 'https://www.instagram.com/stuff_byrahul/',
  handle: '@stuff_byrahul',
  issues: [
    { vol: 1, title: 'Pilot', date: 'Jun 2024', link: 'https://pubhtml5.com/lxldt/qsdl/', description: 'The inaugural issue — setting the tone for monthly deep dives into culture, technology, and human experience.' },
    { vol: 2, title: 'Nostalgia', date: 'Jul 2024', link: 'https://pubhtml5.com/lxldt/othk/', description: 'How nostalgia shapes our present and influences our future decisions.' },
    { vol: 3, title: 'Design', date: 'Aug 2024', link: 'https://pubhtml5.com/lxldt/tccu/', description: 'Design thinking, visual aesthetics, and the meeting of form and function.' },
    { vol: 4, title: 'Mumbai', date: 'Sep 2024', link: 'https://pubhtml5.com/lxldt/rtpa/', description: "A love letter to the city of dreams — its culture, hustle, and diversity." },
    { vol: 5, title: 'Places', date: 'Oct 2024', link: 'https://pubhtml5.com/lxldt/jdoq/', description: 'Spaces that shape us, and how geography influences identity and belonging.' },
    { vol: 6, title: 'Faith', date: 'Nov 2024', link: 'https://pubhtml5.com/lxldt/gcwr/', description: 'Belief, spirituality, and finding meaning amid uncertainty.' },
    { vol: 7, title: 'Mundane', date: 'Dec 2024', link: 'https://pubhtml5.com/lxldt/tidw/', description: 'Extraordinary beauty hidden in ordinary moments and daily routines.' },
    { vol: 8, title: 'Love', date: 'Jan 2025', link: 'https://pubhtml5.com/lxldt/jnah/', description: 'Love in all its forms — romantic, familial, platonic, and self-love.' },
    { vol: 9, title: 'Cinema', date: 'Feb 2025', link: 'https://pubhtml5.com/lxldt/arwc/', description: 'How film reflects society, shapes culture, and creates shared emotion.' },
    { vol: 10, title: 'Facade', date: 'Mar 2025', link: 'https://pubhtml5.com/lxldt/vtdb/', description: 'The masks we wear — identity, social media, and public vs. private selves.' },
    { vol: 11, title: 'Drafts', date: 'Apr 2025', link: 'https://pubhtml5.com/lxldt/hjdp/', description: 'The beauty of unfinished work and finding meaning in iteration.' },
    { vol: 12, title: 'AI', date: 'May 2025', link: 'https://pubhtml5.com/lxldt/nfkv/', description: 'How AI tools are reshaping creative processes, and the enduring value of human imagination.' },
  ],
};

// "I'm Feeling Lucky" bonus stage
export const talents = {
  tennis: {
    title: 'Club-level tennis',
    blurb: "Think you can out-rally me? Move with your mouse, finger or ← → keys, and click or press space to serve.",
  },
  superpowers: ['Club-level Tennis', 'Clear Communication', 'Brand Identity Design', 'Writing', 'Editorial Design', 'Publishing', 'Leadership'],
};

export const extras = [
  'Designed visual brand identities as a freelancer. Current clients: SushiMa and Cast in Amber.',
  'Completed the Landmark Forum program for personal development and leadership.', // NEW
];
