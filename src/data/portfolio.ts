export interface MarqueeTile {
  id: string;
  tag: string;
  title: string;
  metric: string;
  subtitle: string;
  accent: string;
  codePreview?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectVisualPanel {
  badge: string;
  headline: string;
  detail: string;
  stat?: string;
  codeLines?: string[];
  pills?: string[];
  accentFrom: string;
  accentTo: string;
}

export interface ProjectItem {
  number: string;
  category: string;
  title: string;
  date: string;
  liveUrl: string;
  buttonLabel: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  col1Top: ProjectVisualPanel;
  col1Bottom: ProjectVisualPanel;
  col2Main: ProjectVisualPanel;
}

export interface YouTubeTrack {
  num: string;
  title: string;
  subtitle: string;
  detail: string;
  topics: string[];
  codeSnippet: string;
}

export const PROFILE = {
  fullName: 'Rishi Phadale',
  firstName: 'rishi',
  role: 'AI/ML Engineer & Data Scientist',
  email: 'rishirphadale1507@gmail.com',
  phone: '+91 9322326129',
  linkedin: 'https://www.linkedin.com/in/rishi-phadale-963164274/',
  github: 'https://github.com/rishirp15',
  youtube: 'https://www.youtube.com/@learnwithrishi15',
  youtubeHandle: '@learnwithrishi15',
  youtubeName: 'Learn with Rishi',
  college: 'Vidyalankar Institute of Technology, Mumbai',
  cgpa: '9.91',
  location: 'Maharashtra, India',
};

export const MARQUEE_ROW_1: MarqueeTile[] = [
  {
    id: 'm1',
    tag: 'NLP · Fine-Tuning',
    title: 'SarvBoli MuRIL',
    metric: '99.15%',
    subtitle: 'Token accuracy across 89,291 multilingual test positions',
    accent: 'from-[#B600A8]/30 via-[#7621B0]/20 to-transparent',
    codePreview: 'model = AutoModelForTokenClassification("google/muril-base-cased")',
  },
  {
    id: 'm2',
    tag: 'NL2SQL · LLM',
    title: 'QueryMind Pro',
    metric: 'LLaMA 3.3 70B',
    subtitle: 'Schema-injected English-to-SQL with ER diagram synthesis',
    accent: 'from-[#BE4C00]/30 via-[#7621B0]/20 to-transparent',
    codePreview: 'SELECT customer_id, SUM(total) FROM orders GROUP BY 1;',
  },
  {
    id: 'm3',
    tag: 'Ensemble ML',
    title: 'MahaCrop Advisory',
    metric: '99.32%',
    subtitle: 'Soft Voting Ensemble across 22 crop categories',
    accent: 'from-[#646973]/30 via-[#BBCCD7]/15 to-transparent',
    codePreview: 'VotingClassifier([rf, xgb, adaboost], voting="soft")',
  },
  {
    id: 'm4',
    tag: 'Internship · 2026',
    title: 'Trinetrini Quantum',
    metric: 'AI / ML',
    subtitle: 'Production RAG pipelines & PECS LLM prompt evaluation',
    accent: 'from-[#7621B0]/35 via-[#18011F]/40 to-transparent',
    codePreview: 'evaluate_prompt(context, response, dimensions=["faithfulness"])',
  },
  {
    id: 'm5',
    tag: 'Research',
    title: 'RAG Hallucination',
    metric: '0.776 AUC',
    subtitle: '22-feature SVM classifier evaluated on RAGTruth benchmark',
    accent: 'from-[#B600A8]/25 via-[#BE4C00]/20 to-transparent',
    codePreview: 'roc_auc_score(y_true, svm.decision_function(X_22)) -> 0.776',
  },
  {
    id: 'm6',
    tag: 'Academics',
    title: 'VIT Mumbai',
    metric: '9.91 CGPA',
    subtitle: '2× Overall Department Topper & 4× Class Topper',
    accent: 'from-[#BBCCD7]/25 via-[#646973]/20 to-transparent',
    codePreview: 'B.Tech Computer Engineering · 2023 – Present',
  },
  {
    id: 'm7',
    tag: 'YouTube Creator',
    title: 'Learn with Rishi',
    metric: 'AI & Code',
    subtitle: 'Teaching Machine Learning, Data Science & Python clearly',
    accent: 'from-[#BE4C00]/35 via-[#B600A8]/20 to-transparent',
    codePreview: 'youtube.com/@learnwithrishi15',
  },
  {
    id: 'm8',
    tag: 'Hackathon',
    title: 'Hackfest CESA VIT',
    metric: 'Top 10',
    subtitle: 'Ranked top 10 out of 180+ competing engineering teams',
    accent: 'from-[#7621B0]/30 via-[#BBCCD7]/15 to-transparent',
    codePreview: 'rank <= 10 / 180+ teams',
  },
  {
    id: 'm9',
    tag: 'Vector DB',
    title: 'Semantic Memory',
    metric: 'ChromaDB',
    subtitle: 'Persistent learner memory & dense embedding retrieval',
    accent: 'from-[#B600A8]/30 via-[#646973]/20 to-transparent',
    codePreview: 'collection.query(query_embeddings=[vec], n_results=5)',
  },
  {
    id: 'm10',
    tag: 'Big Data',
    title: 'RetailIQ Analytics',
    metric: 'PySpark',
    subtitle: 'RFM customer segmentation on online retail transactions',
    accent: 'from-[#646973]/30 via-[#7621B0]/20 to-transparent',
    codePreview: 'df.groupBy("CustomerID").agg(F.sum("Revenue"))',
  },
  {
    id: 'm11',
    tag: 'DevOps',
    title: 'Resource Booking',
    metric: 'CI / CD',
    subtitle: 'Spring Boot containerized with Docker, Jenkins & Ansible',
    accent: 'from-[#BE4C00]/25 via-[#646973]/20 to-transparent',
    codePreview: 'docker build -t venue-booking:latest .',
  },
];

export const MARQUEE_ROW_2: MarqueeTile[] = [
  {
    id: 'r1',
    tag: 'Core Stack',
    title: 'Python & TensorFlow',
    metric: 'ML Core',
    subtitle: 'Scikit-learn, XGBoost, Pandas, NumPy, Matplotlib',
    accent: 'from-[#7621B0]/30 via-[#B600A8]/20 to-transparent',
    codePreview: 'import torch, tensorflow as tf, xgboost as xgb',
  },
  {
    id: 'r2',
    tag: 'Frontend & UI',
    title: 'React & Next.js',
    metric: 'Full-Stack',
    subtitle: 'TypeScript, Tailwind CSS, Framer Motion, Flask, FastAPI',
    accent: 'from-[#BBCCD7]/25 via-[#646973]/20 to-transparent',
    codePreview: 'const pipeline = useRAGStream({ model: "llama-3.3-70b" })',
  },
  {
    id: 'r3',
    tag: 'Databases',
    title: 'SQL & Vector Stores',
    metric: 'Data Layer',
    subtitle: 'PostgreSQL, MySQL, SQLite, ChromaDB, Snowflake',
    accent: 'from-[#BE4C00]/30 via-[#7621B0]/20 to-transparent',
    codePreview: 'EXPLAIN ANALYZE SELECT * FROM schema_graph;',
  },
  {
    id: 'r4',
    tag: 'Multilingual AI',
    title: 'Indic Code-Mixing',
    metric: '4 Languages',
    subtitle: 'Hindi, Marathi, Telugu + English conversational tutoring',
    accent: 'from-[#B600A8]/35 via-[#18011F]/40 to-transparent',
    codePreview: 'langs = ["hi-en", "mr-en", "te-en", "en"]',
  },
  {
    id: 'r5',
    tag: 'Cloud & BI',
    title: 'Azure, AWS & Power BI',
    metric: 'Cloud + BI',
    subtitle: 'ETL pipelines, EDA, statistical storytelling & dashboards',
    accent: 'from-[#646973]/35 via-[#BBCCD7]/15 to-transparent',
    codePreview: 'az ml job create --file rag-eval-pipeline.yml',
  },
  {
    id: 'r6',
    tag: 'Certification',
    title: 'Data Analyst Bootcamp',
    metric: 'Udemy · 2025',
    subtitle: 'Python, SQL, EDA, Feature Engineering, ETL & GenAI',
    accent: 'from-[#7621B0]/30 via-[#BE4C00]/20 to-transparent',
    codePreview: 'EDA -> Feature Engineering -> Modeling -> BI',
  },
  {
    id: 'r7',
    tag: 'Certifications',
    title: 'NPTEL · AWS · L&T',
    metric: '6+ Verified',
    subtitle: 'Java NPTEL, AWS Prompt Engg, Infosys NoSQL, GCP Arcade',
    accent: 'from-[#B600A8]/25 via-[#646973]/25 to-transparent',
    codePreview: 'cross_val_score(estimator, X, y, cv=5)',
  },
  {
    id: 'r8',
    tag: 'Leadership',
    title: 'NSS & CSI VIT',
    metric: 'Community',
    subtitle: 'NSS Documentation Head & CSI VIT Creatives Core Member',
    accent: 'from-[#BBCCD7]/20 via-[#7621B0]/25 to-transparent',
    codePreview: 'Shivprerna · Muskurate Raho · Project Mumbai',
  },
  {
    id: 'r9',
    tag: 'Publication',
    title: 'Medium Co-Author',
    metric: 'Geo-DBs',
    subtitle: 'A Nutshell Guide to Geo-Distributed Databases (VIT Mumbai)',
    accent: 'from-[#BE4C00]/30 via-[#B600A8]/20 to-transparent',
    codePreview: 'consistency · replication · geo-partitioning',
  },
  {
    id: 'r10',
    tag: 'Evaluation',
    title: 'PECS Framework',
    metric: 'LLM Eval',
    subtitle: 'Dimension-wise prompt scoring & reliability benchmarking',
    accent: 'from-[#646973]/30 via-[#B600A8]/20 to-transparent',
    codePreview: 'score = {accuracy: 0.96, grounding: 0.94}',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'AI & Machine Learning',
    description:
      'Designing and training predictive ML pipelines — from feature engineering and imbalanced classification to high-accuracy ensemble systems using Scikit-learn, XGBoost, and TensorFlow.',
    tags: ['Python', 'Scikit-learn', 'XGBoost', 'TensorFlow', 'Model Evaluation'],
  },
  {
    number: '02',
    title: 'Generative AI & RAG',
    description:
      'Building retrieval-augmented generation workflows, ChromaDB vector search, PECS prompt evaluation systems, and fine-tuned multilingual transformers like Google MuRIL and LLaMA 3.3.',
    tags: ['RAG', 'LLMs', 'ChromaDB', 'Embeddings', 'Prompt Evaluation'],
  },
  {
    number: '03',
    title: 'Data Science & Analytics',
    description:
      'Turning raw datasets into clear insights through exploratory data analysis, anomaly detection, big-data PySpark transformations, and interactive dashboards with SQL and Power BI.',
    tags: ['Pandas', 'NumPy', 'PySpark', 'EDA', 'Power BI'],
  },
  {
    number: '04',
    title: 'Full-Stack AI Apps',
    description:
      'Shipping clean, responsive web applications that bring ML and LLM intelligence to real users — built with React, Next.js, TypeScript, Flask, FastAPI, Express, PostgreSQL, and MySQL.',
    tags: ['React', 'Next.js', 'FastAPI', 'Flask', 'PostgreSQL'],
  },
  {
    number: '05',
    title: 'Experience & Research',
    description:
      'AI/ML Intern at Trinetrini Quantum Pvt. Ltd. (Mar–May 2026) developing RAG & LLM evaluation pipelines, alongside experimental research on RAGTruth hallucination detection (0.776 ROC-AUC).',
    tags: ['Trinetrini Quantum', 'RAGTruth', 'SVM F1: 0.640', 'NL2SQL Research'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'Multilingual Conversational AI · Nov 2026',
    title: 'SarvBoli',
    date: 'Nov 2026',
    liveUrl: 'https://github.com/esh22nika/final_year_project',
    buttonLabel: 'View Code',
    summary:
      'Persona-driven multilingual text and voice platform for Hindi, Marathi, and Telugu with English code-mixing.',
    highlights: [
      'Fine-tuned Google MuRIL for token-level language identification achieving 99.15% accuracy across 89,291 test positions.',
      'Built 5 interactive learning modes supporting text and voice (STT/TTS) conversations in Hindi, Marathi, Telugu & English.',
      'Integrated ChromaDB semantic memory for persistent conversation recall and personalized learner progress tracking.',
    ],
    techStack: ['Next.js', 'Python', 'FastAPI', 'Google MuRIL', 'ChromaDB', 'STT / TTS'],
    col1Top: {
      badge: 'Model Benchmark',
      headline: '99.15% Token Accuracy',
      detail: 'Fine-tuned Google MuRIL evaluated across 89,291 code-mixed test positions.',
      stat: '89,291 tokens',
      accentFrom: '#18011F',
      accentTo: '#B600A8',
    },
    col1Bottom: {
      badge: 'Memory & Modes',
      headline: '5 Learning Personas',
      detail: 'Persistent conversations backed by ChromaDB semantic memory & learner progress tracking.',
      pills: ['Hindi', 'Marathi', 'Telugu', 'English Mix', 'ChromaDB'],
      accentFrom: '#12101A',
      accentTo: '#7621B0',
    },
    col2Main: {
      badge: 'Architecture · Next.js + FastAPI + STT/TTS',
      headline: 'Conversational Indian Language Engine',
      detail:
        'Real-time voice & text tutoring that identifies intra-sentence language switches, retrieves past learner context via vector search, and adapts persona feedback.',
      codeLines: [
        'POST /api/chat/voice-turn',
        '1. Whisper STT -> "Mujhe kal market jaana hai"',
        '2. MuRIL Token-ID -> [hi, hi, en, hi, hi]',
        '3. ChromaDB Recall -> learner_level: B1',
        '4. Persona Reply + TTS Audio Stream (240ms)',
      ],
      pills: ['Next.js', 'FastAPI', 'Google MuRIL', 'ChromaDB', 'STT / TTS'],
      accentFrom: '#18011F',
      accentTo: '#BE4C00',
    },
  },
  {
    number: '02',
    category: 'AI-Powered SQL Intelligence · Feb 2026',
    title: 'QueryMind Pro',
    date: 'Feb 2026',
    liveUrl: 'https://github.com/rishirp15/querymind-pro',
    buttonLabel: 'View Code',
    summary:
      'Real-time English-to-SQL intelligence platform powered by LLaMA 3.3 70B with schema context injection.',
    highlights: [
      'Integrated LLaMA 3.3 70B with custom prompt engineering, schema context injection, and automated SQL self-correction.',
      'Built automated query optimization suggestions, statistical anomaly detection, and visual ER diagram generation.',
      'Designed a multi-tab SQL workspace with real-time query execution simulation and performance insight dashboards.',
    ],
    techStack: ['React', 'Vite', 'Express', 'LLaMA 3.3 70B', 'SQL', 'ER Diagrams'],
    col1Top: {
      badge: 'LLM Engine',
      headline: 'LLaMA 3.3 70B NL2SQL',
      detail: 'Custom prompt engineering with live schema context injection & self-correction.',
      stat: 'Real-time SQL',
      accentFrom: '#14171F',
      accentTo: '#646973',
    },
    col1Bottom: {
      badge: 'Diagnostics',
      headline: 'Query Optimization & Anomalies',
      detail: 'Automated execution plan insights, anomaly detection, and visual ER diagram generation.',
      pills: ['ER Diagrams', 'Multi-Tab Editor', 'Anomaly Scan'],
      accentFrom: '#18011F',
      accentTo: '#7621B0',
    },
    col2Main: {
      badge: 'Platform Workflow · React + Vite + Express + SQL',
      headline: 'Natural Language to Verified SQL',
      detail:
        'Translates complex analytical questions into optimized SQL, visualizes table relationships automatically, and benchmarks query latency in a multi-tab workspace.',
      codeLines: [
        'INPUT > "Top 5 regions by Q4 revenue growth with anomaly flags"',
        'SCHEMA > customers ⋈ orders ⋈ regions (auto-injected)',
        'SQL > SELECT r.name, SUM(o.amount) AS rev,',
        '       Z_SCORE(SUM(o.amount)) OVER() AS anomaly_z',
        '       FROM orders o JOIN regions r ... LIMIT 5;',
      ],
      pills: ['LLaMA 3.3 70B', 'React', 'Express', 'PostgreSQL', 'ER Graph'],
      accentFrom: '#0F141A',
      accentTo: '#BBCCD7',
    },
  },
  {
    number: '03',
    category: 'Crop Intelligence & Advisory · Jan 2026',
    title: 'MahaCrop',
    date: 'Jan 2026',
    liveUrl: 'https://github.com/rishirp15',
    buttonLabel: 'GitHub',
    summary:
      'End-to-end Maharashtra crop intelligence platform with Soft Voting Ensemble and XGBoost market price forecasting.',
    highlights: [
      'Deployed a Soft Voting Ensemble (Random Forest, XGBoost, AdaBoost) achieving 99.32% accuracy across 22 crop categories.',
      'Created a hybrid recommendation engine combining soil & climate predictions with Maharashtra district-level suitability data.',
      'Built an XGBoost market price forecaster and fertilizer recommendation ensemble served via Flask.',
    ],
    techStack: ['Python', 'Flask', 'Scikit-learn', 'XGBoost', 'AdaBoost', 'Random Forest'],
    col1Top: {
      badge: 'Ensemble Accuracy',
      headline: '99.32% Across 22 Crops',
      detail: 'Soft Voting Ensemble combining Random Forest, XGBoost, and AdaBoost.',
      stat: '22 Categories',
      accentFrom: '#18011F',
      accentTo: '#BE4C00',
    },
    col1Bottom: {
      badge: 'Hybrid Engine',
      headline: 'Soil + District Suitability',
      detail: 'Blends NPK/climate predictions with district-level agronomic suitability & fertilizer plans.',
      pills: ['XGBoost Price', 'Fertilizer ML', 'Flask API'],
      accentFrom: '#141918',
      accentTo: '#646973',
    },
    col2Main: {
      badge: 'Pipeline · Flask + Scikit-Learn + XGBoost',
      headline: 'Data-Driven Agricultural Decision Support',
      detail:
        'Takes soil nutrients (N, P, K, pH) and regional weather signals to recommend optimal crops, forecast mandi prices, and tailor fertilizer dosages.',
      codeLines: [
        'SOIL INPUT > N: 85, P: 42, K: 40, pH: 6.5, District: Nashik',
        'ENSEMBLE   > RF (0.99) + XGB (0.99) + AdaBoost (0.98)',
        'TOP CROP   > Grapes / Pomegranate (99.32% confidence)',
        'FORECAST   > XGBoost Price Trend: +11.4% next 30d',
        'ADVISORY   > Balanced NPK + drip schedule generated',
      ],
      pills: ['Python', 'Flask', 'Scikit-Learn', 'XGBoost', 'AdaBoost'],
      accentFrom: '#18011F',
      accentTo: '#B600A8',
    },
  },
];

export const YOUTUBE_TRACKS: YouTubeTrack[] = [
  {
    num: '01',
    title: 'AI & Machine Learning',
    subtitle: 'Intuition-first ML algorithms & evaluation',
    detail:
      'Visual breakdowns of supervised & unsupervised learning, ensemble voting, imbalanced metrics, and end-to-end model workflows.',
    topics: ['Scikit-learn', 'XGBoost', 'ROC-AUC & F1', 'Feature Engineering'],
    codeSnippet: 'ensemble = VotingClassifier([rf, xgb, ada], voting="soft")',
  },
  {
    num: '02',
    title: 'Data Science & Python',
    subtitle: 'From messy CSVs to clear insights',
    detail:
      'Hands-on exploratory data analysis, Pandas/NumPy mastery, SQL querying, and turning statistical patterns into compelling visuals.',
    topics: ['Pandas', 'NumPy', 'SQL & EDA', 'Power BI'],
    codeSnippet: 'df.groupby("segment").agg(rev=("amount", "sum"), orders=("id", "count"))',
  },
  {
    num: '03',
    title: 'GenAI, RAG & LLMs',
    subtitle: 'Building reliable LLM applications',
    detail:
      'Practical tutorials on embeddings, ChromaDB vector search, prompt engineering, hallucination detection, and evaluation pipelines.',
    topics: ['RAG Pipelines', 'ChromaDB', 'Prompt Eval', 'LLaMA & MuRIL'],
    codeSnippet: 'docs = vector_db.similarity_search(query, k=4) # Grounded context',
  },
  {
    num: '04',
    title: 'Programming & Projects',
    subtitle: 'Student engineering & system builds',
    detail:
      'Step-by-step project architectures, Python/Java/C fundamentals, hackathon build strategies, and deploying full-stack AI apps.',
    topics: ['Python & Java', 'FastAPI / React', 'Hackathon Tips', 'Clean Code'],
    codeSnippet: 'uvicorn app.main:app --reload # Ship real projects',
  },
];

export const SECONDARY_WORK = [
  {
    tag: 'Research in Progress · RAG Reliability',
    title: 'ML for RAG Hallucination Detection',
    detail:
      'Experimental classification pipeline on the RAGTruth benchmark extracting 22 features to detect unsupported LLM generations (SVM F1: 0.640, ROC-AUC: 0.776).',
    metrics: ['RAGTruth', '22 Features', 'SVM F1: 0.640', 'ROC-AUC: 0.776'],
  },
  {
    tag: 'Academic Research & Writing',
    title: 'QueryMind Pro — Database Intelligence',
    detail:
      'Research prepared on natural-language database interaction, NL2SQL translation, automated query validation, and database-aware analytics.',
    metrics: ['NL2SQL', 'Query Validation', 'Schema Context'],
  },
  {
    tag: 'Medium Publication · VIT Mumbai',
    title: 'A Nutshell Guide to Geo-Distributed Databases',
    detail:
      'Co-authored technical guide exploring distributed replication, partitioning, and consistency trade-offs with VIT Mumbai peers & faculty.',
    metrics: ['Distributed Systems', 'Geo-Replication', 'Co-Authored'],
  },
  {
    tag: 'DevOps · Full-Stack',
    title: 'Venue Resource Booking System',
    detail:
      'Spring Boot booking platform containerized and automated with Docker, Jenkins CI/CD pipelines, and Ansible.',
    metrics: ['Java', 'Spring Boot', 'Docker', 'Jenkins', 'Ansible'],
    url: 'https://github.com/rishirp15/venue-resource-booking-devops',
  },
  {
    tag: 'Big Data Analytics',
    title: 'RetailIQ — PySpark Data Analytics',
    detail:
      'Large-scale analysis of online retail transactions focused on distributed cleaning, customer segmentation, and RFM modeling.',
    metrics: ['PySpark', 'Python', 'RFM Analysis', 'Data Cleaning'],
  },
];

export const CREDENTIALS = {
  experience: [
    {
      role: 'AI/ML Intern',
      company: 'Trinetrini Quantum Private Limited',
      period: 'March 2026 – May 2026',
      points: [
        'Built RAG pipelines with dense embeddings, semantic search, and ChromaDB vector databases.',
        'Developed AI-powered prompt evaluation systems (PECS-style dimension-wise scoring & written justification) using LLMs.',
        'Executed dataset curation, preprocessing, and quality analysis to boost AI application reliability.',
      ],
    },
  ],
  skillsMatrix: [
    {
      category: 'Programming Languages',
      items: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'AI, Data Science & ML',
      items: [
        'Scikit-learn',
        'TensorFlow',
        'XGBoost',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'PySpark',
        'RAG',
        'LLMs',
        'ChromaDB',
        'Prompt Engineering',
      ],
    },
    {
      category: 'Web & Backend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Flask', 'FastAPI', 'Express', 'Spring Boot', 'HTML/CSS'],
    },
    {
      category: 'Databases, Cloud & DevOps',
      items: ['PostgreSQL', 'MySQL', 'SQLite', 'Snowflake', 'Azure', 'AWS', 'Docker', 'Jenkins', 'Ansible', 'Power BI', 'Git'],
    },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Engineering',
      school: 'Vidyalankar Institute of Technology, Mumbai',
      period: '2023 – Present',
      score: 'CGPA: 9.91',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      school: 'Smt. Chandibai Himathmal Mansukhani College, Ulhasnagar',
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
      detail: 'Python, SQL, Statistics, EDA, Feature Engineering, Generative AI, ETL, Snowflake, Excel, Power BI',
    },
    {
      name: 'Machine Learning using Python',
      issuer: 'L&T Skill Training Academy',
      date: 'Jun 2025',
      detail: 'Supervised & Unsupervised learning, Data Preprocessing, Model Evaluation',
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
    '4× Class Topper',
    'Academic Subject Topper in 4 Subjects',
    'Top 10 — Hackfest Hackathon by CESA VIT (180+ teams)',
    'NSS Documentation Head & Volunteer (Shivprerna Foundation, Muskurate Raho, Project Mumbai)',
    'Technical Content Creator — Learn with Rishi (YouTube)',
    'CSI VIT Creatives Core Member',
    'Co-author on Medium — Geo-Distributed Databases',
  ],
};
