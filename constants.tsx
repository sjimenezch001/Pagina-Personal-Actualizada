import {
  Database,
  Factory,
  BarChart3,
  Activity,
  Users,
  Linkedin,
  Github,
  Mail,
} from 'lucide-react';
import {
  Project,
  SkillPillar,
  SocialLink,
  Translation,
  Language,
  ExperienceItem,
  CertificationItem,
} from './types';

export const EMAIL_ADDRESS = 'santiago.jimenezc@outlook.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/santiago-a-jimenez';
export const GITHUB_URL = 'https://github.com/sjimenezch001';

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', url: LINKEDIN_URL, icon: Linkedin },
  { platform: 'GitHub', url: GITHUB_URL, icon: Github },
  { platform: 'Email', url: `mailto:${EMAIL_ADDRESS}`, icon: Mail },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'IBM Data Science Professional Certificate', issuer: 'IBM' },
  { name: 'IBM Data Analyst Professional Certificate', issuer: 'IBM' },
  { name: 'Applied Data Science with Python', issuer: 'University of Michigan / Coursera' },
  { name: 'Data Analyst in Power BI', issuer: 'DataCamp' },
];

export const SKILL_PILLARS: Record<Language, SkillPillar[]> = {
  pt: [
    {
      title: 'Dados, BI & Ciência de Dados',
      subtitle: 'Do dado bruto a dashboards executivos e modelos preditivos',
      icon: Database,
      items: [
        'Python',
        'SQL & PostgreSQL',
        'Power BI & DAX',
        'ETL & Automação',
        'Machine Learning Supervisionado',
        'Análise Estatística',
        'Testes de Hipóteses & Regressão',
        'KPIs & Dashboards',
        'AWS',
        'Excel Avançado',
      ],
    },
    {
      title: 'Engenharia de Produção & Processos',
      subtitle: '9 anos em manufatura de plásticos, manutenção, redução de perdas e qualidade',
      icon: Factory,
      items: [
        'Lean Manufacturing',
        'Melhoria Contínua & PDCA',
        '5S & Kanban',
        '5 Porquês & Ishikawa (RCA)',
        'ISO 9001 & Padronização',
        'Análise de Custos & Refugo',
        'Gestão Visual',
        'SAP ERP',
        'Segurança Industrial',
        'Indicadores Operacionais',
      ],
    },
  ],
  en: [
    {
      title: 'Data, BI & Data Science',
      subtitle: 'From raw data to executive dashboards and predictive models',
      icon: Database,
      items: [
        'Python',
        'SQL & PostgreSQL',
        'Power BI & DAX',
        'ETL & Automation',
        'Supervised Machine Learning',
        'Statistical Analysis',
        'Hypothesis Testing & Regression',
        'KPI Dashboards',
        'AWS',
        'Advanced Excel',
      ],
    },
    {
      title: 'Industrial Engineering & Quality',
      subtitle: '9 years in plastics manufacturing, maintenance, waste reduction, and ISO 9001',
      icon: Factory,
      items: [
        'Lean Manufacturing',
        'Continuous Improvement & PDCA',
        '5S & Kanban',
        '5 Whys & Ishikawa (RCA)',
        'ISO 9001 & Standardization',
        'Cost & Waste Analysis',
        'Visual Management',
        'SAP ERP',
        'Industrial Safety',
        'Operational KPIs',
      ],
    },
  ],
  es: [
    {
      title: 'Datos, BI y Ciencia de Datos',
      subtitle: 'De datos crudos a dashboards ejecutivos y modelos predictivos',
      icon: Database,
      items: [
        'Python',
        'SQL y PostgreSQL',
        'Power BI y DAX',
        'ETL y Automatización',
        'Machine Learning Supervisado',
        'Análisis Estadístico',
        'Pruebas de Hipótesis y Regresión',
        'Dashboards de KPIs',
        'AWS',
        'Excel Avanzado',
      ],
    },
    {
      title: 'Ingeniería Industrial y Calidad',
      subtitle: '9 años en manufactura de plásticos, mantenimiento, reducción de desperdicios e ISO 9001',
      icon: Factory,
      items: [
        'Lean Manufacturing',
        'Mejora Continua y PDCA',
        '5S y Kanban',
        '5 Porqués e Ishikawa (RCA)',
        'ISO 9001 y Estandarización',
        'Análisis de Costos y Desperdicios',
        'Gestión Visual',
        'SAP ERP',
        'Seguridad Industrial',
        'KPIs Operacionales',
      ],
    },
  ],
};

export const EXPERIENCE: Record<Language, ExperienceItem[]> = {
  pt: [
    {
      company: 'Saludsa',
      location: 'Equador',
      role: 'Cientista de Dados e Analista de Business Intelligence',
      period: '09/2024 – 02/2026',
      highlight: '+14% de desempenho em modelo de ML',
      bullets: [
        'Otimizei modelo de Machine Learning para apoiar o diagnóstico preventivo por imagens médicas em pacientes com risco de câncer uterino, alcançando melhoria de 14% no desempenho sobre o modelo anterior.',
        'Desenvolvi análises estatísticas e modelagem preditiva para apoiar previsões operacionais e planejamento empresarial.',
        'Automatizei relatórios gerenciais e estruturei rotinas de integração, transformação e validação de dados com Python e SQL.',
      ],
    },
    {
      company: 'Veris S.A.',
      location: 'Equador',
      role: 'Analista de Dados e Business Intelligence',
      period: '09/2022 – 08/2024',
      highlight: '+15% de utilização de serviços médicos',
      bullets: [
        'Atuei na redução do tempo de espera por consultas e no aumento de 15% na utilização dos serviços de um centro médico usando testes de hipóteses, regressão e Machine Learning supervisionado.',
        'Desenvolvi dashboards em Power BI, relatórios gerenciais e KPIs de desempenho operacional com SQL e Python.',
        'Identifiquei tendências e desvios operacionais, automatizei reportes periódicos e apoiei o controle de qualidade dos dados.',
      ],
    },
    {
      company: 'Plásticos del Litoral Plastlit S.A.',
      location: 'Guayaquil, Equador',
      role: 'Analista de Processos, Qualidade e Engenharia Industrial',
      period: '03/2017 – 08/2022',
      highlight: '-8% desperdício • US$ 450 mil/ano economizados',
      bullets: [
        'Reduzi em 8% os desperdícios de produção, gerando economia anual estimada de US$ 450 mil em matérias-primas, por meio de análise de consumo e melhoria contínua.',
        'Implementei Lean Manufacturing, PDCA, 5S e Kanban para organização fabril, gestão visual e fluxo de materiais; conduzi análises de causa raiz com 5 Porquês e Ishikawa.',
        'Colaborei com equipes de 8 a 12 pessoas em padronização de processos, documentação técnica e gestão da qualidade ISO 9001, além de análise de custos e KPIs produtivos.',
      ],
    },
    {
      company: 'Plásticos del Litoral Plastlit S.A.',
      location: 'Guayaquil, Equador',
      role: 'Coordenador de Segurança Industrial e Processos',
      period: '01/2015 – 02/2017',
      highlight: 'KPIs de planta & SAP ERP',
      bullets: [
        'Monitorei indicadores de processo e riscos operacionais em planta industrial, apoiando melhorias operacionais e utilizando SAP ERP para gestão de materiais e ordens.',
      ],
    },
    {
      company: 'Plásticos Panamericanos PLAPASA S.A.',
      location: 'Guayaquil, Equador',
      role: 'Técnico Elétrico e Eletrônico',
      period: '01/2013 – 12/2014',
      highlight: 'Manutenção & Instrumentação',
      bullets: [
        'Realizei manutenção elétrica e eletrônica preventiva e corretiva em equipamentos de planta industrial de plásticos, reparo e soldagem de componentes em placas eletrônicas e medições com instrumentação industrial.',
      ],
    },
  ],
  en: [
    {
      company: 'Saludsa',
      location: 'Ecuador',
      role: 'Data Scientist & Business Intelligence Analyst',
      period: 'Sep 2024 – Feb 2026',
      highlight: '+14% ML model performance gain',
      bullets: [
        'Optimized a machine learning model supporting preventive diagnosis via medical image analysis for patients at risk of uterine cancer, achieving a 14% performance improvement over the previous model.',
        'Applied statistical analysis and predictive modeling to support operational forecasting and business planning.',
        'Automated reporting workflows and built data integration, transformation, and validation routines using Python and SQL.',
      ],
    },
    {
      company: 'Veris S.A.',
      location: 'Ecuador',
      role: 'Data & Business Intelligence Analyst',
      period: 'Sep 2022 – Aug 2024',
      highlight: '+15% healthcare service utilization',
      bullets: [
        'Reduced medical appointment waiting times and increased healthcare service utilization by 15% at a medical center using hypothesis testing, regression analysis, and supervised machine learning.',
        'Developed Power BI dashboards, management reports, and operational KPIs using SQL and Python.',
        'Identified operational trends and deviations, automated recurring reporting, and supported data quality control.',
      ],
    },
    {
      company: 'Plásticos del Litoral Plastlit S.A.',
      location: 'Guayaquil, Ecuador',
      role: 'Process, Quality & Industrial Engineer',
      period: 'Mar 2017 – Aug 2022',
      highlight: '-8% waste • US$450K/yr estimated savings',
      bullets: [
        'Reduced manufacturing waste by 8% (estimated US$450,000 in annual raw-material savings) through consumption analysis and continuous improvement initiatives.',
        'Applied Lean Manufacturing, PDCA, 5S, and Kanban for workplace organization, visual management, and material flow; led Root Cause Analysis using 5 Whys and Ishikawa.',
        'Collaborated with teams of 8–12 on ISO 9001 compliance, process standardization, operational costs, and KPI reporting for management decisions.',
      ],
    },
    {
      company: 'Plásticos del Litoral Plastlit S.A.',
      location: 'Guayaquil, Ecuador',
      role: 'Industrial Safety & Process Coordinator',
      period: 'Jan 2015 – Feb 2017',
      highlight: 'Plant KPIs & SAP ERP',
      bullets: [
        'Monitored plant KPIs and operational risks, supported continuous improvements, and used SAP ERP for materials and order management.',
      ],
    },
    {
      company: 'Plásticos Panamericanos PLAPASA S.A.',
      location: 'Guayaquil, Ecuador',
      role: 'Electrical & Electronics Technician',
      period: 'Jan 2013 – Dec 2014',
      highlight: 'Maintenance & Instrumentation',
      bullets: [
        'Performed preventive and corrective electrical and electronic maintenance on plastics plant equipment, circuit board component repair/soldering, and measurements using industrial instrumentation.',
      ],
    },
  ],
  es: [
    {
      company: 'Saludsa',
      location: 'Ecuador',
      role: 'Científico de Datos y Analista de Business Intelligence',
      period: '09/2024 – 02/2026',
      highlight: '+14% de mejora en modelo de ML',
      bullets: [
        'Optimicé un modelo de Machine Learning para apoyar el diagnóstico preventivo mediante análisis de imágenes médicas en pacientes con riesgo de cáncer uterino, logrando una mejora del 14% en desempeño frente al modelo anterior.',
        'Apliqué análisis estadístico y modelado predictivo para respaldar pronósticos y planificación empresarial.',
        'Automaticé reportes e implementé procesos de integración, transformación y validación de datos con Python y SQL.',
      ],
    },
    {
      company: 'Veris S.A.',
      location: 'Ecuador',
      role: 'Analista de Datos y Business Intelligence',
      period: '09/2022 – 08/2024',
      highlight: '+15% en utilización de servicios médicos',
      bullets: [
        'Contribuí a reducir los tiempos de espera en consultas y aumentar en 15% la utilización de servicios en un centro médico mediante pruebas de hipótesis, regresión y Machine Learning supervisado.',
        'Desarrollé dashboards en Power BI, reportes gerenciales y KPIs operacionales usando SQL y Python.',
        'Identifiqué tendencias y desviaciones operacionales, automaticé reportes y apoyé el control de calidad de los datos.',
      ],
    },
    {
      company: 'Plásticos del Litoral Plastlit S.A.',
      location: 'Guayaquil, Ecuador',
      role: 'Ingeniero Industrial / Analista de Procesos y Calidad',
      period: '03/2017 – 08/2022',
      highlight: '-8% desperdicio • US$ 450 mil/año ahorrados',
      bullets: [
        'Reduje en 8% los desperdicios de producción, con un ahorro anual estimado de US$ 450,000 en materias primas, mediante análisis de consumo y proyectos de mejora continua.',
        'Apliqué Lean Manufacturing, PDCA, 5S y Kanban para organización de planta, gestión visual y flujo de materiales; conduje análisis de causa raíz con 5 Porqués e Ishikawa.',
        'Colaboré con equipos de 8 a 12 personas en estandarización, documentación ISO 9001, análisis de costos, riesgos y KPIs para decisiones gerenciales.',
      ],
    },
    {
      company: 'Plásticos del Litoral Plastlit S.A.',
      location: 'Guayaquil, Ecuador',
      role: 'Coordinador de Seguridad Industrial y Procesos',
      period: '01/2015 – 02/2017',
      highlight: 'KPIs de planta y SAP ERP',
      bullets: [
        'Monitoreé indicadores y riesgos operacionales, apoyando mejoras en planta y utilizando SAP ERP para la gestión de materiales y órdenes.',
      ],
    },
    {
      company: 'Plásticos Panamericanos PLAPASA S.A.',
      location: 'Guayaquil, Ecuador',
      role: 'Técnico Eléctrico y Electrónico',
      period: '01/2013 – 12/2014',
      highlight: 'Mantenimiento e Instrumentación',
      bullets: [
        'Ejecuté mantenimiento eléctrico y electrónico preventivo/correctivo en planta de plásticos, reparación y soldadura de componentes en placas electrónicas y mediciones con instrumentación industrial.',
      ],
    },
  ],
};

export const PROJECTS: Record<Language, Project[]> = {
  pt: [
    {
      id: 'plantops-ai',
      title: 'PlantOps AI — OEE Industrial & Manutenção Preditiva',
      subtitle: 'Manufatura de plásticos • Controle de OEE, refugo e alerta antecipado de falhas',
      description:
        'Sistema de analítica industrial e manutenção preditiva criado para reduzir paradas inesperadas e desperdício de resina em linhas de injeção, extrusão e sopro. Combina cálculo de OEE e Pareto de paradas em SQL com Machine Learning para antecipar falhas por máquina — testável na demo interativa.',
      dataScope:
        '6.480 lotes produtivos (6 máquinas, 3 turnos, 180 dias) • SQL, Python, Scikit-Learn & Jupyter',
      keyResult:
        'Antecipa lotes críticos (ROC-AUC 0,928) ligados a vibração e desvio térmico — economia estimada em US$ 107,5 mil/ano.',
      problem:
        'Em plantas de injeção e extrusão de plásticos, paradas não programadas e picos de refugo consomem dezenas de milhares de dólares em resina e horas-máquina antes de aparecerem no fechamento mensal.',
      approach:
        'Estruturei banco relacional com consultas SQL reproduzíveis (OEE = Disponibilidade × Performance × Qualidade, MTTR e Pareto) acopladas a um benchmark cronológico sem data leakage (Logistic Regression, Random Forest e HistGradientBoosting) com Permutation Importance.',
      impact:
        'HistGradientBoosting atingiu ROC-AUC de 0,928 e PR-AUC de 0,864 (Precisão 81,2%, Recall 74,1%), identificando Vibração RMS (42,9%) e Desvio Térmico (25,0%) como principais causas raiz — com economia preventiva estimada em US$ 107.515/ano.',
      metricBadge: 'ROC-AUC 0,928 • Demo ao Vivo',
      year: '2026',
      tags: ['Python', 'SQL', 'Scikit-Learn', 'OEE / Lean', 'Manutenção Preditiva', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/plantops-ai',
      notebookLink: 'https://github.com/sjimenezch001/plantops-ai/blob/main/notebooks/plantops_analysis.ipynb',
      icon: Factory,
      category: 'Machine Learning',
      featured: true,
      coverImage: '/images/plantops-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'retailpulse-ai',
      title: 'RetailPulse AI — Inteligência de Vendas & Previsão de Demanda',
      subtitle: 'Varejo multi-loja • Arquitetura de dados, Power BI, previsão LightGBM e AWS',
      description:
        'Plataforma completa de BI e previsão de demanda para varejo de alto volume, desenhada para manter vendas, estoque e projeções reconciliados sem planilhas divergentes. Reúne 3 dashboards executivos em Power BI, backtest de demanda e um assistente analítico auditável com bloqueio contra respostas sem base.',
      dataScope:
        '4,53M de unidades de varejo (piloto M5) • DuckDB/SQL, Python, LightGBM, Power BI, FastAPI & AWS',
      keyResult:
        'LightGBM reduziu o erro de previsão (WMAPE) em -4,66 pp frente à média móvel, validado por 440 testes e AWS Glue/Athena.',
      problem:
        'Em operações de varejo com centenas de SKUs, indicadores divergentes entre planilhas, relatórios BI e previsões de demanda reduzem a confiança comercial e escondem trade-offs de erro.',
      approach:
        'Pipeline reproduzível (Parquet → pandas → DuckDB → MLflow/LightGBM L1) com 440 testes (88,15% cobertura), 3 páginas Power BI, assistente com guardrails (36/36 evals) e validação real em AWS Glue 5.0 Spark + Athena (sa-east-1).',
      impact:
        '4.530.250 unidades observadas reconciliadas entre SQL e Power BI; LightGBM melhorou o WMAPE em -4,66 pp sobre a média móvel em todos os segmentos, com documentação transparente do trade-off de RMSE.',
      metricBadge: '4,53M unidades • Demo ao Vivo',
      year: '2026',
      tags: ['Power BI', 'DuckDB / SQL', 'LightGBM', 'Python', 'AWS Glue & Athena', 'FastAPI'],
      link: 'https://github.com/sjimenezch001/retailpulse-ai',
      icon: BarChart3,
      category: 'BI & Analytics',
      featured: true,
      coverImage: '/images/retailpulse-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'churnguard-analytics',
      title: 'ChurnGuard Analytics — Previsão de Churn & ROI de Retenção',
      subtitle: 'Assinaturas & telecom • Probabilidade de cancelamento ligada ao retorno financeiro',
      description:
        'Projeto de retenção de clientes que vai além de prever quem pode cancelar: calcula o ponto de corte exato que maximiza o lucro líquido da campanha. Na demo interativa, é possível mover o limiar de risco e ver o impacto imediato em custo, cobertura e receita protegida.',
      dataScope:
        '7.032 contas IBM Telco • Python, Scikit-Learn (modelos calibrados), simulação de ROI & Jupyter',
      keyResult:
        'Limiar otimizado em 0,35 eleva o recall para 71,5% e projeta +US$ 69.615 (+84,7% ROI) em 6 meses.',
      problem:
        'Otimizar modelos de churn apenas por acurácia ou limiar padrão 0,50 desperdiça verba comercial ou deixa clientes de alto valor cancelarem sem intervenção.',
      approach:
        'Benchmark sem data leakage (Logistic Regression, Random Forest e HistGradientBoosting calibrados com CalibratedClassifierCV), Permutation Importance e curva econômica de 16 limiares usando MonthlyCharges reais.',
      impact:
        'Calibrar o limiar para 0,35 eleva o recall de 51,4% para 71,5% com 56,9% de precisão, projetando +US$ 69.615 de retorno líquido em 6 meses (Tenure 32,5% e Contrato 32,2% como principais drivers).',
      metricBadge: 'PR-AUC 0,657 • +84,7% ROI',
      year: '2026',
      tags: ['Python', 'Scikit-Learn', 'Calibração', 'ROI / Revenue Ops', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/Portfolio/tree/master/churnguard-analytics',
      notebookLink: 'https://github.com/sjimenezch001/Portfolio/blob/master/churnguard-analytics/notebooks/churnguard_analysis.ipynb',
      icon: Users,
      category: 'Machine Learning',
      hasDemo: true,
    },
    {
      id: 'clinical-risk-ml',
      title: 'ClinicalRisk ML — Triagem Cardíaca Calibrada & Auditoria',
      subtitle: 'Saúde preventiva • Validação rigorosa em amostra pequena e equidade por grupo',
      description:
        'Estudo de apoio à triagem cardíaca preventiva focado em confiabilidade estatística: demonstra por que modelos lineares bem calibrados podem superar árvores complexas em amostras reduzidas. Na demo, alterne entre 3 modos clínicos e audite o desempenho por sexo e idade.',
      dataScope:
        '303 pacientes (Cleveland Heart Disease) • Python, Scikit-Learn, validação cruzada 5×5 & Jupyter',
      keyResult:
        'Regressão Logística L2 liderou com ROC-AUC 0,919; modo Triagem (0,25) atingiu 95,8% de sensibilidade.',
      problem:
        'Em triagem médica preventiva, falsos negativos têm custo crítico e divisões únicas em amostras pequenas (n=303) geram métricas instáveis e modelos mal calibrados.',
      approach:
        'Validação cruzada estratificada repetida 5×5 (25 folds), calibração de probabilidades, comparação de 3 perfis operacionais (Triagem 0,25 / Equilibrado 0,50 / Confirmação 0,72) e auditoria de equidade por sexo e faixa etária.',
      impact:
        'Regressão Logística L2 superou ensembles mais complexos em calibração e AUC; no modo Triagem (0,25) atingiu 95,8% de sensibilidade (reduzindo falsos negativos de 49 para 7).',
      metricBadge: 'ROC-AUC 0,919 • 95,8% Sens.',
      year: '2026',
      tags: ['Python', 'Scikit-Learn', 'Calibração Clínica', 'Fairness Audit', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/Portfolio/tree/master/clinical-risk-ml',
      notebookLink: 'https://github.com/sjimenezch001/Portfolio/blob/master/clinical-risk-ml/notebooks/clinical_risk_analysis.ipynb',
      icon: Activity,
      category: 'Machine Learning',
      hasDemo: true,
    },
  ],
  en: [
    {
      id: 'plantops-ai',
      title: 'PlantOps AI — Industrial OEE & Predictive Maintenance',
      subtitle: 'Plastics manufacturing • Live OEE, scrap tracking & early failure alerts',
      description:
        'An Industry 4.0 analytics and predictive maintenance system built to catch mechanical breakdowns and resin scrap spikes before they stop production lines. Combines SQL OEE and downtime Pareto reporting with leak-free chronological Machine Learning—ready to test in the live demo.',
      dataScope:
        '6,480 production batches (6 machines, 3 shifts, 180 days) • SQL, Python, Scikit-Learn & Jupyter',
      keyResult:
        'Flags high-risk batches (0.928 ROC-AUC) driven by RMS vibration & thermal drift — est. US$107.5K/yr savings.',
      problem:
        'In plastic injection and extrusion plants, unplanned breakdowns and scrap spikes burn tens of thousands of dollars in resin and machine hours long before monthly reports surface them.',
      approach:
        'Built reproducible SQL KPI views (OEE = Availability × Performance × Quality, MTTR, Downtime Pareto) paired with a leak-free chronological ML benchmark (Logistic Regression, Random Forest, HistGradientBoosting) and holdout Permutation Importance.',
      impact:
        'HistGradientBoosting achieved 0.928 ROC-AUC and 0.864 PR-AUC (81.2% Precision, 74.1% Recall), pinpointing RMS Vibration (42.9%) and Thermal Deviation (25.0%) as top root causes—with conservative preventive savings estimated at US$107,515/yr.',
      metricBadge: '0.928 ROC-AUC • Live Interactive Demo',
      year: '2026',
      tags: ['Python', 'SQL', 'Scikit-Learn', 'OEE / Lean', 'Predictive Maintenance', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/plantops-ai',
      notebookLink: 'https://github.com/sjimenezch001/plantops-ai/blob/main/notebooks/plantops_analysis.ipynb',
      icon: Factory,
      category: 'Machine Learning',
      featured: true,
      coverImage: '/images/plantops-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'retailpulse-ai',
      title: 'RetailPulse AI — Retail Sales BI & Demand Forecasting',
      subtitle: 'Multi-store retail • Medallion data pipeline, Power BI, LightGBM & AWS cloud',
      description:
        'An end-to-end retail intelligence platform built to keep sales KPIs, Power BI dashboards, and demand forecasts reconciled under one governed data pipeline. Includes 3 executive Power BI reports, a frozen demand backtest, and a guarded AI assistant that refuses unsupported questions.',
      dataScope:
        '4.53M retail units (M5 pilot) • DuckDB/SQL, Python, LightGBM, Power BI, FastAPI & AWS Glue/Athena',
      keyResult:
        'LightGBM cut forecast error (WMAPE) by -4.66 pp vs rolling mean across all segments, backed by 440 tests & AWS.',
      problem:
        'High-SKU retail teams often struggle with mismatched spreadsheet metrics, unverified forecasts, and opaque AI answers lacking provenance or honest error trade-offs.',
      approach:
        'Built reproducible Bronze/Silver/Gold processing (Parquet → pandas → DuckDB → MLflow/LightGBM L1) backed by 440 passing tests (88.15% coverage), 3 Power BI pages, bounded FastAPI/Ollama assistant, and AWS Glue 5.0 Spark + Athena proof in sa-east-1.',
      impact:
        '4,530,250 observed units reconciled across SQL and Power BI; LightGBM reduced WMAPE by -4.66 pp over rolling mean across all stores, departments, and demand tiers while transparently documenting the RMSE trade-off.',
      metricBadge: '4.53M units • Live Interactive Demo',
      year: '2026',
      tags: ['Power BI', 'DuckDB / SQL', 'LightGBM', 'Python', 'AWS Glue & Athena', 'FastAPI'],
      link: 'https://github.com/sjimenezch001/retailpulse-ai',
      icon: BarChart3,
      category: 'BI & Analytics',
      featured: true,
      coverImage: '/images/retailpulse-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'churnguard-analytics',
      title: 'ChurnGuard Analytics — Customer Churn & Retention ROI',
      subtitle: 'Subscription & telecom • Calibrated churn risk tied directly to retention economics',
      description:
        'A customer retention project that goes beyond predicting cancellations to find the exact decision threshold that maximizes net campaign profit. Use the interactive simulator to adjust the risk cutoff and inspect campaign cost, churn recall, and protected revenue in real time.',
      dataScope:
        '7,032 IBM Telco accounts • Python, Scikit-Learn (calibrated ML), expected-value ROI & Jupyter',
      keyResult:
        'Optimizing the cutoff to 0.35 lifts recall to 71.5% and yields +US$69,615 (+84.7% ROI) over 6 months.',
      problem:
        'Optimizing churn models purely for accuracy or a naive 0.50 cutoff either wastes outreach budget or misses high-MRR accounts before cancellation.',
      approach:
        'Leak-free benchmark (Logistic Regression, Random Forest, HistGradientBoosting with CalibratedClassifierCV), holdout Permutation Importance, and a 16-point ROI curve over actual customer MonthlyCharges.',
      impact:
        'Shifting the operating threshold to 0.35 lifts recall from 51.4% to 71.5% at 56.9% precision, yielding +US$69,615 net expected 6-month return (Tenure 32.5% & Contract 32.2% top drivers).',
      metricBadge: '0.657 PR-AUC • +84.7% ROI',
      year: '2026',
      tags: ['Python', 'Scikit-Learn', 'Calibration', 'ROI / Revenue Ops', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/Portfolio/tree/master/churnguard-analytics',
      notebookLink: 'https://github.com/sjimenezch001/Portfolio/blob/master/churnguard-analytics/notebooks/churnguard_analysis.ipynb',
      icon: Users,
      category: 'Machine Learning',
      hasDemo: true,
    },
    {
      id: 'clinical-risk-ml',
      title: 'ClinicalRisk ML — Calibrated Cardiac Screening & Audit',
      subtitle: 'Preventive healthcare • Small-cohort validation, calibration & demographic fairness audit',
      description:
        'A preventive cardiac risk study focused on statistical rigor—demonstrating why well-calibrated linear models can outperform complex ensembles on small clinical cohorts. Switch between 3 clinical decision modes in the live demo and inspect sex and age subgroup reliability.',
      dataScope:
        '303 patients (Cleveland Heart Disease) • Python, Scikit-Learn, 5×5 repeated CV & Jupyter',
      keyResult:
        'L2 Logistic Regression led with 0.919 ROC-AUC; Screening mode (0.25) reached 95.8% sensitivity (only 7 missed).',
      problem:
        'In preventive clinical triage, missed positive cases carry asymmetric risk and single splits on small cohorts (n=303) produce noisy estimates and poorly calibrated probabilities.',
      approach:
        'Repeated 5×5 Stratified CV (25 folds), probability calibration analysis, 3 clinical decision profiles (Screening 0.25 / Balanced 0.50 / Confirmation 0.72), and sex/age subgroup performance auditing.',
      impact:
        'Regularized Logistic Regression outperformed tree ensembles in AUC and calibration; Screening mode (0.25) achieved 95.8% sensitivity, cutting missed positive cases from 49 down to 7.',
      metricBadge: '0.919 ROC-AUC • 95.8% Sens.',
      year: '2026',
      tags: ['Python', 'Scikit-Learn', 'Clinical Calibration', 'Fairness Audit', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/Portfolio/tree/master/clinical-risk-ml',
      notebookLink: 'https://github.com/sjimenezch001/Portfolio/blob/master/clinical-risk-ml/notebooks/clinical_risk_analysis.ipynb',
      icon: Activity,
      category: 'Machine Learning',
      hasDemo: true,
    },
  ],
  es: [
    {
      id: 'plantops-ai',
      title: 'PlantOps AI — OEE Industrial y Mantenimiento Predictivo',
      subtitle: 'Manufactura de plásticos • Monitoreo de OEE, refugo y alerta temprana de fallas',
      description:
        'Sistema de analítica industrial y mantenimiento predictivo diseñado para anticipar paradas no programadas y picos de desperdicio en líneas de inyección, extrusión y soplado. Combina cálculo de OEE y Pareto de paradas en SQL con Machine Learning cronológico — explorable en la demo interactiva.',
      dataScope:
        '6.480 lotes productivos (6 máquinas, 3 turnos, 180 días) • SQL, Python, Scikit-Learn y Jupyter',
      keyResult:
        'Anticipa lotes críticos (ROC-AUC 0,928) por vibración y desvío térmico — ahorro estimado de US$ 107,5 mil/año.',
      problem:
        'En plantas de inyección y extrusión plástica, las paradas no programadas y los picos de refugo consumen decenas de miles de dólares en resina y horas-máquina antes de aparecer en el cierre mensual.',
      approach:
        'Diseñé consultas SQL reproducibles (OEE = Disponibilidad × Rendimiento × Calidad, MTTR y Pareto) conectadas a un benchmark cronológico sin data leakage (Logistic Regression, Random Forest e HistGradientBoosting) con Permutation Importance.',
      impact:
        'HistGradientBoosting alcanzó ROC-AUC de 0,928 y PR-AUC de 0,864 (Precisión 81,2%, Recall 74,1%), identificando Vibración RMS (42,9%) y Desviación Térmica (25,0%) como causas raíz principales — con ahorro preventivo estimado de US$ 107.515/año.',
      metricBadge: 'ROC-AUC 0,928 • Demo en Vivo',
      year: '2026',
      tags: ['Python', 'SQL', 'Scikit-Learn', 'OEE / Lean', 'Mantenimiento Predictivo', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/plantops-ai',
      notebookLink: 'https://github.com/sjimenezch001/plantops-ai/blob/main/notebooks/plantops_analysis.ipynb',
      icon: Factory,
      category: 'Machine Learning',
      featured: true,
      coverImage: '/images/plantops-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'retailpulse-ai',
      title: 'RetailPulse AI — BI de Ventas y Pronóstico de Demanda',
      subtitle: 'Retail multitienda • Pipeline de datos, Power BI, LightGBM y nube AWS',
      description:
        'Plataforma integral de Business Intelligence y pronóstico de demanda pensada para unificar ventas, tableros y proyecciones sin métricas contradictorias. Incluye 3 reportes ejecutivos en Power BI, evaluación histórica de demanda y un asistente analítico con guardrails contra alucinaciones.',
      dataScope:
        '4,53M de unidades retail (piloto M5) • DuckDB/SQL, Python, LightGBM, Power BI, FastAPI y AWS',
      keyResult:
        'LightGBM redujo el error de pronóstico (WMAPE) en -4,66 pp frente a la media móvil, respaldado por 440 pruebas y AWS.',
      problem:
        'En operaciones retail con cientos de SKUs, las métricas inconsistentes entre planillas, tableros BI y pronósticos opacos deterioran la confianza comercial y ocultan compromisos de error.',
      approach:
        'Construí un flujo reproducible (Parquet → pandas → DuckDB → MLflow/LightGBM L1) con 440 pruebas (88,15% cobertura), 3 tableros Power BI, asistente acotado en FastAPI/Ollama y validación real en AWS Glue 5.0 Spark + Athena (sa-east-1).',
      impact:
        '4.530.250 unidades observadas reconciliadas entre SQL y Power BI; LightGBM redujo el WMAPE en -4,66 pp frente a la media móvil en todos los segmentos, reportando con transparencia el trade-off en RMSE.',
      metricBadge: '4,53M unidades • Demo en Vivo',
      year: '2026',
      tags: ['Power BI', 'DuckDB / SQL', 'LightGBM', 'Python', 'AWS Glue & Athena', 'FastAPI'],
      link: 'https://github.com/sjimenezch001/retailpulse-ai',
      icon: BarChart3,
      category: 'BI & Analytics',
      featured: true,
      coverImage: '/images/retailpulse-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'churnguard-analytics',
      title: 'ChurnGuard Analytics — Predicción de Fuga y ROI de Retención',
      subtitle: 'Suscripciones y telecom • Riesgo de cancelación calibrado y conectado al retorno financiero',
      description:
        'Proyecto de retención de clientes que no solo predice quién cancelará, sino que calcula el punto de corte exacto que maximiza la ganancia neta de la campaña. En la demo interactiva puedes ajustar el umbral de riesgo y ver en vivo el costo, la cobertura y el ROI.',
      dataScope:
        '7.032 cuentas IBM Telco • Python, Scikit-Learn (ML calibrado), simulación de ROI y Jupyter',
      keyResult:
        'Ajustar el umbral a 0,35 eleva el recall a 71,5% y proyecta +US$ 69.615 (+84,7% ROI) en 6 meses.',
      problem:
        'Optimizar modelos de churn solo por exactitud o con umbral fijo 0,50 desperdicia presupuesto comercial o deja ir clientes de alto ingreso mensual sin intervención.',
      approach:
        'Benchmark sin data leakage (Logistic Regression, Random Forest e HistGradientBoosting con CalibratedClassifierCV), Permutation Importance y curva de 16 umbrales sobre MonthlyCharges reales.',
      impact:
        'Ajustar el umbral operativo a 0,35 eleva el recall de 51,4% a 71,5% con 56,9% de precisión, proyectando +US$ 69.615 de retorno neto a 6 meses (Antigüedad 32,5% y Contrato 32,2%).',
      metricBadge: 'PR-AUC 0,657 • +84,7% ROI',
      year: '2026',
      tags: ['Python', 'Scikit-Learn', 'Calibración', 'ROI / Revenue Ops', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/Portfolio/tree/master/churnguard-analytics',
      notebookLink: 'https://github.com/sjimenezch001/Portfolio/blob/master/churnguard-analytics/notebooks/churnguard_analysis.ipynb',
      icon: Users,
      category: 'Machine Learning',
      hasDemo: true,
    },
    {
      id: 'clinical-risk-ml',
      title: 'ClinicalRisk ML — Tamizaje Cardíaco Calibrado y Auditoría',
      subtitle: 'Salud preventiva • Validación rigurosa en muestra pequeña y auditoría demográfica',
      description:
        'Estudio de apoyo al tamizaje cardíaco preventivo centrado en rigor estadístico: demuestra por qué modelos lineales calibrados pueden superar a árboles complejos en cohortes clínicas pequeñas. En la demo puedes alternar 3 modos clínicos y revisar el desempeño por sexo y edad.',
      dataScope:
        '303 pacientes (Cleveland Heart Disease) • Python, Scikit-Learn, validación cruzada 5×5 y Jupyter',
      keyResult:
        'Regresión Logística L2 lideró con ROC-AUC 0,919; modo Tamizaje (0,25) alcanzó 95,8% de sensibilidad.',
      problem:
        'En tamizaje médico preventivo, los falsos negativos tienen alto riesgo y las divisiones simples en muestras pequeñas (n=303) producen estimaciones ruidosas y mal calibradas.',
      approach:
        'Validación cruzada estratificada repetida 5×5 (25 folds), calibración de probabilidades, 3 modos operativos (Tamizaje 0,25 / Equilibrado 0,50 / Confirmación 0,72) y auditoría por sexo y edad.',
      impact:
        'Regresión Logística L2 superó a ensembles complejos en AUC y calibración; en modo Tamizaje (0,25) alcanzó 95,8% de sensibilidad reduciendo casos omitidos de 49 a 7.',
      metricBadge: 'ROC-AUC 0,919 • 95,8% Sens.',
      year: '2026',
      tags: ['Python', 'Scikit-Learn', 'Calibración Clínica', 'Fairness Audit', 'Jupyter'],
      link: 'https://github.com/sjimenezch001/Portfolio/tree/master/clinical-risk-ml',
      notebookLink: 'https://github.com/sjimenezch001/Portfolio/blob/master/clinical-risk-ml/notebooks/clinical_risk_analysis.ipynb',
      icon: Activity,
      category: 'Machine Learning',
      hasDemo: true,
    },
  ],
};

export const TRANSLATIONS: Record<Language, Translation> = {
  pt: {
    metaTitle: 'Santiago A. Jiménez | Dados, BI & Engenharia de Produção',
    nav: {
      work: 'Projetos',
      experience: 'Experiência',
      education: 'Formação',
      about: 'Sobre',
      contact: 'Contato',
    },
    hero: {
      status: 'Disponível para contratação CLT • Presencial, híbrido ou remoto',
      locationBadge: 'Joinville, SC — Brasil • CRNM, CPF & CTPS Digital',
      titleStart: 'Transformando dados e processos em',
      titleAccent: 'resultados industriais',
      titleEnd: ' e de negócio.',
      description:
        'Analista de Dados, BI e Engenheiro Industrial (equivalente a Engenharia de Produção) com mais de 10 anos de experiência conectando Python, SQL, Power BI e Machine Learning com Lean Manufacturing, ISO 9001 e eficiência operacional.',
      btnProject: 'Explorar Projetos',
      btnContact: 'Solicitar CV / Contato',
      stats: [
        { value: '10+', label: 'Anos de Exp.', sub: 'Indústria & Saúde' },
        { value: 'US$ 450k', label: 'Economia Anual', sub: '-8% desperdício em planta' },
        { value: '+15%', label: 'Utilização', sub: 'Eficiência operacional (Veris)' },
        { value: '+14%', label: 'Ganho em ML', sub: 'Diagnóstico preventivo (Saludsa)' },
      ],
    },
    skills: {
      eyebrow: 'Competências',
      title: 'Dois mundos que raramente andam juntos',
      subtitle:
        'Domínio prático de chão de fábrica, qualidade e custos aliado a Python, SQL, Power BI e modelagem preditiva.',
    },
    experience: {
      eyebrow: 'Trajetória',
      title: 'Experiência Profissional',
      subtitle: 'Mais de uma década gerando eficiência mensurável em manufatura de plásticos e operações de saúde.',
    },
    work: {
      eyebrow: 'Portfólio',
      title: 'Projetos Selecionados',
      subtitle:
        'Quatro projetos completos com dados reais, código reproduzível no GitHub e demonstrações interativas que você pode explorar diretamente aqui.',
      featuredBadge: 'Destaque 2026',
      filterAll: 'Todos',
      filterBI: 'BI & Analytics',
      filterML: 'Machine Learning',
      btnCaseStudy: 'Ver caso de estudo',
      btnLiveDemo: 'Abrir Demo Interativa',
      btnGitHub: 'Código no GitHub',
      cardDataLabel: 'Dados & Stack',
      cardResultLabel: 'Resultado',
      moreOnGitHub: 'Ver todos os repositórios no GitHub',
      modalProblem: 'Contexto & Problema',
      modalApproach: 'Abordagem Técnica',
      modalImpact: 'Resultado & Entregável',
      modalOpenRepo: 'Abrir repositório no GitHub',
      modalOpenNotebook: 'Ver Notebook',
      modalClose: 'Fechar',
    },
    education: {
      eyebrow: 'Credenciais',
      title: 'Formação, Certificações & Idiomas',
      degreeTitle: 'Engenharia Industrial (equivalente a Engenharia de Produção)',
      degreeMeta: 'Universidad de Guayaquil, Equador • Concluído em 2017',
      techDegreeTitle: 'Ensino Médio Técnico em Eletrotécnica e Eletrônica',
      techDegreeMeta: 'Centro Técnico "La Salle", Equador • Concluído em 2009',
      certTitle: 'Certificações em Dados & BI',
      langTitle: 'Idiomas',
      languages: [
        { name: 'Espanhol', level: 'Nativo' },
        { name: 'Português', level: 'Intermediário (comunicação profissional)' },
        { name: 'Inglês', level: 'Proficiência profissional' },
      ],
    },
    about: {
      eyebrow: 'Visão',
      title: 'Engenharia de sistemas aplicada a dados',
      p1: 'Acredito que ciência de dados e BI só geram valor real quando resolvem gargalos concretos da operação. Meus 9 anos na indústria de plásticos (da manutenção elétrica/eletrônica à engenharia de processos) me ensinaram a olhar o sistema inteiro por trás dos números — processo, custo, qualidade e pessoas.',
      p2Start: 'Além do código e dos indicadores, cultivo a criatividade',
      p2Bold: 'escrevendo ficção científica',
      p2End: ' e explorando novas culturas. Isso traz clareza narrativa para meus dashboards e apresentações: cada número conta uma história, e meu trabalho é torná-la acionável.',
      pillarCardTitle: 'Diferencial Híbrido',
      pillarLeftTitle: 'Chão de Fábrica & Processos',
      pillarLeftItems: ['9 anos em manufatura de plásticos', 'Lean, PDCA, 5S, Kanban & RCA', 'ISO 9001, manutenção e SAP ERP'],
      pillarRightTitle: 'Dados, BI & Machine Learning',
      pillarRightItems: ['Python, SQL, Power BI & DAX', 'ETL, automação & controle de qualidade', 'Modelagem preditiva & estatística'],
      pillarResultLabel: 'Resultado prático',
      pillarResultText: 'Menos distância entre a equipe de dados e a operação — projetos que saem do papel e geram economia real.',
    },
    contactSection: {
      eyebrow: 'Contato',
      title: 'Vamos conversar sobre sua equipe ou projeto?',
      text: 'Estou baseado em Joinville (SC) e aberto a oportunidades como Analista de Dados, Analista de BI, Cientista de Dados ou Analista de Processos / Melhoria Contínua.',
      availabilityBadge: 'Joinville, SC • Documentação regularizada para CLT (CRNM, CPF, CTPS Digital)',
      btnLinkedIn: 'Mensagem no LinkedIn',
      btnEmail: 'Enviar E-mail',
      btnCopyEmail: 'Copiar e-mail',
      copiedLabel: 'E-mail copiado!',
      cvNote: 'Currículo completo em português (Dados/BI ou Processos) e inglês disponível sob solicitação via LinkedIn ou e-mail.',
    },
    footer: {
      rights: 'Santiago A. Jiménez. Engenharia, Dados & BI orientados a resultado.',
      location: 'Joinville, Santa Catarina — Brasil',
    },
  },
  en: {
    metaTitle: 'Santiago A. Jiménez | Data, BI & Industrial Engineering',
    nav: {
      work: 'Projects',
      experience: 'Experience',
      education: 'Education',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      status: 'Available for immediate hire • On-site, hybrid, or remote',
      locationBadge: 'Joinville, SC — Brazil • Authorized to work (CRNM, CPF, CTPS)',
      titleStart: 'Turning complex data & operations into',
      titleAccent: 'measurable impact',
      titleEnd: '.',
      description:
        'Data & BI Analyst and Industrial Engineer with 10+ years of experience bridging Python, SQL, Power BI, and Machine Learning with Lean Manufacturing, ISO 9001, and operational excellence.',
      btnProject: 'Explore Projects',
      btnContact: 'Request Resume / Contact',
      stats: [
        { value: '10+', label: 'Years Exp.', sub: 'Manufacturing & Healthcare' },
        { value: 'US$450K', label: 'Annual Savings', sub: '-8% plant manufacturing waste' },
        { value: '+15%', label: 'Utilization', sub: 'Service efficiency (Veris)' },
        { value: '+14%', label: 'ML Model Gain', sub: 'Preventive diagnostics (Saludsa)' },
      ],
    },
    skills: {
      eyebrow: 'Capabilities',
      title: 'Bridging Plant Operations and Modern Analytics',
      subtitle:
        'Hands-on industrial engineering, cost control, and quality management paired with Python, SQL, Power BI, and predictive modeling.',
    },
    experience: {
      eyebrow: 'Career Track',
      title: 'Professional Experience',
      subtitle: 'Over a decade delivering quantifiable impact across plastics manufacturing and healthcare analytics.',
    },
    work: {
      eyebrow: 'Portfolio',
      title: 'Selected Projects',
      subtitle:
        'Four end-to-end projects backed by real datasets, reproducible GitHub code & notebooks, and live interactive demos you can test right here.',
      featuredBadge: 'Featured 2026',
      filterAll: 'All',
      filterBI: 'BI & Analytics',
      filterML: 'Machine Learning',
      btnCaseStudy: 'Read case study',
      btnLiveDemo: 'Launch Live Demo',
      btnGitHub: 'View on GitHub',
      cardDataLabel: 'Data & Stack',
      cardResultLabel: 'Key Result',
      moreOnGitHub: 'Explore all repositories on GitHub',
      modalProblem: 'Context & Problem',
      modalApproach: 'Technical Approach',
      modalImpact: 'Outcome & Deliverable',
      modalOpenRepo: 'Open GitHub Repository',
      modalOpenNotebook: 'View Notebook',
      modalClose: 'Close',
    },
    education: {
      eyebrow: 'Credentials',
      title: 'Education, Certifications & Languages',
      degreeTitle: 'B.S. in Industrial Engineering',
      degreeMeta: 'Universidad de Guayaquil, Ecuador • Graduated 2017',
      techDegreeTitle: 'Industrial Technician in Electricity & Electronics',
      techDegreeMeta: 'Centro Técnico "La Salle", Ecuador • Graduated 2009',
      certTitle: 'Data & BI Certifications',
      langTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'Portuguese', level: 'Intermediate (professional communication)' },
        { name: 'English', level: 'Professional proficiency' },
      ],
    },
    about: {
      eyebrow: 'Perspective',
      title: 'Systems engineering applied to data',
      p1: "I believe data science and BI only matter when they solve real operational bottlenecks. Nine years in plastics manufacturing—from electrical/electronics maintenance to process engineering—trained me to see the complete system behind every dataset: processes, costs, quality, and people.",
      p2Start: 'Beyond code and KPIs, I sharpen creative clarity by',
      p2Bold: 'writing science fiction',
      p2End: ' and exploring new cultures. That narrative mindset shapes my dashboards and executive reports: every number tells a story, and I make sure it drives action.',
      pillarCardTitle: 'Hybrid Advantage',
      pillarLeftTitle: 'Operations & Process Eng.',
      pillarLeftItems: ['9 years in plastics manufacturing', 'Lean, PDCA, 5S, Kanban & RCA', 'ISO 9001, maintenance & SAP ERP'],
      pillarRightTitle: 'Data, BI & Machine Learning',
      pillarRightItems: ['Python, SQL, Power BI & DAX', 'ETL, automation & data quality', 'Predictive modeling & statistics'],
      pillarResultLabel: 'Practical Outcome',
      pillarResultText: 'Closing the gap between analytics teams and real operations so projects translate into measurable savings.',
    },
    contactSection: {
      eyebrow: 'Contact',
      title: 'Ready to collaborate?',
      text: 'Based in Joinville, Santa Catarina (Brazil) and open to Data Analyst, BI Analyst, Data Scientist, or Process Improvement opportunities—on-site, hybrid, or remote.',
      availabilityBadge: 'Joinville, SC • Work-authorized in Brazil (CRNM, CPF, CTPS)',
      btnLinkedIn: 'Message on LinkedIn',
      btnEmail: 'Send Email',
      btnCopyEmail: 'Copy email',
      copiedLabel: 'Email copied!',
      cvNote: 'Full role-tailored resumes (Portuguese & English) available upon direct request via LinkedIn or email.',
    },
    footer: {
      rights: 'Santiago A. Jiménez. Industrial Engineering, Data & BI built for impact.',
      location: 'Joinville, Santa Catarina — Brazil',
    },
  },
  es: {
    metaTitle: 'Santiago A. Jiménez | Datos, BI e Ingeniería Industrial',
    nav: {
      work: 'Proyectos',
      experience: 'Experiencia',
      education: 'Formación',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
    hero: {
      status: 'Disponible para contratación inmediata • Presencial, híbrido o remoto',
      locationBadge: 'Joinville, SC — Brasil • Documentación CLT al día (CRNM, CPF, CTPS)',
      titleStart: 'Transformando datos y procesos en',
      titleAccent: 'resultados industriales',
      titleEnd: ' y de negocio.',
      description:
        'Analista de Datos, BI e Ingeniero Industrial con más de 10 años de experiencia uniendo Python, SQL, Power BI y Machine Learning con Lean Manufacturing, ISO 9001 y mejora continua.',
      btnProject: 'Explorar Proyectos',
      btnContact: 'Solicitar CV / Contacto',
      stats: [
        { value: '10+', label: 'Años de Exp.', sub: 'Manufactura y Salud' },
        { value: 'US$ 450k', label: 'Ahorro Anual', sub: '-8% desperdicio en planta' },
        { value: '+15%', label: 'Utilización', sub: 'Eficiencia de servicios (Veris)' },
        { value: '+14%', label: 'Mejora en ML', sub: 'Diagnóstico preventivo (Saludsa)' },
      ],
    },
    skills: {
      eyebrow: 'Competencias',
      title: 'Dos mundos que rara vez se combinan',
      subtitle:
        'Experiencia real en planta industrial, costos y calidad combinada con Python, SQL, Power BI y modelado predictivo.',
    },
    experience: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia Profesional',
      subtitle: 'Más de una década generando resultados medibles en industria plástica y analítica de salud.',
    },
    work: {
      eyebrow: 'Portafolio',
      title: 'Proyectos Destacados',
      subtitle:
        'Cuatro proyectos completos con datos reales, código y notebooks reproducibles en GitHub, y demostraciones interactivas listas para explorar aquí mismo.',
      featuredBadge: 'Destacado 2026',
      filterAll: 'Todos',
      filterBI: 'BI & Analytics',
      filterML: 'Machine Learning',
      btnCaseStudy: 'Ver caso de estudio',
      btnLiveDemo: 'Abrir Demo Interactiva',
      btnGitHub: 'Ver en GitHub',
      cardDataLabel: 'Datos y Stack',
      cardResultLabel: 'Resultado',
      moreOnGitHub: 'Ver todos los repositorios en GitHub',
      modalProblem: 'Contexto y Problema',
      modalApproach: 'Enfoque Técnico',
      modalImpact: 'Resultado y Entregable',
      modalOpenRepo: 'Abrir repositorio en GitHub',
      modalOpenNotebook: 'Ver Notebook',
      modalClose: 'Cerrar',
    },
    education: {
      eyebrow: 'Credenciales',
      title: 'Formación, Certificaciones e Idiomas',
      degreeTitle: 'Ingeniería Industrial (equivalente a Engenharia de Produção)',
      degreeMeta: 'Universidad de Guayaquil, Ecuador • Graduado en 2017',
      techDegreeTitle: 'Técnico Industrial en Electricidad y Electrónica',
      techDegreeMeta: 'Centro Técnico "La Salle", Ecuador • Graduado en 2009',
      certTitle: 'Certificaciones en Datos y BI',
      langTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Portugués', level: 'Intermedio (comunicación profesional)' },
        { name: 'Inglés', level: 'Competencia profesional' },
      ],
    },
    about: {
      eyebrow: 'Filosofía',
      title: 'Ingeniería de sistemas aplicada a los datos',
      p1: 'Creo que la ciencia de datos y el BI solo generan valor cuando resuelven cuellos de botella reales de la operación. Mis 9 años en manufactura plástica (desde mantenimiento eléctrico/electrónico hasta ingeniería de procesos) me enseñaron a ver el sistema completo detrás de cada métrica: proceso, costos, calidad y personas.',
      p2Start: 'Más allá del código y los KPIs, entreno la claridad creativa',
      p2Bold: 'escribiendo ciencia ficción',
      p2End: ' y explorando nuevas culturas. Ese enfoque narrativo se refleja en mis dashboards y reportes: cada número cuenta una historia y mi trabajo es hacerla accionable.',
      pillarCardTitle: 'Ventaja Híbrida',
      pillarLeftTitle: 'Planta y Procesos',
      pillarLeftItems: ['9 años en manufactura de plásticos', 'Lean, PDCA, 5S, Kanban y RCA', 'ISO 9001, mantenimiento y SAP ERP'],
      pillarRightTitle: 'Datos, BI y Machine Learning',
      pillarRightItems: ['Python, SQL, Power BI y DAX', 'ETL, automatización y calidad de datos', 'Modelado predictivo y estadística'],
      pillarResultLabel: 'Impacto práctico',
      pillarResultText: 'Cerrar la brecha entre analítica y operación real para que los proyectos se traduzcan en ahorro tangible.',
    },
    contactSection: {
      eyebrow: 'Contacto',
      title: '¿Conversamos sobre tu equipo o proyecto?',
      text: 'Resido en Joinville, Santa Catarina (Brasil) y estoy abierto a oportunidades como Analista de Datos, BI, Científico de Datos o Analista de Procesos / Mejora Continua.',
      availabilityBadge: 'Joinville, SC • Documentación regularizada para Brasil (CRNM, CPF, CTPS)',
      btnLinkedIn: 'Mensaje en LinkedIn',
      btnEmail: 'Enviar Correo',
      btnCopyEmail: 'Copiar correo',
      copiedLabel: '¡Correo copiado!',
      cvNote: 'Currículum completo en portugués (Datos/BI o Procesos) e inglés disponible bajo solicitud directa por LinkedIn o correo.',
    },
    footer: {
      rights: 'Santiago A. Jiménez. Ingeniería, Datos y BI orientados a impacto.',
      location: 'Joinville, Santa Catarina — Brasil',
    },
  },
};
