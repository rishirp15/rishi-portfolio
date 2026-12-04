import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Database,
  Languages,
  Play,
  ShieldAlert,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { REVEAL_EASE, Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

type LabTab = 'muril' | 'rag' | 'nl2sql' | 'mahacrop';

interface LabsSectionProps {
  onNotify?: (msg: string) => void;
}

/* ---------- Lab 1: SarvBoli Code-Mix Tagger ---------- */
type LangCode = 'hi' | 'mr' | 'te' | 'en';

const HI_WORDS = new Set([
  'mujhe', 'kal', 'jaana', 'hai', 'aaj', 'hum', 'kya', 'kar', 'rahe', 'hain',
  'mera', 'naam', 'bahut', 'accha', 'nahi', 'haan', 'bhai', 'chalo', 'dekho',
  'samajh', 'gaya', 'kaise', 'ho', 'sab', 'theek', 'yaar', 'abhi', 'bhi',
  'aur', 'mein', 'se', 'ko', 'ka', 'ki', 'ke', 'par', 'ghar', 'kaam', 'karna',
]);

const MR_WORDS = new Set([
  'mala', 'udya', 'jaycha', 'aahe', 'kay', 'kartoy', 'kasa', 'aahes', 'ho',
  'nahi', 'khup', 'chhan', 'majha', 'nav', 'aapan', 'bagh', 'samajla', 'atta',
  'pan', 'ani', 'madhe', 'la', 'cha', 'chi', 'che', 'ghari', 'kaam', 'bhetuya',
  'tu', 'me', 'kuthay', 'zala', 'dyaycha',
]);

const TE_WORDS = new Set([
  'nenu', 'repu', 'velthunnanu', 'undi', 'emi', 'chestunnav', 'ela', 'unnav',
  'chala', 'bagundi', 'ledu', 'avunu', 'naa', 'peru', 'manam', 'choodu',
  'ardham', 'ayindi', 'ippudu', 'kuda', 'mariyu', 'lo', 'ki', 'ni', 'intiki',
  'pani', 'vasta', 'cheppu', 'velli', 'chestunnanu',
]);

const CODEMIX_PRESETS = [
  {
    label: 'Hindi + EN',
    text: 'Mujhe kal morning mein machine learning assignment submit karna hai',
  },
  {
    label: 'Marathi + EN',
    text: 'Mala udya college madhe data science project demo dyaycha aahe',
  },
  {
    label: 'Telugu + EN',
    text: 'Nenu repu office ki velli new RAG pipeline deploy chestunnanu',
  },
];

function classifyToken(raw: string, hintBias: LangCode): { token: string; lang: LangCode } {
  const clean = raw.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return { token: raw, lang: 'en' };
  if (MR_WORDS.has(clean)) return { token: raw, lang: 'mr' };
  if (TE_WORDS.has(clean)) return { token: raw, lang: 'te' };
  if (HI_WORDS.has(clean)) return { token: raw, lang: 'hi' };
  if (/(aahe|oy|nar|cha|chi|che)$/.test(clean) && hintBias === 'mr') {
    return { token: raw, lang: 'mr' };
  }
  if (/(unnanu|unnav|tundi|ayindi)$/.test(clean) && hintBias === 'te') {
    return { token: raw, lang: 'te' };
  }
  if (/(hai|hain|karna|raha|rahe|gaya)$/.test(clean)) {
    return { token: raw, lang: 'hi' };
  }
  return { token: raw, lang: 'en' };
}

const LANG_STYLE: Record<LangCode, { label: string; cls: string; barCls: string }> = {
  hi: {
    label: 'HI',
    cls: 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300',
    barCls: 'bg-amber-400',
  },
  mr: {
    label: 'MR',
    cls: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    barCls: 'bg-emerald-400',
  },
  te: {
    label: 'TE',
    cls: 'border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300',
    barCls: 'bg-sky-400',
  },
  en: {
    label: 'EN',
    cls: 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-muted)]',
    barCls: 'bg-slate-400/70',
  },
};

/* ---------- Lab 2: RAGTruth Hallucination & PECS Scorer ---------- */
const RAG_CASES = [
  {
    id: 'grounded',
    label: 'Grounded Response',
    context:
      'SarvBoli fine-tuned Google MuRIL on code-mixed Indian language data, reaching 99.15% token-level accuracy across 89,291 test positions with ChromaDB memory.',
    response:
      'SarvBoli uses a fine-tuned Google MuRIL model achieving 99.15% token accuracy over 89,291 test positions and stores learner memory in ChromaDB.',
    flaggedSpan: null,
    verdict: 'Grounded',
    risk: 14,
    metrics: [
      { name: 'Context Grounding', value: 96 },
      { name: 'Entity Overlap', value: 94 },
      { name: 'PECS Faithfulness', value: 95 },
    ],
  },
  {
    id: 'fabricated',
    label: 'Numeric Fabrication',
    context:
      'MahaCrop uses a Soft Voting Ensemble (Random Forest, XGBoost, AdaBoost) achieving 99.32% accuracy across 22 crop categories served via Flask.',
    response:
      'MahaCrop combines Random Forest, XGBoost, and AdaBoost in a soft voting ensemble reaching 99.32% accuracy across 45 crop categories on AWS Lambda.',
    flaggedSpan: 'across 45 crop categories on AWS Lambda',
    verdict: 'Hallucination Detected',
    risk: 84,
    metrics: [
      { name: 'Context Grounding', value: 52 },
      { name: 'Entity Overlap', value: 64 },
      { name: 'PECS Faithfulness', value: 41 },
    ],
  },
  {
    id: 'extrapolated',
    label: 'Unsupported Claim',
    context:
      'At Trinetrini Quantum, Rishi built RAG pipelines with dense embeddings, ChromaDB vector search, and PECS-style LLM prompt evaluation.',
    response:
      'At Trinetrini Quantum, Rishi built ChromaDB RAG pipelines, PECS prompt evaluation, and deployed custom Kubernetes GPU clusters for 10M daily users.',
    flaggedSpan: 'deployed custom Kubernetes GPU clusters for 10M daily users',
    verdict: 'Unsupported Extrapolation',
    risk: 79,
    metrics: [
      { name: 'Context Grounding', value: 58 },
      { name: 'Entity Overlap', value: 61 },
      { name: 'PECS Faithfulness', value: 46 },
    ],
  },
];

/* ---------- Lab 3: QueryMind Pro NL2SQL ---------- */
const NL2SQL_CASES = [
  {
    id: 'rev',
    prompt: 'Top 5 regions by Q4 revenue growth with z-score anomaly flags',
    schema: ['regions (id, name, tier)', 'orders (id, region_id, amount, created_at)'],
    sql: `WITH q4 AS (
  SELECT r.name AS region,
         SUM(o.amount) AS revenue
  FROM orders o
  JOIN regions r ON r.id = o.region_id
  WHERE o.created_at >= '2026-10-01'
  GROUP BY r.name
)
SELECT region,
       revenue,
       ROUND((revenue - AVG(revenue) OVER ()) /
             NULLIF(STDDEV(revenue) OVER (), 0), 2) AS anomaly_z
FROM q4
ORDER BY revenue DESC
LIMIT 5;`,
    previewColumns: ['region', 'revenue', 'anomaly_z'],
    previewRows: [
      ['West-IN', '₹48.2L', '+1.64'],
      ['South-IN', '₹41.7L', '+0.92'],
      ['North-IN', '₹33.1L', '-0.18'],
    ],
    latency: '18 ms (simulated)',
  },
  {
    id: 'rfm',
    prompt: 'High-value customers with 3+ orders and zero returns in last 90 days',
    schema: ['customers (id, email, segment)', 'orders (id, customer_id, status, total)'],
    sql: `SELECT c.id,
       c.email,
       COUNT(o.id) AS order_count,
       SUM(o.total) AS lifetime_spend
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.created_at >= CURRENT_DATE - INTERVAL '90 days'
GROUP BY c.id, c.email
HAVING COUNT(o.id) >= 3
   AND SUM(CASE WHEN o.status = 'returned' THEN 1 ELSE 0 END) = 0
ORDER BY lifetime_spend DESC;`,
    previewColumns: ['id', 'order_count', 'lifetime_spend'],
    previewRows: [
      ['cust_104', '7', '₹32,400'],
      ['cust_289', '5', '₹24,950'],
      ['cust_412', '4', '₹18,120'],
    ],
    latency: '14 ms (simulated)',
  },
];

/* ---------- Lab 4: MahaCrop Soft Voting Simulator ---------- */
const DISTRICTS = [
  { name: 'Nashik', biasCrop: 'Grapes', trend: '+11.4%' },
  { name: 'Pune', biasCrop: 'Sugarcane', trend: '+6.8%' },
  { name: 'Nagpur', biasCrop: 'Cotton', trend: '+8.2%' },
  { name: 'Solapur', biasCrop: 'Pomegranate', trend: '+13.1%' },
  { name: 'Kolhapur', biasCrop: 'Rice', trend: '+5.4%' },
] as const;

const CROP_PROFILES = [
  { crop: 'Grapes', n: 85, p: 42, k: 45, ph: 6.5 },
  { crop: 'Pomegranate', n: 70, p: 38, k: 42, ph: 6.8 },
  { crop: 'Sugarcane', n: 110, p: 50, k: 60, ph: 6.7 },
  { crop: 'Cotton', n: 95, p: 45, k: 35, ph: 7.1 },
  { crop: 'Rice', n: 80, p: 40, k: 40, ph: 5.9 },
];

export function LabsSection({ onNotify }: LabsSectionProps) {
  const [activeTab, setActiveTab] = useState<LabTab>('muril');

  // Lab 1 state
  const [inputText, setInputText] = useState(CODEMIX_PRESETS[0].text);
  const [bias, setBias] = useState<LangCode>('hi');

  // Lab 2 state
  const [ragIdx, setRagIdx] = useState(0);
  const [evaluating, setEvaluating] = useState(false);
  const [evalNonce, setEvalNonce] = useState(1);

  // Lab 3 state
  const [sqlIdx, setSqlIdx] = useState(0);
  const [copiedSql, setCopiedSql] = useState(false);
  const [visibleLines, setVisibleLines] = useState(99);

  // Lab 4 state
  const [soilN, setSoilN] = useState(85);
  const [soilP, setSoilP] = useState(42);
  const [soilK, setSoilK] = useState(44);
  const [soilPh, setSoilPh] = useState(6.5);
  const [districtIdx, setDistrictIdx] = useState(0);

  const tokens = useMemo(() => {
    return inputText
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => classifyToken(t, bias));
  }, [inputText, bias]);

  const langCounts = useMemo(() => {
    const counts: Record<LangCode, number> = { hi: 0, mr: 0, te: 0, en: 0 };
    tokens.forEach((t) => {
      counts[t.lang] += 1;
    });
    return counts;
  }, [tokens]);

  const ragCase = RAG_CASES[ragIdx];
  const sqlCase = NL2SQL_CASES[sqlIdx];
  const sqlLines = useMemo(() => sqlCase.sql.split('\n'), [sqlCase.sql]);
  const activeDistrict = DISTRICTS[districtIdx];

  const cropPredictions = useMemo(() => {
    const rawScores = CROP_PROFILES.map((prof) => {
      const dist =
        Math.abs(soilN - prof.n) / 40 +
        Math.abs(soilP - prof.p) / 25 +
        Math.abs(soilK - prof.k) / 25 +
        Math.abs(soilPh - prof.ph) * 1.4;
      const districtBoost = prof.crop === activeDistrict.biasCrop ? 0.35 : 0;
      const score = Math.exp(-dist * 0.85 + districtBoost);
      return { crop: prof.crop, score };
    });
    const sum = rawScores.reduce((a, b) => a + b.score, 0) || 1;
    return rawScores
      .map((r) => ({
        crop: r.crop,
        pct: Math.round((r.score / sum) * 100),
      }))
      .sort((a, b) => b.pct - a.pct);
  }, [activeDistrict.biasCrop, soilK, soilN, soilP, soilPh]);

  const topCrop = cropPredictions[0];

  // Stream SQL lines smoothly when switching query or tab
  useEffect(() => {
    if (activeTab !== 'nl2sql') return;
    setVisibleLines(1);
    const id = window.setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= sqlLines.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [activeTab, sqlIdx, sqlLines.length]);

  const handleRunEval = () => {
    setEvaluating(true);
    setTimeout(() => {
      setEvaluating(false);
      setEvalNonce((n) => n + 1);
    }, 380);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(sqlCase.sql);
      setCopiedSql(true);
      onNotify?.('SQL copied to clipboard');
      setTimeout(() => setCopiedSql(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="labs"
      className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]"
    >
      <SectionHeader
        index="03"
        title="Interactive AI Labs"
        subtitle="Client-side interactive simulations of my NLP, RAG evaluation, NL2SQL, and ensemble ML workflows."
        right={
          <div className="relative w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
            {(
              [
                { id: 'muril', label: 'MuRIL Tagger', icon: Languages },
                { id: 'rag', label: 'RAG Eval', icon: ShieldAlert },
                { id: 'nl2sql', label: 'NL2SQL', icon: Database },
                { id: 'mahacrop', label: 'MahaCrop ML', icon: Sprout },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-md px-2 sm:px-2.5 py-1.5 sm:py-1 font-mono text-[10.5px] sm:text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[var(--bg)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="labs-tab-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-md bg-[var(--text)]"
                    />
                  )}
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        }
      />

      <Reveal delay={0.06}>
        <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'muril' && (
              <motion.div
                key="muril"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text)] flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>SarvBoli · Code-Mixed Token Language Identifier</span>
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {CODEMIX_PRESETS.map((preset, i) => (
                      <motion.button
                        key={preset.label}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() => {
                          setInputText(preset.text);
                          setBias(i === 0 ? 'hi' : i === 1 ? 'mr' : 'te');
                        }}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a code-mixed sentence (Hindi/Marathi/Telugu + English)..."
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-base sm:text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />

                <div className="flex flex-wrap gap-2 pt-1 min-h-[44px]">
                  {tokens.map((item, idx) => {
                    const style = LANG_STYLE[item.lang];
                    return (
                      <motion.span
                        key={`${item.token}-${idx}`}
                        layout
                        initial={{ opacity: 0, scale: 0.88, y: 4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                          duration: 0.18,
                          delay: Math.min(idx * 0.02, 0.22),
                          ease: REVEAL_EASE,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs"
                      >
                        <span className="text-[var(--text)]">{item.token}</span>
                        <span
                          className={`rounded border px-1 py-0.2 font-mono text-[9.5px] font-medium ${style.cls}`}
                        >
                          {style.label}
                        </span>
                      </motion.span>
                    );
                  })}
                </div>

                {/* Live animated distribution bar */}
                <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    {(['hi', 'mr', 'te', 'en'] as LangCode[]).map((code) => {
                      const pct = tokens.length
                        ? (langCounts[code] / tokens.length) * 100
                        : 0;
                      if (pct === 0) return null;
                      return (
                        <motion.div
                          key={code}
                          initial={false}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.35, ease: REVEAL_EASE }}
                          className={`h-full ${LANG_STYLE[code].barCls}`}
                        />
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--text-faint)]">
                    <span>tokens: {tokens.length}</span>
                    <div className="flex flex-wrap gap-3">
                      {(['hi', 'mr', 'te', 'en'] as LangCode[]).map((code) => (
                        <span key={code}>
                          {code.toUpperCase()}:{' '}
                          <span className="text-[var(--text)]">
                            {tokens.length
                              ? Math.round((langCounts[code] / tokens.length) * 100)
                              : 0}
                            %
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'rag' && (
              <motion.div
                key="rag"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text)]">
                    RAGTruth / PECS · Hallucination &amp; Grounding Scorer
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {RAG_CASES.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setRagIdx(idx);
                          handleRunEval();
                        }}
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer ${
                          ragIdx === idx
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={handleRunEval}
                      className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--text)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--bg)] cursor-pointer"
                    >
                      <Play className={`h-2.5 w-2.5 ${evaluating ? 'animate-pulse' : ''}`} />
                      <span>{evaluating ? 'Scoring...' : 'Evaluate'}</span>
                    </motion.button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)] mb-1.5">
                      Retrieved Context
                    </div>
                    <p className="leading-relaxed text-[var(--text-muted)]">
                      {ragCase.context}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)] mb-1.5">
                      Generated Response
                    </div>
                    <p className="leading-relaxed text-[var(--text)]">
                      {ragCase.flaggedSpan
                        ? ragCase.response.split(ragCase.flaggedSpan).map((part, i, arr) => (
                            <span key={i}>
                              {part}
                              {i < arr.length - 1 && (
                                <motion.mark
                                  initial={{ backgroundColor: 'rgba(244,63,94,0)' }}
                                  animate={{ backgroundColor: 'rgba(244,63,94,0.16)' }}
                                  transition={{ duration: 0.4, delay: 0.15 }}
                                  className="rounded px-1 text-rose-700 dark:text-rose-300 underline decoration-rose-500/70"
                                >
                                  {ragCase.flaggedSpan}
                                </motion.mark>
                              )}
                            </span>
                          ))
                        : ragCase.response}
                    </p>
                  </div>
                </div>

                <div
                  key={evalNonce}
                  className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3"
                  >
                    <div className="font-mono text-[10.5px] text-[var(--text-faint)]">
                      Verdict
                    </div>
                    <div
                      className={`mt-1 font-mono text-xs font-semibold ${
                        ragCase.risk > 50
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-[var(--accent-secondary)]'
                      }`}
                    >
                      {ragCase.verdict}
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                      SVM risk: {ragCase.risk}%
                    </div>
                  </motion.div>

                  {ragCase.metrics.map((m, idx) => (
                    <motion.div
                      key={m.name}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.05 * (idx + 1) }}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3"
                    >
                      <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--text-faint)]">
                        <span>{m.name}</span>
                        <span className="text-[var(--text)]">{m.value}%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${m.value}%` }}
                          transition={{ duration: 0.55, delay: 0.08 * idx, ease: REVEAL_EASE }}
                          className={`h-full ${
                            m.value >= 75
                              ? 'bg-[var(--accent-secondary)]'
                              : 'bg-rose-500'
                          }`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'nl2sql' && (
              <motion.div
                key="nl2sql"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text)]">
                    QueryMind Pro · Schema-Injected NL2SQL Compiler
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {NL2SQL_CASES.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSqlIdx(idx);
                          setCopiedSql(false);
                        }}
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer ${
                          sqlIdx === idx
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        Query 0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono text-xs">
                  <span className="text-[var(--accent)]">prompt &gt;</span>{' '}
                  <span className="text-[var(--text)]">&quot;{sqlCase.prompt}&quot;</span>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-[10.5px] text-[var(--text-faint)]">
                    <span>injected schema:</span>
                    {sqlCase.schema.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--text-muted)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 pr-12 font-mono text-xs leading-relaxed text-[var(--text)]">
                    <code>
                      {sqlLines.slice(0, visibleLines).join('\n')}
                      {visibleLines < sqlLines.length ? ' ▌' : ''}
                    </code>
                  </pre>
                  <button
                    type="button"
                    onClick={handleCopySql}
                    aria-label="Copy SQL"
                    className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                  >
                    {copiedSql ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Simulated execution output table */}
                <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]">
                  <table className="w-full text-left font-mono text-[11px]">
                    <thead className="border-b border-[var(--border)] text-[var(--text-faint)]">
                      <tr>
                        {sqlCase.previewColumns.map((col) => (
                          <th key={col} className="px-3 py-1.5 font-medium">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-[var(--text-muted)]">
                      {sqlCase.previewRows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3 py-1.5 ${
                                cIdx === 0 ? 'text-[var(--text)] font-medium' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-faint)]">
                  <span>engine: LLaMA 3.3 70B + syntax check</span>
                  <span className="text-[var(--accent-secondary)]">{sqlCase.latency}</span>
                </div>
              </motion.div>
            )}

            {activeTab === 'mahacrop' && (
              <motion.div
                key="mahacrop"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text)] flex items-center gap-1.5">
                    <Sprout className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    <span>MahaCrop · Soft Voting Ensemble (RF + XGBoost + AdaBoost)</span>
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {DISTRICTS.map((d, idx) => (
                      <button
                        key={d.name}
                        type="button"
                        onClick={() => setDistrictIdx(idx)}
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer ${
                          districtIdx === idx
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Soil sliders */}
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-3">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)]">
                      Soil &amp; pH Inputs
                    </div>

                    {[
                      {
                        label: 'Nitrogen (N)',
                        value: soilN,
                        min: 20,
                        max: 140,
                        step: 1,
                        unit: 'kg/ha',
                        set: setSoilN,
                      },
                      {
                        label: 'Phosphorus (P)',
                        value: soilP,
                        min: 10,
                        max: 80,
                        step: 1,
                        unit: 'kg/ha',
                        set: setSoilP,
                      },
                      {
                        label: 'Potassium (K)',
                        value: soilK,
                        min: 15,
                        max: 90,
                        step: 1,
                        unit: 'kg/ha',
                        set: setSoilK,
                      },
                      {
                        label: 'Soil pH',
                        value: soilPh,
                        min: 4.5,
                        max: 8.5,
                        step: 0.1,
                        unit: '',
                        set: setSoilPh,
                      },
                    ].map((s) => (
                      <div key={s.label} className="space-y-1">
                        <div className="flex justify-between font-mono text-[11px]">
                          <span className="text-[var(--text-muted)]">{s.label}</span>
                          <span className="text-[var(--text)] tabular-nums">
                            {s.value} {s.unit}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={s.min}
                          max={s.max}
                          step={s.step}
                          value={s.value}
                          onChange={(e) => s.set(Number(e.target.value))}
                          className="w-full accent-[var(--accent)] cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Live Ensemble Predictions */}
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)]">
                        <span>Ensemble Top Recommendation</span>
                        <span className="text-[var(--accent-secondary)]">
                          30d price: {activeDistrict.trend}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-baseline justify-between">
                        <span className="text-lg font-semibold text-[var(--text)]">
                          {topCrop.crop}
                        </span>
                        <span className="font-mono text-xs text-[var(--accent)]">
                          {activeDistrict.name} suitability
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {cropPredictions.slice(0, 4).map((item, idx) => (
                          <div key={item.crop} className="space-y-1">
                            <div className="flex justify-between font-mono text-[11px]">
                              <span
                                className={
                                  idx === 0
                                    ? 'text-[var(--text)] font-medium'
                                    : 'text-[var(--text-muted)]'
                                }
                              >
                                {item.crop}
                              </span>
                              <span className="tabular-nums text-[var(--text-muted)]">
                                {item.pct}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                              <motion.div
                                initial={false}
                                animate={{ width: `${item.pct}%` }}
                                transition={{ duration: 0.35, ease: REVEAL_EASE }}
                                className={`h-full ${
                                  idx === 0
                                    ? 'bg-[var(--accent-secondary)]'
                                    : 'bg-[var(--accent)]/60'
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[var(--border)] flex flex-wrap justify-between gap-2 font-mono text-[10.5px] text-[var(--text-faint)]">
                      <span>models: RF + XGB + AdaBoost</span>
                      <span>benchmark: 99.32% across 22 crops</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
