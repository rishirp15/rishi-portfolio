import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Database,
  Languages,
  Play,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { REVEAL_EASE, Reveal } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';

type LabTab = 'muril' | 'rag' | 'nl2sql';

/* ---------- Lab 1: SarvBoli Code-Mix Tagger ---------- */
type LangCode = 'hi' | 'mr' | 'te' | 'en';

const HI_WORDS = new Set([
  'mujhe', 'kal', 'jaana', 'hai', 'aaj', 'hum', 'kya', 'kar', 'rahe', 'hain',
  'mera', 'naam', 'bahut', 'accha', 'nahi', 'haan', 'bhai', 'chalo', 'dekho',
  'samajh', 'gaya', 'kaise', 'ho', 'sab', 'theek', 'yaar', 'abhi', 'bhi',
  'aur', 'mein', 'se', 'ko', 'ka', 'ki', 'ke', 'par', 'ghar', 'kaam',
]);

const MR_WORDS = new Set([
  'mala', 'udya', 'jaycha', 'aahe', 'kay', 'kartoy', 'kasa', 'aahes', 'ho',
  'nahi', 'khup', 'chhan', 'majha', 'nav', 'aapan', 'bagh', 'samajla', 'atta',
  'pan', 'ani', 'madhe', 'la', 'cha', 'chi', 'che', 'ghari', 'kaam', 'bhetuya',
  'tu', 'me', 'kuthay', 'zala',
]);

const TE_WORDS = new Set([
  'nenu', 'repu', 'velthunnanu', 'undi', 'emi', 'chestunnav', 'ela', 'unnav',
  'chala', 'bagundi', 'ledu', 'avunu', 'naa', 'peru', 'manam', 'choodu',
  'ardham', 'ayindi', 'ippudu', 'kuda', 'mariyu', 'lo', 'ki', 'ni', 'intiki',
  'pani', 'vasta', 'cheppu',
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
  // Common Indic endings heuristic when ambiguous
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

const LANG_STYLE: Record<LangCode, { label: string; cls: string }> = {
  hi: {
    label: 'HI',
    cls: 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300',
  },
  mr: {
    label: 'MR',
    cls: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  te: {
    label: 'TE',
    cls: 'border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300',
  },
  en: {
    label: 'EN',
    cls: 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-muted)]',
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
    latency: '14 ms (simulated)',
  },
];

export function LabsSection() {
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
      setTimeout(() => setCopiedSql(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="labs" className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
              Interactive AI Labs
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Client-side interactive simulations of my NLP, RAG evaluation, and NL2SQL workflows.
            </p>
          </div>

          <div className="relative w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
            {(
              [
                { id: 'muril', label: 'MuRIL Tagger', icon: Languages },
                { id: 'rag', label: 'RAG Eval', icon: ShieldAlert },
                { id: 'nl2sql', label: 'NL2SQL', icon: Database },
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
        </div>
      </Reveal>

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
                    <span>SarvBoli · Code-Mixed Token Language Identifier (Preview)</span>
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {CODEMIX_PRESETS.map((preset, i) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setInputText(preset.text);
                          setBias(i === 0 ? 'hi' : i === 1 ? 'mr' : 'te');
                        }}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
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
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.16, delay: Math.min(idx * 0.02, 0.25) }}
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

                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--text-faint)]">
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
                    <button
                      type="button"
                      onClick={handleRunEval}
                      className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--text)] px-2 py-0.5 font-mono text-[11px] text-[var(--bg)] cursor-pointer"
                    >
                      <Play className="h-2.5 w-2.5" />
                      <span>{evaluating ? 'Scoring...' : 'Evaluate'}</span>
                    </button>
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
                                <mark className="rounded bg-rose-500/15 px-1 text-rose-700 dark:text-rose-300 underline decoration-rose-500/70">
                                  {ragCase.flaggedSpan}
                                </mark>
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
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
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
                  </div>

                  {ragCase.metrics.map((m) => (
                    <div
                      key={m.name}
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
                          transition={{ duration: 0.55, ease: REVEAL_EASE }}
                          className={`h-full ${
                            m.value >= 75
                              ? 'bg-[var(--accent-secondary)]'
                              : 'bg-rose-500'
                          }`}
                        />
                      </div>
                    </div>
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
                    <code>{sqlCase.sql}</code>
                  </pre>
                  <button
                    type="button"
                    onClick={handleCopySql}
                    aria-label="Copy SQL"
                    className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                  >
                    {copiedSql ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-faint)]">
                  <span>engine: LLaMA 3.3 70B + syntax check</span>
                  <span className="text-[var(--accent)]">{sqlCase.latency}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
