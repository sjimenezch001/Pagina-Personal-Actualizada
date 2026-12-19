import React, { useState, useEffect } from 'react';
import {
  X,
  BarChart3,
  TrendingUp,
  Layers,
  ShieldCheck,
  Cloud,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Monitor,
} from 'lucide-react';
import rpData from '../data/retailpulse_web_data.json';

interface RetailPulseDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type RpTab = 'overview' | 'forecast' | 'architecture';
type SegmentView = 'store' | 'department';
type ForecastSeg = 'store' | 'department' | 'demand_level';

interface QaSample {
  id: string;
  question: string;
  outcome: 'ANSWERED' | 'SAFE REFUSAL';
  tool: string;
  source: string;
  answer: string;
}

const QA_SAMPLES: QaSample[] = [
  {
    id: 'ca1_april',
    question: 'How many units did CA_1 sell during April 2016?',
    outcome: 'ANSWERED',
    tool: 'get_kpi (read-only SQL)',
    source: 'mart_sales_daily • gold_run_id 20f4dae7...',
    answer:
      'Store CA_1 recorded 25,307 observed units across 18,420 daily store-item observations (2016-04-01 to 2016-04-30, 0 missing observations). Caveat: Historical M5 snapshot; does not reflect live sales or inventory.',
  },
  {
    id: 'dept_change',
    question: 'Compare units by department in the test window vs previous 28 days',
    outcome: 'ANSWERED',
    tool: 'get_kpi (previous_period)',
    source: 'mart_sales_daily • 2016-04-25 to 2016-05-22',
    answer:
      'FOODS_1 grew +21.4% (37,422 vs 30,820 units; +6,602 units) while FOODS_2 grew +3.1% (50,001 vs 48,499 units; +1,502 units). Both figures reconcile byte-for-byte with Gold SQL marts.',
  },
  {
    id: 'lgbm_vs_base',
    question: 'Compare LightGBM vs Rolling Mean WMAPE on the frozen test period',
    outcome: 'ANSWERED',
    tool: 'get_forecast (frozen backtest)',
    source: 'fact_forecast • 51,576 test observations',
    answer:
      'LightGBM (regression_l1) achieved 74.83% WMAPE and 1.268 MAE vs Rolling Mean at 79.48% WMAPE and 1.347 MAE (-4.66 pp improvement). Trade-off: RMSE degraded slightly (2.431 vs 2.361) because L1 loss optimizes conditional medians over large peaks.',
  },
  {
    id: 'inventory_refusal',
    question: 'What is our current live stockout level in CA_3 today?',
    outcome: 'SAFE REFUSAL',
    tool: 'deterministic:preflight (guardrail)',
    source: 'scope_policy • zero hallucination',
    answer:
      'Refused safely (no_inventory / current_period): M5 provides historical unit sales through 2016-05-22 and contains no inventory records. Zero observed sales do not prove stockouts.',
  },
];

const RetailPulseDemoModal: React.FC<RetailPulseDemoModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<RpTab>('overview');
  const [segmentView, setSegmentView] = useState<SegmentView>('store');
  const [pbiPageId, setPbiPageId] = useState<string>(rpData.powerbi_pages[0].id);
  const [forecastSeg, setForecastSeg] = useState<ForecastSeg>('store');
  const [selectedQa, setSelectedQa] = useState<QaSample>(QA_SAMPLES[0]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSegments =
    segmentView === 'store' ? rpData.period_by_store : rpData.period_by_department;
  const maxSegUnits = Math.max(...activeSegments.map((s) => s.units));
  const activePbiPage =
    rpData.powerbi_pages.find((p) => p.id === pbiPageId) || rpData.powerbi_pages[0];
  const activeForecastRows = rpData.segmented_forecast[forecastSeg];

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-5 bg-ink/88 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="retailpulse-demo-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto media-frame shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-ink-soft/95 backdrop-blur-xl border-b border-line px-5 sm:px-7 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ice bg-ink border border-line px-3 py-0.5 rounded-full mb-2">
                <BarChart3 className="w-3 h-3 text-signal" />
                Interactive Showcase • Verified Gold SQL + Frozen M5 Backtest + Power BI
              </div>
              <h3
                id="retailpulse-demo-title"
                className="font-display text-xl sm:text-2xl uppercase tracking-[0.01em] text-bone"
              >
                RetailPulse AI — Retail Demand &amp; Forecast Analytics
                <span className="text-signal">.</span>
              </h3>
              <p className="text-xs text-bone-dim mt-0.5">
                {rpData.meta.pilot} • {rpData.meta.gold_rows.toLocaleString('en-US')} Gold rows •{' '}
                {rpData.meta.items} SKUs ({rpData.meta.period})
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-full bg-ink border border-line-strong text-bone hover:bg-bone hover:text-ink transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Clean Tabs */}
          <div className="flex flex-wrap gap-2 mt-4">
            {(
              [
                { id: 'overview', label: 'KPIs & Power BI Pages', icon: Monitor },
                { id: 'forecast', label: 'Frozen Forecast Backtest', icon: TrendingUp },
                { id: 'architecture', label: 'Architecture, AWS & Grounded AI', icon: Layers },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.1em] border transition-all cursor-pointer ${
                    active
                      ? 'bg-bone text-ink border-bone font-semibold'
                      : 'bg-ink border-line text-bone-dim hover:text-bone'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6 bg-ink/40">
          {/* TAB 1: HEADLINE KPIS, PERIOD SEGMENTATION & REAL POWER BI GALLERY */}
          {activeTab === 'overview' && (
            <>
              {/* 4 Headline Measured KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-[0.75rem] bg-signal/12 border border-signal/40">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                    Observed Units (M5)
                  </div>
                  <div className="font-display text-3xl text-bone mt-1">
                    {rpData.overall.observed_units.toLocaleString('en-US')}
                  </div>
                  <div className="text-[11px] text-bone-dim mt-0.5">3 stores • 2 departments</div>
                </div>
                <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-smoke">
                    Known Revenue Proxy
                  </div>
                  <div className="font-display text-3xl text-bone mt-1">
                    US$ {(rpData.overall.known_revenue_proxy_usd / 1_000_000).toFixed(2)}M
                  </div>
                  <div className="text-[11px] text-smoke mt-0.5">Priced rows only (audited ≠)</div>
                </div>
                <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-smoke">
                    Price Coverage
                  </div>
                  <div className="font-display text-3xl text-ice mt-1">
                    {rpData.overall.price_coverage_pct}%
                  </div>
                  <div className="text-[11px] text-smoke mt-0.5">Missing prices kept explicit</div>
                </div>
                <div className="p-4 rounded-[0.75rem] bg-ink border border-line">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-smoke">
                    Demand Spike Flags
                  </div>
                  <div className="font-display text-3xl text-bone mt-1">
                    {rpData.overall.demand_spike_flags.toLocaleString('en-US')}
                  </div>
                  <div className="text-[11px] text-smoke mt-0.5">Store-item heuristic flags</div>
                </div>
              </div>

              {/* Interactive Period-over-Period Breakdown */}
              <div className="rounded-[0.75rem] bg-ink border border-line p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="label-mono text-ice">
                      Latest 28-Day Window vs Previous Period ({rpData.meta.test_window})
                    </div>
                    <p className="text-xs text-smoke mt-0.5">
                      Reconciled directly from Gold SQL mart (<span className="font-mono">mart_sales_daily</span>)
                    </p>
                  </div>

                  <div className="inline-flex p-0.5 rounded-full border border-line bg-ink-soft w-fit">
                    {(
                      [
                        { id: 'store', label: 'By Store' },
                        { id: 'department', label: 'By Department' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSegmentView(opt.id)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-all cursor-pointer ${
                          segmentView === opt.id
                            ? 'bg-bone text-ink font-semibold'
                            : 'text-bone-dim hover:text-bone'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3.5">
                  {activeSegments.map((row) => (
                    <div key={row.segment}>
                      <div className="flex flex-wrap justify-between items-baseline text-xs mb-1.5 gap-2">
                        <span className="font-mono font-semibold text-bone">{row.segment}</span>
                        <div className="flex items-center gap-3 font-mono">
                          <span className="text-bone">
                            {row.units.toLocaleString('en-US')} units
                          </span>
                          <span className="text-smoke">
                            (prev {row.previous_units.toLocaleString('en-US')})
                          </span>
                          <span className="text-ice bg-ice/10 border border-ice/25 px-2 py-0.5 rounded-full text-[10px]">
                            +{row.change_pct}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2 rounded-full bg-ink-soft overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-signal to-ice"
                          style={{ width: `${(row.units / maxSegUnits) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Genuine Power BI Desktop 3-Page Gallery */}
              <div className="rounded-[0.75rem] bg-ink border border-line overflow-hidden">
                <div className="px-5 py-3.5 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="label-mono text-ice">
                    Genuine Power BI Desktop Reports (3 Pages)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {rpData.powerbi_pages.map((page) => (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => setPbiPageId(page.id)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                          pbiPageId === page.id
                            ? 'bg-signal text-ink border-signal font-semibold'
                            : 'bg-ink-soft border-line text-bone-dim hover:text-bone'
                        }`}
                      >
                        {page.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-ink-soft/60">
                  <div className="rounded-[0.6rem] overflow-hidden border border-line bg-ink">
                    <img
                      src={activePbiPage.image}
                      alt={`RetailPulse AI Power BI — ${activePbiPage.label}`}
                      className="w-full h-auto block"
                    />
                  </div>
                  <p className="text-xs text-bone-dim mt-3">{activePbiPage.caption}</p>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: FROZEN FORECAST BACKTEST & HONEST TRADE-OFFS */}
          {activeTab === 'forecast' && (
            <>
              {/* 4-Model Frozen Test Comparison */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-[0.75rem] bg-signal/10 border border-signal/35 flex flex-col justify-between">
                  <div>
                    <div className="label-mono text-signal mb-2">
                      Frozen One-Time Test Winner
                    </div>
                    <div className="font-display text-4xl text-bone">-4.66 pp</div>
                    <div className="text-xs font-mono text-ice mt-1">
                      LightGBM 74.83% vs Rolling Mean 79.48% WMAPE
                    </div>
                  </div>
                  <p className="text-xs text-bone-dim mt-4 leading-relaxed">
                    <strong className="text-bone">Honest trade-off:</strong> L1 objective reduces
                    WMAPE and MAE across every store, department, and demand tier, while RMSE rises
                    slightly (2.431 vs 2.361) on rare extreme spikes.
                  </p>
                </div>

                <div className="lg:col-span-2 rounded-[0.75rem] bg-ink border border-line overflow-hidden">
                  <div className="px-4 py-3 border-b border-line label-mono text-ice">
                    Fixed-Origin 28-Day Holdout Comparison ({rpData.meta.holdout_observations.toLocaleString('en-US')} rows)
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-ink-soft text-smoke font-mono uppercase text-[10px] tracking-[0.12em]">
                        <tr>
                          <th className="py-2.5 px-4">Model</th>
                          <th className="py-2.5 px-3">WMAPE</th>
                          <th className="py-2.5 px-3">MAE</th>
                          <th className="py-2.5 px-3">RMSE</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line font-mono">
                        {rpData.model_comparison.map((m) => (
                          <tr
                            key={m.model}
                            className={m.best ? 'bg-signal/12 text-bone' : 'text-bone-dim'}
                          >
                            <td className="py-2.5 px-4 font-body font-semibold">
                              {m.model}
                              {m.best && (
                                <span className="ml-2 text-[9px] font-mono px-2 py-0.5 rounded-full bg-signal text-ink font-semibold">
                                  SELECTED
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-signal font-semibold">
                              {m.wmape_pct.toFixed(2)}%
                            </td>
                            <td className="py-2.5 px-3">{m.mae.toFixed(3)}</td>
                            <td className="py-2.5 px-3">{m.rmse.toFixed(3)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Interactive Segment WMAPE Explorer */}
              <div className="rounded-[0.75rem] bg-ink border border-line p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="label-mono text-ice">
                    Segmented Backtest Performance (LightGBM vs Rolling Mean)
                  </div>
                  <div className="inline-flex p-0.5 rounded-full border border-line bg-ink-soft w-fit">
                    {(
                      [
                        { id: 'store', label: 'Stores' },
                        { id: 'department', label: 'Departments' },
                        { id: 'demand_level', label: 'Demand Tiers' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setForecastSeg(opt.id)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-all cursor-pointer ${
                          forecastSeg === opt.id
                            ? 'bg-bone text-ink font-semibold'
                            : 'text-bone-dim hover:text-bone'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-ink-soft text-smoke font-mono uppercase text-[10px] tracking-[0.12em]">
                      <tr>
                        <th className="py-2.5 px-4">Segment</th>
                        <th className="py-2.5 px-3">Observations</th>
                        <th className="py-2.5 px-3">LightGBM WMAPE</th>
                        <th className="py-2.5 px-3">Baseline WMAPE</th>
                        <th className="py-2.5 px-4 text-right">Gain (pp)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line font-mono">
                      {activeForecastRows.map((r) => (
                        <tr key={r.segment} className="hover:bg-ink-raised/60">
                          <td className="py-2.5 px-4 font-body font-semibold text-bone">
                            {r.segment}
                          </td>
                          <td className="py-2.5 px-3 text-bone-dim">
                            {r.observations.toLocaleString('en-US')}
                          </td>
                          <td className="py-2.5 px-3 text-bone font-semibold">
                            {r.ml_wmape.toFixed(2)}%
                          </td>
                          <td className="py-2.5 px-3 text-smoke">{r.baseline_wmape.toFixed(2)}%</td>
                          <td className="py-2.5 px-4 text-right text-ice font-semibold">
                            {r.diff_pp.toFixed(2)} pp
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Feature Gain Importance */}
              <div className="rounded-[0.75rem] bg-ink border border-line p-5">
                <div className="label-mono text-ice mb-4">
                  Top LightGBM Feature Gain Shares (26 Engineered Temporal &amp; Price Features)
                </div>
                <div className="space-y-3">
                  {rpData.feature_importance.map((fi) => (
                    <div key={fi.feature}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-mono text-bone">{fi.feature}</span>
                        <span className="font-mono text-signal font-semibold">
                          {fi.gain_share_pct}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-ink-soft overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-signal to-bone"
                          style={{ width: `${Math.min(100, fi.gain_share_pct * 2.5)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 3: ARCHITECTURE, AWS VALIDATION & GROUNDED ASSISTANT */}
          {activeTab === 'architecture' && (
            <>
              {/* Pipeline Architecture Flow */}
              <div className="rounded-[0.75rem] bg-ink border border-line p-5">
                <div className="label-mono text-ice mb-4">
                  End-to-End Medallion &amp; Serving Architecture
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {[
                    { step: '01', name: 'Bronze', tech: 'Parquet Snapshots' },
                    { step: '02', name: 'Silver', tech: 'pandas Quality Gates' },
                    { step: '03', name: 'Gold', tech: 'DuckDB SQL Marts' },
                    { step: '04', name: 'Forecast', tech: 'LightGBM + MLflow' },
                    { step: '05', name: 'Serving', tech: 'Power BI + FastAPI' },
                    { step: '06', name: 'Cloud Proof', tech: 'AWS Glue + Athena' },
                  ].map((node) => (
                    <div
                      key={node.step}
                      className="p-3 rounded-[0.65rem] bg-ink-soft border border-line text-center"
                    >
                      <div className="font-mono text-[10px] text-signal mb-1">{node.step}</div>
                      <div className="font-display text-base uppercase text-bone">{node.name}</div>
                      <div className="text-[11px] text-bone-dim mt-0.5">{node.tech}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Real Engineering Verification Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-[0.75rem] bg-ink border border-line">
                  <div className="flex items-center gap-2 label-mono text-ice mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-signal" />
                    Automated Verification
                  </div>
                  <div className="font-display text-3xl text-bone">
                    {rpData.engineering.tests_passing} Tests
                  </div>
                  <p className="text-xs text-bone-dim mt-2 leading-relaxed">
                    {rpData.engineering.coverage_pct}% combined line/branch coverage, Ruff, strict
                    mypy, security checks, and GitHub Actions CI across Windows, Ubuntu &amp;
                    containers.
                  </p>
                </div>

                <div className="p-5 rounded-[0.75rem] bg-ink border border-line">
                  <div className="flex items-center gap-2 label-mono text-ice mb-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-signal" />
                    Bounded AI Assistant
                  </div>
                  <div className="font-display text-3xl text-bone">
                    {rpData.engineering.assistant_eval_passed} Passed
                  </div>
                  <p className="text-xs text-bone-dim mt-2 leading-relaxed">
                    100% numerical grounding &amp; provenance across{' '}
                    {rpData.engineering.assistant_ollama_calls} live Ollama calls +{' '}
                    {rpData.engineering.assistant_preflight_guardrails} deterministic preflight
                    guardrails (zero fallback).
                  </p>
                </div>

                <div className="p-5 rounded-[0.75rem] bg-ink border border-line">
                  <div className="flex items-center gap-2 label-mono text-ice mb-2">
                    <Cloud className="w-3.5 h-3.5 text-signal" />
                    Live AWS Cloud Proof
                  </div>
                  <div className="font-display text-3xl text-bone">
                    {rpData.engineering.aws_athena_queries_passed} Athena SQL
                  </div>
                  <p className="text-xs text-bone-dim mt-2 leading-relaxed">
                    Executed S3 → {rpData.engineering.aws_glue_version} → Glue Catalog → Athena in{' '}
                    {rpData.engineering.aws_region} ({rpData.engineering.aws_reconciled_units}{' '}
                    reconciled synthetic units, {rpData.engineering.aws_scanned_bytes} bytes
                    scanned).
                  </p>
                </div>
              </div>

              {/* Interactive Grounded Assistant Preview */}
              <div className="rounded-[0.75rem] bg-ink border border-line p-5">
                <div className="flex items-center gap-2 label-mono text-ice mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-signal" />
                  Bounded Assistant Preview (Grounded Answers + Explicit Refusals)
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {QA_SAMPLES.map((sample) => {
                    const active = selectedQa.id === sample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setSelectedQa(sample)}
                        className={`text-left text-xs px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
                          active
                            ? 'bg-bone text-ink border-bone font-semibold'
                            : 'bg-ink-soft border-line text-bone-dim hover:text-bone hover:border-line-strong'
                        }`}
                      >
                        {sample.question}
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`p-4 rounded-[0.75rem] border ${
                    selectedQa.outcome === 'SAFE REFUSAL'
                      ? 'bg-amber-500/10 border-amber-500/35'
                      : 'bg-signal/10 border-signal/35'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2.5 font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold ${
                        selectedQa.outcome === 'SAFE REFUSAL'
                          ? 'bg-amber-400 text-ink'
                          : 'bg-signal text-ink'
                      }`}
                    >
                      {selectedQa.outcome === 'SAFE REFUSAL' ? (
                        <AlertCircle className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {selectedQa.outcome}
                    </span>
                    <span className="text-bone-dim">Tool: {selectedQa.tool}</span>
                    <span className="text-smoke">•</span>
                    <span className="text-ice">{selectedQa.source}</span>
                  </div>
                  <p className="text-sm text-bone leading-[1.7]">{selectedQa.answer}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RetailPulseDemoModal;
