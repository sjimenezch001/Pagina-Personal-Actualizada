import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  Factory,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Sparkles,
  Send,
  BarChart3,
  Clock,
  DollarSign,
} from 'lucide-react';
import { useLanguage } from './LanguageContext';
import plantData from '../data/plantops_web_data.json';

interface PlantOpsDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type DemoTab = 'oee' | 'ml' | 'assistant';

const DEMO_COPY = {
  pt: {
    badge: 'Demo Interativa • Dados Reais Executados em SQL + Scikit-Learn',
    title: 'PlantOps AI — Indústria 4.0 (Manufatura de Plásticos)',
    subtitle: '6.480 lotes • 6 máquinas em 3 linhas • 180 dias de telemetria industrial',
    tabOee: 'OEE & Refugo (SQL)',
    tabMl: 'ML Preditivo & Radar',
    tabAssistant: 'Assistente Analítico',
    lineFilter: 'Linha:',
    shiftFilter: 'Turno:',
    allLines: 'Todas as Linhas',
    allShifts: 'Todos os Turnos',
    kpiOee: 'OEE Filtrado',
    kpiAvail: 'Disponibilidade',
    kpiPerf: 'Performance',
    kpiQual: 'Qualidade',
    kpiScrap: 'Taxa de Refugo',
    kpiLoss: 'Perda Matéria-Prima (6m)',
    machineTableTitle: 'Desempenho por Máquina (Agregação SQL)',
    colMachine: 'Máquina',
    colOee: 'OEE',
    colScrap: 'Refugo',
    colStops: 'Paradas N/P',
    colMttr: 'MTTR',
    colLoss: 'Perda (US$)',
    paretoTitle: 'Pareto de Paradas da Planta (Top Causas)',
    mlBenchTitle: 'Benchmark Cronológico Out-of-Time (65% Treino / 15% Val / 20% Teste)',
    mlRoiLabel: 'Economia Preventiva Anual Estimada',
    mlRoiSub: 'Simulação conservadora (mitigação de 35% em eventos capturados no limiar calibrado)',
    driversTitle: 'Causas Raiz de Risco (Permutation Importance no Teste)',
    radarTitle: 'Radar Preditivo dos Últimos 7 Dias (6 Máquinas)',
    statusMap: { CRITICAL: 'CRÍTICO', WATCH: 'ATENÇÃO', HEALTHY: 'ESTÁVEL' },
    driverLabel: 'Fator dominante:',
    assistantTitle: 'Consultas Rápidas de Planta (Baseadas nos Dados Reais SQL + ML)',
    assistantPlaceholder: 'Pergunte sobre OEE, turno crítico, máquina em risco ou ROI...',
    askBtn: 'Analisar',
    quickQuestions: [
      'Qual máquina tem maior risco preditivo esta semana?',
      'Qual turno apresenta menor OEE e maior refugo?',
      'Quais são as principais causas raiz de falhas e paradas?',
      'Qual o retorno estimado (ROI) do modelo preditivo?',
    ],
    close: 'Fechar',
  },
  en: {
    badge: 'Interactive Demo • Real Outputs Computed via SQL + Scikit-Learn',
    title: 'PlantOps AI — Industry 4.0 (Plastics Manufacturing)',
    subtitle: '6,480 production batches • 6 machines across 3 lines • 180 days telemetry',
    tabOee: 'OEE & Scrap (SQL)',
    tabMl: 'Predictive ML & Radar',
    tabAssistant: 'Plant AI Insights',
    lineFilter: 'Line:',
    shiftFilter: 'Shift:',
    allLines: 'All Lines',
    allShifts: 'All Shifts',
    kpiOee: 'Filtered OEE',
    kpiAvail: 'Availability',
    kpiPerf: 'Performance',
    kpiQual: 'Quality',
    kpiScrap: 'Scrap Rate',
    kpiLoss: 'Raw-Material Loss (6m)',
    machineTableTitle: 'Machine Performance Breakdown (SQL Engine)',
    colMachine: 'Machine',
    colOee: 'OEE',
    colScrap: 'Scrap',
    colStops: 'Unpl. Stops',
    colMttr: 'MTTR',
    colLoss: 'Loss (US$)',
    paretoTitle: 'Plant Downtime Pareto (Top Causes)',
    mlBenchTitle: 'Chronological Out-of-Time Benchmark (65% Train / 15% Val / 20% Test)',
    mlRoiLabel: 'Estimated Annual Preventive Savings',
    mlRoiSub: 'Conservative simulation (35% mitigation on caught high-risk events at calibrated threshold)',
    driversTitle: 'Root-Cause Risk Drivers (Holdout Permutation Importance)',
    radarTitle: 'Latest 7-Day Machine Risk Radar (6 Machines)',
    statusMap: { CRITICAL: 'CRITICAL', WATCH: 'WATCH', HEALTHY: 'HEALTHY' },
    driverLabel: 'Primary driver:',
    assistantTitle: 'Instant Plant Analytics Q&A (Computed Live from SQL + ML Output)',
    assistantPlaceholder: 'Ask about OEE, worst shift, highest-risk machine, or ROI...',
    askBtn: 'Analyze',
    quickQuestions: [
      'Which machine has the highest predictive risk this week?',
      'Which shift has the lowest OEE and highest scrap rate?',
      'What are the top root causes of failures and downtime?',
      'What is the estimated annual ROI of the predictive model?',
    ],
    close: 'Close',
  },
  es: {
    badge: 'Demo Interactiva • Datos Reales Calculados con SQL + Scikit-Learn',
    title: 'PlantOps AI — Industria 4.0 (Manufactura de Plásticos)',
    subtitle: '6.480 lotes • 6 máquinas en 3 líneas • 180 días de telemetría industrial',
    tabOee: 'OEE y Refugo (SQL)',
    tabMl: 'ML Predictivo y Radar',
    tabAssistant: 'Asistente de Planta',
    lineFilter: 'Línea:',
    shiftFilter: 'Turno:',
    allLines: 'Todas las Líneas',
    allShifts: 'Todos los Turnos',
    kpiOee: 'OEE Filtrado',
    kpiAvail: 'Disponibilidad',
    kpiPerf: 'Rendimiento',
    kpiQual: 'Calidad',
    kpiScrap: 'Tasa de Refugo',
    kpiLoss: 'Pérdida Materia Prima (6m)',
    machineTableTitle: 'Desempeño por Máquina (Motor SQL)',
    colMachine: 'Máquina',
    colOee: 'OEE',
    colScrap: 'Refugo',
    colStops: 'Paradas N/P',
    colMttr: 'MTTR',
    colLoss: 'Pérdida (US$)',
    paretoTitle: 'Pareto de Paradas de Planta (Causas Principales)',
    mlBenchTitle: 'Benchmark Cronológico Out-of-Time (65% Train / 15% Val / 20% Test)',
    mlRoiLabel: 'Ahorro Preventivo Anual Estimado',
    mlRoiSub: 'Simulación conservadora (35% de mitigación en eventos detectados con umbral calibrado)',
    driversTitle: 'Causas Raíz de Riesgo (Permutation Importance en Test)',
    radarTitle: 'Radar Predictivo de los Últimos 7 Días (6 Máquinas)',
    statusMap: { CRITICAL: 'CRÍTICO', WATCH: 'ATENCIÓN', HEALTHY: 'ESTABLE' },
    driverLabel: 'Factor dominante:',
    assistantTitle: 'Consultas Rápidas de Planta (Calculadas sobre Datos Reales SQL + ML)',
    assistantPlaceholder: 'Pregunta sobre OEE, turno crítico, máquina en riesgo o ROI...',
    askBtn: 'Analizar',
    quickQuestions: [
      '¿Qué máquina tiene el mayor riesgo predictivo esta semana?',
      '¿Qué turno presenta menor OEE y mayor desperdicio?',
      '¿Cuáles son las principales causas raíz de fallas y paradas?',
      '¿Cuál es el retorno estimado (ROI) del modelo predictivo?',
    ],
    close: 'Cerrar',
  },
} as const;

const PlantOpsDemoModal: React.FC<PlantOpsDemoModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const copy = DEMO_COPY[language];

  const [activeTab, setActiveTab] = useState<DemoTab>('oee');
  const [selectedLine, setSelectedLine] = useState<string>('ALL');
  const [selectedShift, setSelectedShift] = useState<string>('ALL');
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');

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

  const filteredRows = useMemo(() => {
    return plantData.by_machine_shift.filter((row) => {
      const matchLine = selectedLine === 'ALL' || row.line_id === selectedLine;
      const matchShift = selectedShift === 'ALL' || row.shift === selectedShift;
      return matchLine && matchShift;
    });
  }, [selectedLine, selectedShift]);

  const aggregated = useMemo(() => {
    const rows = filteredRows.length > 0 ? filteredRows : plantData.by_machine_shift;
    const totalBatches = rows.reduce((acc, r) => acc + r.batches, 0);
    const totalUnits = rows.reduce((acc, r) => acc + r.total_units, 0);
    const totalScrap = rows.reduce((acc, r) => acc + r.total_scrap_units, 0);
    const totalScrapCost = rows.reduce((acc, r) => acc + r.scrap_cost_usd, 0);
    const weightedAvail =
      rows.reduce((acc, r) => acc + r.availability_pct * r.batches, 0) / (totalBatches || 1);
    const weightedPerf =
      rows.reduce((acc, r) => acc + r.performance_pct * r.batches, 0) / (totalBatches || 1);
    const qualPct = totalUnits > 0 ? ((totalUnits - totalScrap) / totalUnits) * 100 : 0;
    const oeePct = (weightedAvail / 100) * (weightedPerf / 100) * (qualPct / 100) * 100;
    const scrapRatePct = totalUnits > 0 ? (totalScrap / totalUnits) * 100 : 0;

    // Group by machine for table
    const byMachineMap = new Map<
      string,
      {
        machine_id: string;
        machine_type: string;
        line_id: string;
        batches: number;
        units: number;
        scrap: number;
        scrap_cost: number;
        stops: number;
        mttrSum: number;
        oeeSum: number;
      }
    >();

    for (const r of rows) {
      const cur = byMachineMap.get(r.machine_id) || {
        machine_id: r.machine_id,
        machine_type: r.machine_type,
        line_id: r.line_id,
        batches: 0,
        units: 0,
        scrap: 0,
        scrap_cost: 0,
        stops: 0,
        mttrSum: 0,
        oeeSum: 0,
      };
      cur.batches += r.batches;
      cur.units += r.total_units;
      cur.scrap += r.total_scrap_units;
      cur.scrap_cost += r.scrap_cost_usd;
      cur.stops += r.unplanned_stops;
      cur.mttrSum += (r.mttr_min || 0) * r.unplanned_stops;
      cur.oeeSum += r.oee_pct * r.batches;
      byMachineMap.set(r.machine_id, cur);
    }

    const machines = Array.from(byMachineMap.values())
      .map((m) => ({
        ...m,
        oee_pct: Number((m.oeeSum / (m.batches || 1)).toFixed(1)),
        scrap_rate_pct: Number(((m.scrap / (m.units || 1)) * 100).toFixed(2)),
        mttr_min: m.stops > 0 ? Number((m.mttrSum / m.stops).toFixed(1)) : 0,
      }))
      .sort((a, b) => a.oee_pct - b.oee_pct);

    return {
      oeePct: Number(oeePct.toFixed(1)),
      availPct: Number(weightedAvail.toFixed(1)),
      perfPct: Number(weightedPerf.toFixed(1)),
      qualPct: Number(qualPct.toFixed(1)),
      scrapRatePct: Number(scrapRatePct.toFixed(2)),
      totalScrapCost: Math.round(totalScrapCost),
      machines,
    };
  }, [filteredRows]);

  // Compute shift comparison for Q&A
  const shiftSummary = useMemo(() => {
    return plantData.meta.shifts.map((shift) => {
      const sRows = plantData.by_machine_shift.filter((r) => r.shift === shift);
      const batches = sRows.reduce((a, r) => a + r.batches, 0);
      const units = sRows.reduce((a, r) => a + r.total_units, 0);
      const scrap = sRows.reduce((a, r) => a + r.total_scrap_units, 0);
      const oee = sRows.reduce((a, r) => a + r.oee_pct * r.batches, 0) / (batches || 1);
      return {
        shift,
        oee: Number(oee.toFixed(1)),
        scrapRate: Number(((scrap / (units || 1)) * 100).toFixed(2)),
      };
    });
  }, []);

  const answerQuestion = (q: string) => {
    const query = q.toLowerCase();
    const topRisk = plantData.ml.machine_radar[0];
    const secondRisk = plantData.ml.machine_radar[1];
    const worstShift = [...shiftSummary].sort((a, b) => a.oee - b.oee)[0];
    const bestShift = [...shiftSummary].sort((a, b) => b.oee - a.oee)[0];
    const topDriver = plantData.ml.feature_importance[0];
    const secondDriver = plantData.ml.feature_importance[1];
    const topPareto = plantData.pareto[0];
    const bestBench = plantData.ml.benchmarks.find((b) => b.model === plantData.ml.best_model)!;

    if (query.includes('máquina') || query.includes('maquina') || query.includes('machine') || query.includes('risco') || query.includes('risk') || query.includes('riesgo')) {
      if (language === 'pt') {
        setAnswer(
          `Alerta prioritário: ${topRisk.machine_id} (${topRisk.machine_type} — ${topRisk.line_id}) lidera o radar dos últimos 7 dias com risco médio de ${topRisk.avg_risk_pct}% (pico de ${topRisk.peak_risk_pct}%). Fator dominante: ${topRisk.top_driver.pt} (vibração média ${topRisk.avg_vibration} mm/s, ${topRisk.hours_since_pm}h desde a última preventiva). Em segundo lugar em estado de atenção está ${secondRisk.machine_id} (${secondRisk.avg_risk_pct}%). Ação recomendada: antecipar inspeção de rolamentos e recalibração térmica na próxima janela de setup.`
        );
      } else if (language === 'en') {
        setAnswer(
          `Top alert: ${topRisk.machine_id} (${topRisk.machine_type} — ${topRisk.line_id}) leads the 7-day predictive radar with ${topRisk.avg_risk_pct}% average risk (${topRisk.peak_risk_pct}% peak). Dominant driver: ${topRisk.top_driver.en} (avg vibration ${topRisk.avg_vibration} mm/s, ${topRisk.hours_since_pm}h since last PM). Runner-up on watch: ${secondRisk.machine_id} (${secondRisk.avg_risk_pct}%). Recommended action: schedule preventive bearing inspection and thermal recalibration at the next changeover.`
        );
      } else {
        setAnswer(
          `Alerta prioritaria: ${topRisk.machine_id} (${topRisk.machine_type} — ${topRisk.line_id}) lidera el radar de 7 días con ${topRisk.avg_risk_pct}% de riesgo medio (pico de ${topRisk.peak_risk_pct}%). Factor dominante: ${topRisk.top_driver.es} (vibración media ${topRisk.avg_vibration} mm/s, ${topRisk.hours_since_pm}h desde la última preventiva). En segundo lugar en atención está ${secondRisk.machine_id} (${secondRisk.avg_risk_pct}%). Acción recomendada: anticipar inspección mecánica y recalibración térmica en el próximo cambio de molde.`
        );
      }
      return;
    }

    if (query.includes('turno') || query.includes('shift')) {
      if (language === 'pt') {
        setAnswer(
          `O turno mais crítico é ${worstShift.shift}, com OEE médio de ${worstShift.oee}% e taxa de refugo de ${worstShift.scrapRate}% — contra ${bestShift.oee}% de OEE e ${bestShift.scrapRate}% de refugo no ${bestShift.shift}. Recomendação Lean/PDCA: padronizar o checklist de passagem de turno e monitoramento térmico no início do turno noturno.`
        );
      } else if (language === 'en') {
        setAnswer(
          `The most constrained shift is ${worstShift.shift}, averaging ${worstShift.oee}% OEE and ${worstShift.scrapRate}% scrap rate—compared to ${bestShift.oee}% OEE and ${bestShift.scrapRate}% scrap during ${bestShift.shift}. Recommended Lean/PDCA action: standardize shift-handover thermal checklists and automated drift alerts overnight.`
        );
      } else {
        setAnswer(
          `El turno más crítico es ${worstShift.shift}, con OEE promedio de ${worstShift.oee}% y tasa de refugo de ${worstShift.scrapRate}% — frente a ${bestShift.oee}% de OEE y ${bestShift.scrapRate}% de refugo en ${bestShift.shift}. Recomendación Lean/PDCA: estandarizar el checklist de cambio de turno y alertas térmicas nocturnas.`
        );
      }
      return;
    }

    if (query.includes('roi') || query.includes('retorno') || query.includes('econom') || query.includes('ahorr') || query.includes('saving')) {
      if (language === 'pt') {
        setAnswer(
          `Com o modelo ${plantData.ml.best_model} (PR-AUC ${bestBench.pr_auc}, Precisão ${(bestBench.precision * 100).toFixed(1)}%, Recall ${(bestBench.recall * 100).toFixed(1)}%), a simulação conservadora (mitigando 35% das perdas de refugo e paradas nos eventos capturados) estima uma economia anual de US$ ${plantData.ml.est_annual_savings_usd.toLocaleString('en-US')}. Somente o refugo de matéria-prima somou US$ ${plantData.overall.scrap_cost_6m_usd.toLocaleString('en-US')} em 6 meses.`
        );
      } else if (language === 'en') {
        setAnswer(
          `Using ${plantData.ml.best_model} (PR-AUC ${bestBench.pr_auc}, Precision ${(bestBench.precision * 100).toFixed(1)}%, Recall ${(bestBench.recall * 100).toFixed(1)}%), a conservative simulation (mitigating 35% of scrap + unplanned downtime on caught events) estimates US$ ${plantData.ml.est_annual_savings_usd.toLocaleString('en-US')}/year in preventive savings. Raw-material scrap alone totaled US$ ${plantData.overall.scrap_cost_6m_usd.toLocaleString('en-US')} over 6 months.`
        );
      } else {
        setAnswer(
          `Con el modelo ${plantData.ml.best_model} (PR-AUC ${bestBench.pr_auc}, Precisión ${(bestBench.precision * 100).toFixed(1)}%, Recall ${(bestBench.recall * 100).toFixed(1)}%), una simulación conservadora (mitigando 35% de pérdidas en eventos detectados) estima US$ ${plantData.ml.est_annual_savings_usd.toLocaleString('en-US')}/año de ahorro preventivo. Solo el desperdicio de materia prima sumó US$ ${plantData.overall.scrap_cost_6m_usd.toLocaleString('en-US')} en 6 meses.`
        );
      }
      return;
    }

    // Default: Root causes & Pareto summary
    if (language === 'pt') {
      setAnswer(
        `No modelo preditivo (Permutation Importance no conjunto out-of-time), os 2 principais fatores de risco são ${topDriver.label.pt} (${topDriver.importance_pct}%) e ${secondDriver.label.pt} (${secondDriver.importance_pct}%). No Pareto de paradas da planta, a maior perda de tempo vem de "${topPareto.downtime_reason}" (${topPareto.share_pct}% do total de paradas, ${topPareto.events} ocorrências). O OEE geral da planta está em ${plantData.overall.oee_pct}%.`
      );
    } else if (language === 'en') {
      setAnswer(
        `In out-of-time permutation importance, the top two failure/scrap drivers are ${topDriver.label.en} (${topDriver.importance_pct}%) and ${secondDriver.label.en} (${secondDriver.importance_pct}%). In the plant downtime Pareto, "${topPareto.downtime_reason}" accounts for ${topPareto.share_pct}% of total downtime (${topPareto.events} events). Overall plant OEE stands at ${plantData.overall.oee_pct}%.`
      );
    } else {
      setAnswer(
        `En la importancia de variables out-of-time, los dos mayores impulsores de fallas y refugo son ${topDriver.label.es} (${topDriver.importance_pct}%) y ${secondDriver.label.es} (${secondDriver.importance_pct}%). En el Pareto de paradas, "${topPareto.downtime_reason}" explica el ${topPareto.share_pct}% del tiempo detenido (${topPareto.events} eventos). El OEE general está en ${plantData.overall.oee_pct}%.`
      );
    }
  };

  if (!isOpen) return null;

  const statusColor = (status: string) => {
    if (status === 'CRITICAL') return 'text-red-300 bg-red-500/15 border-red-500/35';
    if (status === 'WATCH') return 'text-amber-300 bg-amber-500/15 border-amber-500/35';
    return 'text-emerald-300 bg-emerald-500/15 border-emerald-500/35';
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="plantops-demo-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#101014] border border-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 bg-[#101014]/95 backdrop-blur-xl border-b border-border px-5 sm:px-7 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-accent-light bg-accent/10 border border-accent/25 px-2.5 py-0.5 rounded-full mb-1.5">
                <Factory className="w-3.5 h-3.5" />
                {copy.badge}
              </div>
              <h3 id="plantops-demo-title" className="text-lg sm:text-xl font-bold font-heading text-white">
                {copy.title}
              </h3>
              <p className="text-xs text-text-muted mt-0.5">{copy.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="p-2 rounded-lg bg-card border border-border text-text-muted hover:text-white hover:border-accent/40 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mt-4">
            {(
              [
                { id: 'oee', label: copy.tabOee, icon: BarChart3 },
                { id: 'ml', label: copy.tabMl, icon: Cpu },
                { id: 'assistant', label: copy.tabAssistant, icon: Sparkles },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-accent text-page border-accent'
                      : 'bg-card border-border text-text-muted hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* TAB 1: OEE & SCRAP (SQL) */}
          {activeTab === 'oee' && (
            <>
              {/* Interactive Filters */}
              <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-xl bg-card border border-border">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-text-muted">{copy.lineFilter}</span>
                  <select
                    value={selectedLine}
                    onChange={(e) => setSelectedLine(e.target.value)}
                    className="bg-page border border-border rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-accent"
                  >
                    <option value="ALL">{copy.allLines}</option>
                    {plantData.meta.lines.map((line) => (
                      <option key={line} value={line}>
                        {line}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-text-muted">{copy.shiftFilter}</span>
                  <select
                    value={selectedShift}
                    onChange={(e) => setSelectedShift(e.target.value)}
                    className="bg-page border border-border rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-accent"
                  >
                    <option value="ALL">{copy.allShifts}</option>
                    {plantData.meta.shifts.map((shift) => (
                      <option key={shift} value={shift}>
                        {shift}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 6 Live Filtered KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3.5 rounded-xl bg-accent/10 border border-accent/35">
                  <div className="text-[11px] font-mono text-accent-light">{copy.kpiOee}</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">
                    {aggregated.oeePct}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-card border border-border">
                  <div className="text-[11px] font-mono text-text-muted">{copy.kpiAvail}</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">
                    {aggregated.availPct}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-card border border-border">
                  <div className="text-[11px] font-mono text-text-muted">{copy.kpiPerf}</div>
                  <div className="text-2xl font-bold font-heading text-white mt-1">
                    {aggregated.perfPct}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-card border border-border">
                  <div className="text-[11px] font-mono text-text-muted">{copy.kpiQual}</div>
                  <div className="text-2xl font-bold font-heading text-emerald-300 mt-1">
                    {aggregated.qualPct}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-card border border-border">
                  <div className="text-[11px] font-mono text-text-muted">{copy.kpiScrap}</div>
                  <div className="text-2xl font-bold font-heading text-amber-300 mt-1">
                    {aggregated.scrapRatePct}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-card border border-border">
                  <div className="text-[11px] font-mono text-text-muted">{copy.kpiLoss}</div>
                  <div className="text-xl font-bold font-heading text-red-300 mt-1">
                    US$ {aggregated.totalScrapCost.toLocaleString('en-US')}
                  </div>
                </div>
              </div>

              {/* Machine Breakdown Table */}
              <div className="rounded-xl bg-card border border-border overflow-hidden">
                <div className="px-4 py-3 border-b border-border text-xs font-mono uppercase tracking-wider text-accent-light">
                  {copy.machineTableTitle}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-page/70 text-text-muted font-mono">
                      <tr>
                        <th className="py-2.5 px-4">{copy.colMachine}</th>
                        <th className="py-2.5 px-4">{copy.colOee}</th>
                        <th className="py-2.5 px-4">{copy.colScrap}</th>
                        <th className="py-2.5 px-4">{copy.colStops}</th>
                        <th className="py-2.5 px-4">{copy.colMttr}</th>
                        <th className="py-2.5 px-4 text-right">{copy.colLoss}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {aggregated.machines.map((m) => (
                        <tr key={m.machine_id} className="hover:bg-card-hover/60">
                          <td className="py-2.5 px-4">
                            <div className="font-semibold text-white">{m.machine_id}</div>
                            <div className="text-[11px] text-text-muted">{m.machine_type}</div>
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-semibold text-white w-11">
                                {m.oee_pct}%
                              </span>
                              <div className="w-20 h-1.5 rounded-full bg-page overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    m.oee_pct < 78 ? 'bg-amber-400' : 'bg-emerald-400'
                                  }`}
                                  style={{ width: `${Math.min(100, m.oee_pct)}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-amber-300">
                            {m.scrap_rate_pct}%
                          </td>
                          <td className="py-2.5 px-4 font-mono text-zinc-300">{m.stops}</td>
                          <td className="py-2.5 px-4 font-mono text-zinc-300">{m.mttr_min}m</td>
                          <td className="py-2.5 px-4 font-mono text-right text-zinc-200">
                            US$ {Math.round(m.scrap_cost).toLocaleString('en-US')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Downtime Pareto */}
              <div className="rounded-xl bg-card border border-border p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-light mb-4">
                  <Clock className="w-4 h-4" />
                  {copy.paretoTitle}
                </div>
                <div className="space-y-3">
                  {plantData.pareto.map((item) => (
                    <div key={item.downtime_reason}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-zinc-200 font-medium">{item.downtime_reason}</span>
                        <span className="font-mono text-text-muted">
                          {item.share_pct}% ({Math.round(item.total_min / 60)}h • {item.events}x)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-page overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-orange-300"
                          style={{ width: `${item.share_pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 2: PREDICTIVE ML & MACHINE RISK RADAR */}
          {activeTab === 'ml' && (
            <>
              {/* ROI Banner + Benchmark Table */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 mb-2">
                      <DollarSign className="w-4 h-4" />
                      {copy.mlRoiLabel}
                    </div>
                    <div className="text-3xl font-bold font-heading text-white">
                      US$ {plantData.ml.est_annual_savings_usd.toLocaleString('en-US')}/yr
                    </div>
                  </div>
                  <p className="text-xs text-zinc-300 mt-3 leading-relaxed">{copy.mlRoiSub}</p>
                </div>

                <div className="lg:col-span-2 rounded-xl bg-card border border-border overflow-hidden">
                  <div className="px-4 py-3 border-b border-border text-xs font-mono uppercase tracking-wider text-accent-light">
                    {copy.mlBenchTitle}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-page/70 text-text-muted font-mono">
                        <tr>
                          <th className="py-2.5 px-4">Model</th>
                          <th className="py-2.5 px-3">ROC-AUC</th>
                          <th className="py-2.5 px-3">PR-AUC</th>
                          <th className="py-2.5 px-3">Recall</th>
                          <th className="py-2.5 px-3">Precision</th>
                          <th className="py-2.5 px-3">F1</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 font-mono">
                        {plantData.ml.benchmarks.map((b) => {
                          const isBest = b.model === plantData.ml.best_model;
                          return (
                            <tr
                              key={b.model}
                              className={isBest ? 'bg-accent/10 text-white' : 'text-zinc-300'}
                            >
                              <td className="py-2.5 px-4 font-sans font-semibold">
                                {b.model}
                                {isBest && (
                                  <span className="ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-accent text-page">
                                    BEST
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3">{b.roc_auc.toFixed(3)}</td>
                              <td className="py-2.5 px-3 text-accent-light font-semibold">
                                {b.pr_auc.toFixed(3)}
                              </td>
                              <td className="py-2.5 px-3">{b.recall.toFixed(3)}</td>
                              <td className="py-2.5 px-3">{b.precision.toFixed(3)}</td>
                              <td className="py-2.5 px-3">{b.f1.toFixed(3)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Root-Cause Permutation Importance */}
              <div className="rounded-xl bg-card border border-border p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-light mb-4">
                  <Activity className="w-4 h-4" />
                  {copy.driversTitle}
                </div>
                <div className="space-y-3">
                  {plantData.ml.feature_importance.slice(0, 6).map((fi) => (
                    <div key={fi.feature}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-zinc-200 font-medium">{fi.label[language]}</span>
                        <span className="font-mono text-accent-light font-semibold">
                          {fi.importance_pct}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-page overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent via-orange-400 to-amber-200"
                          style={{ width: `${Math.max(3, fi.importance_pct * 2)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7-Day Machine Risk Radar */}
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-accent-light mb-3">
                  {copy.radarTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {plantData.ml.machine_radar.map((m) => (
                    <div
                      key={m.machine_id}
                      className="p-4 rounded-xl bg-card border border-border flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <div className="font-bold text-white text-sm">{m.machine_id}</div>
                          <div className="text-[11px] text-text-muted">{m.machine_type}</div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${statusColor(
                            m.status
                          )}`}
                        >
                          {m.status === 'HEALTHY' ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          {copy.statusMap[m.status as keyof typeof copy.statusMap]}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-2xl font-bold font-heading text-white">
                          {m.avg_risk_pct}%
                        </span>
                        <span className="text-[11px] font-mono text-text-muted">
                          peak {m.peak_risk_pct}%
                        </span>
                      </div>

                      <div className="text-xs text-text-muted border-t border-border/60 pt-2.5 space-y-1">
                        <div>
                          <span className="text-zinc-400">{copy.driverLabel}</span>{' '}
                          <span className="text-zinc-200 font-medium">
                            {m.top_driver[language]}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-zinc-400">
                          Vib: {m.avg_vibration} mm/s • PM: {m.hours_since_pm}h • Scrap:{' '}
                          {m.scrap_rate_pct}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 3: PLANT AI INSIGHTS Q&A */}
          {activeTab === 'assistant' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-card border border-border">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-light mb-3">
                  <Sparkles className="w-4 h-4" />
                  {copy.assistantTitle}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {copy.quickQuestions.map((qq) => (
                    <button
                      key={qq}
                      type="button"
                      onClick={() => {
                        setQuestion(qq);
                        answerQuestion(qq);
                      }}
                      className="text-left text-xs px-3 py-2 rounded-lg bg-page border border-border hover:border-accent/50 text-zinc-200 hover:text-accent-light transition-colors cursor-pointer"
                    >
                      {qq}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (question.trim()) answerQuestion(question);
                  }}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={copy.assistantPlaceholder}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-page border border-border text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-page font-semibold text-sm hover:bg-accent-light transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {copy.askBtn}
                  </button>
                </form>
              </div>

              {answer && (
                <div className="p-5 rounded-xl bg-accent/10 border border-accent/30 text-sm text-zinc-100 leading-relaxed">
                  {answer}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantOpsDemoModal;
