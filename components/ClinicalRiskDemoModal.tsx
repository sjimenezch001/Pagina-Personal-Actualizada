import React, { useState, useEffect } from 'react';
import { X, Activity, ShieldAlert, Scale, CheckCircle2, AlertTriangle } from 'lucide-react';
import clinicalData from '../data/clinical_web_data.json';

interface ClinicalRiskDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ClinicalRiskDemoModal: React.FC<ClinicalRiskDemoModalProps> = ({ isOpen, onClose }) => {
  const [selectedModeId, setSelectedModeId] = useState<string>('screening');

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

  const activeMode =
    clinicalData.operating_modes.find((m) => m.id === selectedModeId) ||
    clinicalData.operating_modes[0];

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-5 bg-ink/88 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="clinical-demo-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto media-frame shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-ink-soft/95 backdrop-blur-xl border-b border-line px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ice bg-ink border border-line px-3 py-0.5 rounded-full mb-2">
              <Activity className="w-3 h-3 text-signal" />
              Interactive Clinical Evaluation • 5×5 Repeated Stratified CV (25 Folds)
            </div>
            <h3
              id="clinical-demo-title"
              className="font-display text-xl sm:text-2xl uppercase tracking-[0.01em] text-bone"
            >
              ClinicalRisk ML — Calibrated Cardiac Screening &amp; Subgroup Audit
              <span className="text-signal">.</span>
            </h3>
            <p className="text-xs text-bone-dim mt-0.5">
              {clinicalData.meta.dataset} • n = {clinicalData.meta.patients} patients •{' '}
              {clinicalData.meta.features} clinical features • OOF ROC-AUC{' '}
              {clinicalData.meta.oof_roc_auc} / Brier {clinicalData.meta.oof_brier}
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
          {/* Interactive Clinical Operating Modes */}
          <div className="rounded-[0.75rem] bg-ink border border-line p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 label-mono text-ice">
                  <ShieldAlert className="w-3.5 h-3.5 text-signal" />
                  Clinical Operating Profile Switcher (Asymmetric Error Costs)
                </div>
                <p className="text-xs text-smoke mt-1">{activeMode.goal}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {clinicalData.operating_modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedModeId(m.id)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.1em] border cursor-pointer transition-colors ${
                      selectedModeId === m.id
                        ? 'bg-signal text-ink border-signal font-semibold'
                        : 'bg-ink-soft border-line text-bone-dim hover:text-bone'
                    }`}
                  >
                    {m.name} ({m.threshold.toFixed(2)})
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="p-3.5 rounded-[0.7rem] bg-signal/12 border border-signal/40">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-signal">
                  Sensitivity (Recall)
                </div>
                <div className="font-display text-3xl text-bone mt-1">
                  {activeMode.sensitivity_pct}%
                </div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Specificity
                </div>
                <div className="font-display text-3xl text-ice mt-1">
                  {activeMode.specificity_pct}%
                </div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  PPV (Precision)
                </div>
                <div className="font-display text-3xl text-bone mt-1">{activeMode.ppv_pct}%</div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  NPV
                </div>
                <div className="font-display text-3xl text-bone mt-1">{activeMode.npv_pct}%</div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Missed Cases (FN)
                </div>
                <div className="font-display text-3xl text-amber-300 mt-1">{activeMode.fn}</div>
                <div className="font-mono text-[10px] text-smoke">out of {activeMode.tp + activeMode.fn} pos</div>
              </div>
              <div className="p-3.5 rounded-[0.7rem] bg-ink-soft border border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-smoke">
                  Confusion (TP/FP/TN)
                </div>
                <div className="font-mono text-sm font-semibold text-bone mt-2">
                  {activeMode.tp} / {activeMode.fp} / {activeMode.tn}
                </div>
                <div className="font-mono text-[10px] text-smoke mt-1">
                  Flagged: {activeMode.flagged_pct}%
                </div>
              </div>
            </div>
          </div>

          {/* 5x5 CV Benchmark + Calibration Bins */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-[0.75rem] bg-ink border border-line overflow-hidden">
              <div className="px-4 py-3 border-b border-line flex items-center gap-2 label-mono text-ice">
                <CheckCircle2 className="w-3.5 h-3.5 text-signal" />
                5×5 Repeated Stratified CV Benchmark (25 Folds)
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
                    {clinicalData.benchmarks.map((b) => {
                      const isBest = b.model === clinicalData.best_model;
                      return (
                        <tr
                          key={b.model}
                          className={isBest ? 'bg-signal/12 text-bone' : 'text-bone-dim'}
                        >
                          <td className="py-2.5 px-4 font-body font-semibold">
                            {b.model}
                            {isBest && (
                              <span className="ml-2 text-[9px] font-mono px-2 py-0.5 rounded-full bg-signal text-ink font-semibold">
                                SELECTED
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-signal font-semibold">
                            {b.roc_auc_mean.toFixed(3)} ± {b.roc_auc_std.toFixed(3)}
                          </td>
                          <td className="py-2.5 px-3">{b.pr_auc_mean.toFixed(3)}</td>
                          <td className="py-2.5 px-3 text-ice">{b.brier_score_mean.toFixed(4)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="px-4 py-3 text-[11px] text-bone-dim border-t border-line">
                Regularized <strong className="text-bone">Logistic Regression (L2)</strong> beats
                tree ensembles on small-N clinical data while preserving transparent odds-ratio
                interpretability.
              </p>
            </div>

            <div className="rounded-[0.75rem] bg-ink border border-line p-5">
              <div className="label-mono text-ice mb-4">
                Probability Calibration (Predicted vs Observed Positive Rate)
              </div>
              <div className="space-y-3">
                {clinicalData.calibration_bins.map((bin) => (
                  <div key={bin.bin} className="text-xs">
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-bone">
                        Bin {bin.bin} <span className="text-smoke">(n={bin.count})</span>
                      </span>
                      <span className="text-bone-dim">
                        Pred <strong className="text-ice">{bin.mean_predicted_pct}%</strong> vs Obs{' '}
                        <strong className="text-signal">{bin.observed_positive_pct}%</strong>
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-ink-soft overflow-hidden relative">
                      <div
                        className="h-full rounded-full bg-ice/70"
                        style={{ width: `${bin.mean_predicted_pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Subgroup Fairness Audit */}
          <div className="rounded-[0.75rem] bg-ink border border-line overflow-hidden">
            <div className="px-4 py-3 border-b border-line flex items-center gap-2 label-mono text-ice">
              <Scale className="w-3.5 h-3.5 text-signal" />
              Out-of-Fold Subgroup Performance Audit (Threshold = 0.50)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-ink-soft text-smoke font-mono uppercase text-[10px] tracking-[0.1em]">
                  <tr>
                    <th className="py-2.5 px-4">Subgroup</th>
                    <th className="py-2.5 px-3">Cohort n</th>
                    <th className="py-2.5 px-3">Prevalence</th>
                    <th className="py-2.5 px-3">ROC-AUC</th>
                    <th className="py-2.5 px-3">Sensitivity</th>
                    <th className="py-2.5 px-4 text-right">Specificity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line font-mono">
                  {clinicalData.subgroup_audit.map((s) => (
                    <tr key={s.subgroup} className="hover:bg-ink-raised/60">
                      <td className="py-2.5 px-4 font-body font-semibold text-bone">
                        {s.subgroup}
                      </td>
                      <td className="py-2.5 px-3 text-bone-dim">{s.n}</td>
                      <td className="py-2.5 px-3 text-smoke">{s.prevalence_pct}%</td>
                      <td className="py-2.5 px-3 text-ice font-semibold">{s.roc_auc.toFixed(3)}</td>
                      <td className="py-2.5 px-3 text-bone">{s.sensitivity_pct}%</td>
                      <td className="py-2.5 px-4 text-right text-bone-dim">{s.specificity_pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clinical Disclaimer */}
          <div className="p-4 rounded-[0.75rem] bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-bone-dim leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>
              <strong className="text-bone">Research benchmark disclaimer:</strong> Evaluates
              clinical ML methodology (repeated CV, calibration, operating thresholds, subgroup
              auditing) on the historical Cleveland cohort (n=303). Not a certified medical device
              or diagnostic tool.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicalRiskDemoModal;
