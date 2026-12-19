import React, { useState, useEffect } from 'react';
import { X, Users, DollarSign, Activity, Sliders, TrendingUp } from 'lucide-react';
import churnData from '../data/churnguard_web_data.json';

interface ChurnGuardDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChurnGuardDemoModal: React.FC<ChurnGuardDemoModalProps> = ({ isOpen, onClose }) => {
  // Default to optimal ROI threshold (0.35 -> index 5)
  const defaultIdx = Math.max(
    0,
    churnData.roi_curve.findIndex((r) => r.threshold === churnData.optimal_roi_threshold.threshold)
  );
  const [sliderIdx, setSliderIdx] = useState<number>(defaultIdx);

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

  const current = churnData.roi_curve[sliderIdx] || churnData.optimal_roi_threshold;
  const isOptimal = current.threshold === churnData.optimal_roi_threshold.threshold;

  const setByThreshold = (thr: number) => {
    const idx = churnData.roi_curve.findIndex((r) => r.threshold === thr);
    if (idx >= 0) setSliderIdx(idx);
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-5 bg-ink/88 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="churnguard-demo-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto media-frame shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-ink-soft/95 backdrop-blur-xl border-b border-line px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ice bg-ink border border-line px-3 py-0.5 rounded-full mb-2">
              <Users className="w-3 h-3 text-signal" />
              Interactive ROI Simulator • Real IBM Telco Holdout + Calibrated ML
            </div>
            <h3
              id="churnguard-demo-title"
              className="font-display text-xl sm:text-2xl uppercase tracking-[0.01em] text-bone"
            >
              ChurnGuard Analytics — Calibrated Retention ROI
              <span className="text-signal">.</span>
            </h3>
            <p className="text-xs text-bone-dim mt-0.5">
              {churnData.meta.total_customers.toLocaleString('en-US')} customers •{' '}
              {churnData.meta.churn_rate_pct}% churn rate • US${' '}
              {churnData.meta.monthly_mrr_at_risk_usd.toLocaleString('en-US')}/mo MRR at risk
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

        <div className="p-5 sm:p-7 space-y-6 bg-ink/40">
          {/* Interactive Threshold ROI Simulator */}
          <div className="rounded-[0.75rem] bg-ink border border-line p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 label-mono text-ice">
                  <Sliders className="w-3.5 h-3.5 text-signal" />
                  Expected-Value Decision Threshold Simulator
                </div>
                <p className="text-xs text-smoke mt-1">
                  Move the probability threshold to see how targeting volume, recall, precision, and
                  net retention ROI shift on real holdout customers.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setByThreshold(0.35)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.1em] border cursor-pointer transition-colors ${
                    current.threshold === 0.35
                      ? 'bg-signal text-ink border-signal font-semibold'
                      : 'bg-ink-soft border-line text-bone-dim hover:text-bone'
                  }`}
                >
                  Optimal ROI (0.35)
                </button>
                <button
                  type="button"
                  onClick={() => setByThreshold(0.5)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.1em] border cursor-pointer transition-colors ${
                    current.threshold === 0.5
                      ? 'bg-bone text-ink border-bone font-semibold'
                      : 'bg-ink-soft border-line text-bone-dim hover:text-bone'
                  }`}
                >
                  Default (0.50)
                </button>
                <button
                  type="button"
                  onClick={() => setByThreshold(0.65)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.1em] border cursor-pointer transition-colors ${
                    current.threshold === 0.65
                      ? 'bg-bone text-ink border-bone font-semibold'
                      : 'bg-ink-soft border-line text-bone-dim hover:text-bone'
                  }`}
                >
                  High Precision (0.65)
                </button>
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-bone-dim">
                  Probability Cutoff:{' '}
                  <strong className="text-bone text-sm">{current.threshold.toFixed(2)}</strong>
                  {isOptimal && (
                    <span className="ml-2 text-[9px] px-2 py-0.5 rounded-full bg-signal text-ink font-semibold">
                      PEAK NET ROI
                    </span>
                  )}
                </span>
                <span className="text-ice">
                  Flagged: {current.flagged_pct}% ({current.flagged_accounts_base.toLocaleString('en-US')}{' '}
                  accounts)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={churnData.roi_curve.length - 1}
                step={1}
                value={sliderIdx}
                onChange={(e) => setSliderIdx(Number(e.target.value))}
                aria-label="Churn probability threshold"
                className="w-full accent-[#ff5a2d] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-smoke mt-1">
                <span>0.10 (Wide net)</span>
                <span>0.35 (Optimal ROI)</span>
                <span>0.50 (Default)</span>
                <span>0.85 (Strict)</span>
              </div>
            </div>

            {/* 6 Live ROI & Classification KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="p-3.5 rounded-[0.7rem] bg-signal/12 border border-signal/40">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-signal">
                  Net ROI (6m)
                </div>
                <div className="font-display text-2xl text-bone mt-1">
                  {current.net_roi_usd >= 0 ? '+' : ''}US${' '}
                  {current.net_roi_usd.toLocaleString('en-US')}
                </div>
                <div className="font-mono text-[10px] text-ice mt-0.5">
                  {current.roi_pct >= 0 ? '+' : ''}
                  {current.roi_pct}% return
                </div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Protected Margin
                </div>
                <div className="font-display text-2xl text-ice mt-1">
                  US$ {current.protected_margin_usd.toLocaleString('en-US')}
                </div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Campaign Cost
                </div>
                <div className="font-display text-2xl text-bone mt-1">
                  US$ {current.campaign_cost_usd.toLocaleString('en-US')}
                </div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Churn Recall
                </div>
                <div className="font-display text-2xl text-bone mt-1">{current.recall_pct}%</div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Precision
                </div>
                <div className="font-display text-2xl text-bone mt-1">{current.precision_pct}%</div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  F1-Score
                </div>
                <div className="font-display text-2xl text-bone mt-1">{current.f1.toFixed(3)}</div>
              </div>
            </div>

            <p className="text-[11px] text-smoke mt-3">
              Economics assumptions: US$ {churnData.economics_assumptions.offer_cost_usd} outreach
              cost/account • {churnData.economics_assumptions.save_rate_pct}% save rate on contacted
              true churners • {churnData.economics_assumptions.retained_months}m ×{' '}
              {churnData.economics_assumptions.gross_margin_pct}% retained gross margin on actual
              holdout MonthlyCharges.
            </p>
          </div>

          {/* Model Calibration Benchmark + Contract Risk */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-[0.75rem] bg-ink border border-line overflow-hidden">
              <div className="px-4 py-3 border-b border-line flex items-center gap-2 label-mono text-ice">
                <TrendingUp className="w-3.5 h-3.5 text-signal" />
                Holdout Model &amp; Calibration Benchmark
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ink-soft text-smoke font-mono uppercase text-[10px] tracking-[0.1em]">
                    <tr>
                      <th className="py-2.5 px-4">Model</th>
                      <th className="py-2.5 px-3">ROC-AUC</th>
                      <th className="py-2.5 px-3">PR-AUC</th>
                      <th className="py-2.5 px-3">Brier</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line font-mono">
                    {churnData.benchmarks.map((b) => {
                      const isBest = b.model === churnData.best_model;
                      return (
                        <tr
                          key={b.model}
                          className={isBest ? 'bg-signal/12 text-bone' : 'text-bone-dim'}
                        >
                          <td className="py-2.5 px-4 font-body font-semibold">
                            {b.model}
                            {isBest && (
                              <span className="ml-2 text-[9px] font-mono px-2 py-0.5 rounded-full bg-signal text-ink font-semibold">
                                BEST
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3">{b.roc_auc.toFixed(3)}</td>
                          <td className="py-2.5 px-3 text-signal font-semibold">
                            {b.pr_auc.toFixed(3)}
                          </td>
                          <td className="py-2.5 px-3 text-ice">{b.brier_score.toFixed(4)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-[0.75rem] bg-ink border border-line p-5">
              <div className="flex items-center gap-2 label-mono text-ice mb-4">
                <DollarSign className="w-3.5 h-3.5 text-signal" />
                Churn Exposure by Contract Term
              </div>
              <div className="space-y-3.5">
                {churnData.contract_segments.map((seg) => (
                  <div key={seg.segment}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-bone">{seg.segment}</span>
                      <span className="font-mono text-bone-dim">
                        <strong className="text-signal">{seg.churn_rate_pct}%</strong> churn • US${' '}
                        {seg.monthly_revenue_at_risk_usd.toLocaleString('en-US')}/mo risk
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-ink-soft overflow-hidden">
                      <div
                        className="h-full rounded-full bg-signal"
                        style={{ width: `${Math.min(100, seg.churn_rate_pct * 2.1)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Permutation Importance */}
          <div className="rounded-[0.75rem] bg-ink border border-line p-5">
            <div className="flex items-center gap-2 label-mono text-ice mb-4">
              <Activity className="w-3.5 h-3.5 text-signal" />
              Top Holdout Churn Drivers (Permutation Importance on PR-AUC)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
              {churnData.feature_importance.slice(0, 6).map((fi) => (
                <div key={fi.feature}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-bone font-medium">{fi.label}</span>
                    <span className="font-mono text-signal font-semibold">
                      {fi.importance_pct}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-ink-soft overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-signal to-bone"
                      style={{ width: `${Math.min(100, fi.importance_pct * 2.6)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChurnGuardDemoModal;
