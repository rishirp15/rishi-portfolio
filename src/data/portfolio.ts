export type ProjectDomain = 'AI / LLM' | 'ML / Data' | 'Systems';

export interface ProjectEntry {
  id: string;
  title: string;
  domain: ProjectDomain;
  date: string;
  repoUrl: string;
  linkLabel: string;
  summary: string;
  highlights: string[];
  metrics: string[];
  stack: string[];
  pipeline: string[];
}

export interface SecondaryWorkItem {
  tag: string;
  title: string;
  detail: string;
  metrics: string[];
  url?: string;
}

export interface YouTubeTrack {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  topics: string[];
  snippet: string;
}

export const PROFILE = {
  fullName: 'Rishi Phadale',
  handle: 'rishirp15',
  role: 'AI/ML Engineer & Data Scientist',
  college: 'Vidyalankar Institute of Technology, Mumbai',
  degree: 'B.Tech Computer Engineering (2023 – Present)',
  cgpa: '9.91',
  location: 'Mumbai, India',
  email: 'rishirphadale1507@gmail.com',
  phone: '+91 9322326129',
  linkedin: 'https://www.linkedin.com/in/rishi-phadale-963164274/',
  github: 'https://github.com/rishirp15',
  youtube: 'https://www.youtube.com/@learnwithrishi15',
  youtubeHandle: '@learnwithrishi15',
  youtubeName: 'Learn with Rishi',
  bio: [
    "I'm a Computer Engineering student at VIT Mumbai (9.91 CGPA) focused on applied machine learning, RAG evaluation, and full-stack software.",
    'Previously an AI/ML Intern at Trinetrini Quantum, where I worked on ChromaDB retrieval pipelines and structured prompt evaluation. Outside of coursework and research, I explain ML, Python, and GenAI concepts on YouTube at Learn with Rishi.',
  ],
};

export const EXPERIENCE = [
  {
    role: 'AI/ML Intern',
    company: 'Trinetrini Quantum Private Limited',
    period: 'Mar 2026 – May 2026',
    points: [
      'Built RAG pipelines with dense embeddings, semantic search, and ChromaDB vector databases.',
      'Developed PECS-style LLM prompt evaluation workflows with dimension-wise scoring and written justifications.',
      'Curated, preprocessed, and audited datasets to improve downstream model reliability.',
    ],
    stack: ['Python', 'ChromaDB', 'RAG', 'LLM Evaluation'],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'sarvboli',
    title: 'SarvBoli',
    domain: 'AI / LLM',
    date: 'Nov 2026',
    repoUrl: 'https://github.com/esh22nika/final_year_project',
    linkLabel: 'GitHub',
    summary:
      'Multilingual text and voice tutoring platform for Hindi, Marathi, and Telugu with natural English code-mixing.',
    highlights: [
      'Fine-tuned Google MuRIL for token-level language identification, reaching 99.15% accuracy across 89,291 test positions.',
      'Implemented 5 persona-driven learning modes supporting both text and STT/TTS voice conversations.',
      'Added persistent learner memory in ChromaDB to recall past context and track progress across sessions.',
    ],
    metrics: ['99.15% token accuracy', '89,291 test positions', '4 languages'],
    stack: ['Next.js', 'Python', 'FastAPI', 'Google MuRIL', 'ChromaDB', 'STT / TTS'],
    pipeline: [
      'Audio / Text Input (Hindi, Marathi, Telugu + English)',
      'Speech-to-Text transcription + MuRIL token-level language ID (99.15%)',
      'ChromaDB semantic memory lookup for learner progress & context',
      'FastAPI persona response generation + TTS audio output',
    ],
  },
  {
    id: 'querymind-pro',
    title: 'QueryMind Pro',
    domain: 'AI / LLM',
    date: 'Feb 2026',
    repoUrl: 'https://github.com/rishirp15/querymind-pro',
    linkLabel: 'GitHub',
    summary:
      'English-to-SQL workspace powered by LLaMA 3.3 70B with schema context injection, validation, and ER diagram generation.',
    highlights: [
      'Prompted LLaMA 3.3 70B with live schema context injection and automated SQL self-correction loops.',
      'Added query optimization hints, statistical anomaly detection, and visual ER diagram synthesis.',
      'Built a multi-tab SQL editor with execution simulation and latency inspection.',
    ],
    metrics: ['LLaMA 3.3 70B', 'NL2SQL + ER Graphs'],
    stack: ['React', 'Vite', 'Express', 'LLaMA 3.3 70B', 'SQL'],
    pipeline: [
      'Natural-language analytical prompt + live database schema',
      'Schema context injection into LLaMA 3.3 70B prompt pipeline',
      'SQL generation + automated syntax & self-correction pass',
      'Simulated execution, anomaly scan, & visual ER graph output',
    ],
  },
  {
    id: 'mahacrop',
    title: 'MahaCrop',
    domain: 'ML / Data',
    date: 'Jan 2026',
    repoUrl: 'https://github.com/rishirp15',
    linkLabel: 'GitHub',
    summary:
      'Crop recommendation, market price forecasting, and fertilizer advisory system tailored for Maharashtra districts.',
    highlights: [
      'Trained a Soft Voting Ensemble (Random Forest, XGBoost, AdaBoost) reaching 99.32% accuracy across 22 crops.',
      'Combined soil NPK/climate predictions with district-level agronomic suitability rules.',
      'Built an XGBoost mandi price forecaster and fertilizer recommender served through a Flask API.',
    ],
    metrics: ['99.32% accuracy', '22 crop classes'],
    stack: ['Python', 'Flask', 'Scikit-learn', 'XGBoost', 'AdaBoost', 'Random Forest'],
    pipeline: [
      'Soil NPK, pH, climate parameters & Maharashtra district input',
      'Soft Voting Ensemble (Random Forest + XGBoost + AdaBoost -> 99.32%)',
      'District agronomic suitability filter & fertilizer dosage model',
      'XGBoost market price forecast served via Flask endpoints',
    ],
  },
];

export const SECONDARY_WORK: SecondaryWorkItem[] = [
  {
    tag: 'Research · RAG Reliability',
    title: 'ML for RAG Hallucination Detection',
    detail:
      'Classification pipeline on the RAGTruth benchmark extracting 22 features to flag unsupported LLM generations (SVM F1: 0.640, ROC-AUC: 0.776).',
    metrics: ['RAGTruth', '22 features', 'F1 0.640', 'AUC 0.776'],
  },
  {
    tag: 'Research & Writing',
    title: 'QueryMind Pro — Database Intelligence',
    detail:
      'Technical paper studying natural-language database interaction, NL2SQL translation, automated query validation, and schema-grounded analytics.',
    metrics: ['NL2SQL', 'Schema Grounding'],
  },
  {
    tag: 'Medium · Co-Author',
    title: 'A Nutshell Guide to Geo-Distributed Databases',
    detail:
      'Co-authored walkthrough of distributed replication, partitioning, and consistency trade-offs with peers and faculty at VIT Mumbai.',
    metrics: ['Distributed Systems', 'Replication'],
  },
  {
    tag: 'DevOps · Backend',
    title: 'Venue Resource Booking System',
    detail:
      'Spring Boot booking platform containerized and automated with Docker, Jenkins CI/CD pipelines, and Ansible.',
    metrics: ['Java', 'Spring Boot', 'Docker', 'Jenkins', 'Ansible'],
    url: 'https://github.com/rishirp15/venue-resource-booking-devops',
  },
  {
    tag: 'Big Data · PySpark',
    title: 'RetailIQ — PySpark Data Analytics',
    detail:
      'Distributed cleaning, customer segmentation, and RFM modeling on online retail transaction logs.',
    metrics: ['PySpark', 'Python', 'RFM'],
  },
];

export const SKILLS_MATRIX = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'C', 'SQL', 'TypeScript', 'JavaScript'],
  },
  {
    category: 'ML & GenAI',
    items: [
      'Scikit-learn',
      'TensorFlow',
      'XGBoost',
      'Pandas',
      'NumPy',
      'PySpark',
      'RAG',
      'LLMs',
      'ChromaDB',
      'Prompt Evaluation',
    ],
  },
  {
    category: 'Web & APIs',
    items: ['React', 'Next.js', 'Tailwind CSS', 'FastAPI', 'Flask', 'Express', 'Spring Boot'],
  },
  {
    category: 'Data & Infra',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Snowflake', 'Azure', 'AWS', 'Docker', 'Jenkins', 'Ansible', 'Power BI', 'Git'],
  },
];

export const CREDENTIALS = {
  education: [
    {
      degree: 'B.Tech in Computer Engineering',
      school: 'Vidyalankar Institute of Technology, Mumbai',
      period: '2023 – Present',
      score: '9.91 CGPA',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      school: 'Smt. C.H.M. College, Ulhasnagar',
      period: '2023',
      score: '88.83%',
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      school: 'Carmel Convent High School, Badlapur',
      period: '2021',
      score: '93.40%',
    },
  ],
  certifications: [
    {
      name: 'Data Analyst Bootcamp from Basics to Advanced',
      issuer: 'Udemy',
      date: 'Dec 2025',
      detail: 'Python, SQL, Statistics, EDA, Feature Engineering, GenAI, ETL, Snowflake, Power BI',
    },
    {
      name: 'Machine Learning using Python',
      issuer: 'L&T Skill Training Academy',
      date: 'Jun 2025',
      detail: 'Supervised & unsupervised learning, preprocessing, model evaluation',
    },
    {
      name: 'Java Programming',
      issuer: 'NPTEL',
      date: 'Verified',
      detail: 'Core object-oriented programming and Java fundamentals',
    },
    {
      name: 'Prompt Engineering',
      issuer: 'AWS',
      date: 'Verified',
      detail: 'Structured prompting patterns and LLM reliability workflows',
    },
    {
      name: 'NoSQL Databases',
      issuer: 'Infosys Springboard',
      date: 'Verified',
      detail: 'Document, key-value, and non-relational data modeling',
    },
    {
      name: 'Google Cloud Arcade',
      issuer: 'Google Cloud',
      date: 'Verified',
      detail: 'Hands-on cloud infrastructure, data, and AI labs',
    },
  ],
  achievements: [
    '2× Overall Department Topper (VIT Mumbai)',
    '4× Class Topper · Subject Topper in 4 subjects',
    'Top 10 — Hackfest Hackathon by CESA VIT (180+ teams)',
    'NSS Documentation Head & Volunteer (Shivprerna Foundation, Muskurate Raho, Project Mumbai)',
    'CSI VIT Creatives Core Member',
    'Technical Content Creator — Learn with Rishi (YouTube)',
  ],
};

export const YOUTUBE_TRACKS: YouTubeTrack[] = [
  {
    id: '01',
    title: 'AI & Machine Learning',
    subtitle: 'Intuition-first algorithms & evaluation',
    detail:
      'Breakdowns of supervised learning, ensemble voting, imbalanced metrics (ROC-AUC, F1), and end-to-end model workflows.',
    topics: ['Scikit-learn', 'XGBoost', 'ROC-AUC & F1', 'Feature Engineering'],
    snippet: 'ensemble = VotingClassifier([rf, xgb, ada], voting="soft")',
  },
  {
    id: '02',
    title: 'Data Science & Python',
    subtitle: 'From raw CSVs to clear analysis',
    detail:
      'Hands-on exploratory data analysis, Pandas/NumPy patterns, SQL querying, and practical statistical storytelling.',
    topics: ['Pandas', 'NumPy', 'SQL & EDA', 'Power BI'],
    snippet: 'df.groupby("segment").agg(rev=("amount", "sum"), orders=("id", "count"))',
  },
  {
    id: '03',
    title: 'GenAI, RAG & LLMs',
    subtitle: 'Reliable LLM workflows',
    detail:
      'Tutorials on dense embeddings, ChromaDB vector search, prompt evaluation, and detecting RAG hallucinations.',
    topics: ['RAG Pipelines', 'ChromaDB', 'Prompt Eval', 'LLaMA & MuRIL'],
    snippet: 'docs = vector_db.similarity_search(query, k=4)',
  },
  {
    id: '04',
    title: 'Programming & Projects',
    subtitle: 'Student engineering & builds',
    detail:
      'Project architectures, Python/Java/C fundamentals, hackathon workflows, and shipping full-stack ML apps.',
    topics: ['Python & Java', 'FastAPI / React', 'Hackathon Builds'],
    snippet: 'uvicorn app.main:app --reload',
  },
];
