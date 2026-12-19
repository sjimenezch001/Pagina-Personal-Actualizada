import {
  Database,
  Factory,
  BarChart3,
  Workflow,
  Globe,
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
export const LINKEDIN_URL = 'https://www.linkedin.com/in/santiago-a-jimenez-a9b199227';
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
      subtitle: '7 anos em manufatura de plásticos, redução de perdas e qualidade',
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
      subtitle: '7 years in plastics manufacturing, waste reduction, and ISO 9001',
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
      subtitle: '7 años en manufactura de plásticos, reducción de desperdicios e ISO 9001',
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
  ],
};

export const PROJECTS: Record<Language, Project[]> = {
  pt: [
    {
      id: 'plantops-ai',
      title: 'PlantOps AI — Indústria 4.0, OEE & ML Preditivo',
      subtitle: 'Telemetria de plásticos • SQL OEE + HistGradientBoosting (out-of-time)',
      description:
        'Sistema completo de análise industrial com motor SQL de OEE/Refugo/Pareto e modelo preditivo de falhas e desperdício sobre 6.480 lotes em 6 máquinas, com demo interativa ao vivo.',
      problem:
        'Em plantas de injeção e extrusão de plásticos, paradas não programadas e picos de refugo consomem dezenas de milhares de dólares em resina e horas-máquina antes de aparecerem no fechamento mensal.',
      approach:
        'Estruturei banco relacional com consultas SQL reproduzíveis (OEE = Disponibilidade × Performance × Qualidade, MTTR e Pareto) acopladas a um benchmark cronológico sem data leakage (Logistic Regression, Random Forest e HistGradientBoosting) com Permutation Importance.',
      impact:
        'HistGradientBoosting atingiu ROC-AUC de 0,928 e PR-AUC de 0,864 (Precisão 81,2%, Recall 74,1%), identificando Vibração RMS (42,9%) e Desvio Térmico (25,0%) como principais causas raiz — com economia preventiva estimada em US$ 107.515/ano.',
      metricBadge: 'ROC-AUC 0,928 • Demo ao Vivo',
      year: '2026',
      tags: ['Python', 'SQL', 'Scikit-Learn', 'OEE / Lean', 'Manutenção Preditiva', 'Indústria 4.0'],
      link: 'https://github.com/sjimenezch001/plantops-ai',
      icon: Factory,
      category: 'Machine Learning',
      featured: true,
      coverImage: '/images/plantops-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'retailpulse-ai',
      title: 'RetailPulse AI — Inteligência de Vendas & Demanda',
      subtitle: 'DuckDB + LightGBM + Power BI + AWS Glue/Athena (base M5)',
      description:
        'Plataforma ponta a ponta (Bronze/Silver/Gold) com 3 relatórios Power BI, backtest congelado de LightGBM (74,83% WMAPE vs 79,48% baseline), assistente auditável e prova em AWS Glue/Athena.',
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
      id: 'health-diagnostics',
      title: 'Diagnóstico Preditivo em Saúde',
      subtitle: 'Classificação orientada à sensibilidade clínica',
      description:
        'Modelo preditivo em Regressão Logística focado em minimizar falsos negativos no rastreamento de risco cardíaco, com análise estatística e avaliação rigorosa.',
      problem:
        'Em triagem clínica preventiva, falsos negativos têm alto custo humano e operacional; modelos otimizados apenas para acurácia global deixam casos críticos sem detecção.',
      approach:
        'Análise exploratória bioestatística, tratamento de variáveis clínicas e modelagem com Regressão Logística priorizando recall/sensibilidade e matriz de confusão balanceada.',
      impact:
        'Framework transparente e interpretável para apoio à triagem médica, conectando estatística clássica com requisitos reais do setor de saúde.',
      metricBadge: 'Foco em Recall / Sensibilidade',
      year: '2024',
      tags: ['Python', 'Scikit-Learn', 'Regressão Logística', 'Saúde', 'Estatística'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Heart%20Disease%20Detection%20-%20Logistic%20Regresion/Logistic%20Regression%20-%20Heart%20Disease%20Detection.ipynb',
      icon: Activity,
      category: 'Machine Learning',
    },
    {
      id: 'churn-prediction',
      title: 'Motor de Previsão de Churn (Retenção)',
      subtitle: 'Identificação antecipada de clientes em risco',
      description:
        'Análise preditiva de cancelamento de clientes (Telco) com modelos baseados em árvores para identificar fatores de saída e oportunidades de retenção de receita.',
      problem:
        'Reter clientes existentes é significativamente mais barato do que adquirir novos, mas equipes comerciais precisam saber quem tem risco real de cancelar e por quê.',
      approach:
        'EDA detalhada de contratos, faturamento e permanência combinada com algoritmos de árvores de decisão e métodos supervisionados comparados por métricas de classificação.',
      impact:
        'Segmentação acionável dos principais direcionadores de churn (tipo de contrato, tempo de casa e faixa de cobrança) para orientar campanhas de retenção.',
      metricBadge: 'Revenue Ops & Retenção',
      year: '2024',
      tags: ['Python', 'Decision Trees', 'Machine Learning', 'Revenue Ops', 'EDA'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Telco%20Customer%20Churn%20Analysis%20-%20Supervised%20Learnings%20Aproaches/Supervised%20Learning%20-%20Tree%20Methods%20-%20TELCO%20Churn%20Analysis.ipynb',
      icon: Users,
      category: 'Machine Learning',
    },
    {
      id: 'ml-pipeline',
      title: 'Arquitetura de Pipeline ML Ponta a Ponta',
      subtitle: 'Pré-processamento, comparação de modelos e ensembling',
      description:
        'Estrutura modular para pré-processamento, seleção de modelos supervisionados/não supervisionados, ensembling e avaliação padronizada em Scikit-Learn.',
      problem:
        'Fluxos ad-hoc de modelagem sofrem com vazamento de dados (data leakage), baixa reprodutibilidade e dificuldade de comparar múltiplos algoritmos sob o mesmo critério.',
      approach:
        'Encadeamento estruturado via pipelines em Python cobrindo limpeza, transformação, validação cruzada, comparação sistemática de algoritmos e técnicas de ensembling.',
      impact:
        'Base reutilizável para acelerar experimentação controlada e padronizar a seleção de modelos antes da entrada em produção.',
      metricBadge: 'Pipeline Reproduzível',
      year: '2024',
      tags: ['Python', 'Scikit-Learn', 'Pipelines', 'Ensembling', 'Validação'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/ML%20Pipeline%20Analysis/A_Machine_Learning_Analysis_With_A_Pipeline_Aproach.ipynb',
      icon: Workflow,
      category: 'Machine Learning',
    },
    {
      id: 'socioeconomic-clustering',
      title: 'Clusterização Socioeconômica Global',
      subtitle: 'Aprendizado não supervisionado para priorização de recursos',
      description:
        'Segmentação de países via K-Means sobre indicadores econômicos e sociais para revelar perfis latentes e apoiar alocação estratégica de recursos.',
      problem:
        'Classificar dezenas de países manualmente usando múltiplos indicadores (PIB, saúde, renda, inflação) dificulta decisões objetivas de priorização.',
      approach:
        'Padronização multivariada, análise de correlações, definição de número ótimo de clusters (Elbow/Silhouette) e agrupamento K-Means com visualização dos perfis.',
      impact:
        'Agrupamento claro em perfis distintos de desenvolvimento, demonstrando capacidade de extrair estrutura acionável de dados não rotulados.',
      metricBadge: 'K-Means • Análise Multivariada',
      year: '2024',
      tags: ['K-Means', 'Clustering', 'Scikit-Learn', 'Pandas', 'Visualização'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Country%20Analysis%20-%20Unsupervised%20Learning%20-%20Kmeans/Unsupervised%20Learning%20-%20Kmeans%20Clustering%20-%20Country%20Analysis.ipynb',
      icon: Globe,
      category: 'BI & Analytics',
    },
  ],
  en: [
    {
      id: 'plantops-ai',
      title: 'PlantOps AI — Industry 4.0 OEE & Predictive ML',
      subtitle: 'Plastics plant telemetry • SQL OEE + HistGradientBoosting (out-of-time)',
      description:
        'End-to-end manufacturing analytics platform combining reproducible SQL OEE/Scrap/Pareto KPIs with chronological failure & scrap prediction across 6,480 batches and 6 machines—plus a live interactive demo.',
      problem:
        'In plastic injection and extrusion plants, unplanned breakdowns and scrap spikes burn tens of thousands of dollars in resin and machine hours long before monthly reports surface them.',
      approach:
        'Built reproducible SQL KPI views (OEE = Availability × Performance × Quality, MTTR, Downtime Pareto) paired with a leak-free chronological ML benchmark (Logistic Regression, Random Forest, HistGradientBoosting) and holdout Permutation Importance.',
      impact:
        'HistGradientBoosting achieved 0.928 ROC-AUC and 0.864 PR-AUC (81.2% Precision, 74.1% Recall), pinpointing RMS Vibration (42.9%) and Thermal Deviation (25.0%) as top root causes—with conservative preventive savings estimated at US$107,515/yr.',
      metricBadge: '0.928 ROC-AUC • Live Interactive Demo',
      year: '2026',
      tags: ['Python', 'SQL', 'Scikit-Learn', 'OEE / Lean', 'Predictive Maintenance', 'Industry 4.0'],
      link: 'https://github.com/sjimenezch001/plantops-ai',
      icon: Factory,
      category: 'Machine Learning',
      featured: true,
      coverImage: '/images/plantops-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'retailpulse-ai',
      title: 'RetailPulse AI — Sales & Demand Intelligence',
      subtitle: 'DuckDB + LightGBM + Power BI + AWS Glue/Athena (M5 pilot)',
      description:
        'End-to-end Medallion analytics platform featuring 3 Power BI reports, frozen LightGBM backtests (74.83% vs 79.48% WMAPE), a bounded AI assistant (36/36 evals), and live AWS Glue/Athena validation.',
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
      id: 'health-diagnostics',
      title: 'Predictive Health Diagnostics',
      subtitle: 'Sensitivity-driven clinical risk classification',
      description:
        'High-sensitivity Logistic Regression model tailored for preventive cardiac risk screening, emphasizing minimal false negatives and interpretable clinical metrics.',
      problem:
        'In preventive healthcare screening, false negatives carry severe human and operational risk; optimizing purely for raw accuracy misses critical patients.',
      approach:
        'Biostatistical EDA, clinical feature analysis, and Logistic Regression modeling focused on sensitivity/recall and balanced confusion-matrix evaluation.',
      impact:
        'Transparent, interpretable diagnostic risk baseline aligned with real-world healthcare decision criteria.',
      metricBadge: 'Recall / Sensitivity Focus',
      year: '2024',
      tags: ['Python', 'Scikit-Learn', 'Logistic Regression', 'Healthcare', 'Statistics'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Heart%20Disease%20Detection%20-%20Logistic%20Regresion/Logistic%20Regression%20-%20Heart%20Disease%20Detection.ipynb',
      icon: Activity,
      category: 'Machine Learning',
    },
    {
      id: 'churn-prediction',
      title: 'Customer Churn Prediction Engine',
      subtitle: 'Early detection of at-risk revenue accounts',
      description:
        'Supervised tree-based churn analysis (Telco) identifying key attrition drivers and actionable customer retention segments.',
      problem:
        'Customer acquisition is far costlier than retention, yet commercial teams lack clear visibility into which accounts are likely to churn and why.',
      approach:
        'Exploratory analysis of contract structures, billing, and tenure paired with Decision Trees and supervised models benchmarked on classification metrics.',
      impact:
        'Clear segmentation of top churn drivers (contract terms, tenure, pricing tiers) to guide targeted retention campaigns.',
      metricBadge: 'Revenue Ops & Retention',
      year: '2024',
      tags: ['Python', 'Decision Trees', 'Machine Learning', 'Revenue Ops', 'EDA'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Telco%20Customer%20Churn%20Analysis%20-%20Supervised%20Learnings%20Aproaches/Supervised%20Learning%20-%20Tree%20Methods%20-%20TELCO%20Churn%20Analysis.ipynb',
      icon: Users,
      category: 'Machine Learning',
    },
    {
      id: 'ml-pipeline',
      title: 'End-to-End ML Pipeline Architecture',
      subtitle: 'Preprocessing, model benchmarking, and ensembling',
      description:
        'Modular Scikit-Learn workflow covering preprocessing, supervised/unsupervised modeling, ensembling, and standardized cross-validation.',
      problem:
        'Ad-hoc notebooks frequently introduce data leakage, inconsistent preprocessing, and hard-to-reproduce model comparisons.',
      approach:
        'Structured Python pipelines automating data cleaning, transformations, cross-validation, multi-model comparison, and ensembling.',
      impact:
        'Reusable experimentation template accelerating reliable model selection before production deployment.',
      metricBadge: 'Reproducible Pipeline',
      year: '2024',
      tags: ['Python', 'Scikit-Learn', 'Pipelines', 'Ensembling', 'Validation'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/ML%20Pipeline%20Analysis/A_Machine_Learning_Analysis_With_A_Pipeline_Aproach.ipynb',
      icon: Workflow,
      category: 'Machine Learning',
    },
    {
      id: 'socioeconomic-clustering',
      title: 'Global Socio-Economic Clustering',
      subtitle: 'Unsupervised segmentation for resource allocation',
      description:
        'K-Means clustering across macroeconomic and health indicators to uncover latent country profiles and prioritize strategic aid.',
      problem:
        'Manually grouping countries across competing socioeconomic metrics (GDP, health, income, inflation) creates subjective prioritization.',
      approach:
        'Multivariate scaling, correlation analysis, optimal cluster selection, and K-Means segmentation with clear comparative visuals.',
      impact:
        'Actionable grouping of distinct development tiers demonstrating practical insight extraction from unlabeled data.',
      metricBadge: 'K-Means • Multivariate EDA',
      year: '2024',
      tags: ['K-Means', 'Clustering', 'Scikit-Learn', 'Pandas', 'Visualization'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Country%20Analysis%20-%20Unsupervised%20Learning%20-%20Kmeans/Unsupervised%20Learning%20-%20Kmeans%20Clustering%20-%20Country%20Analysis.ipynb',
      icon: Globe,
      category: 'BI & Analytics',
    },
  ],
  es: [
    {
      id: 'plantops-ai',
      title: 'PlantOps AI — Industria 4.0, OEE y ML Predictivo',
      subtitle: 'Telemetría plástica • SQL OEE + HistGradientBoosting (out-of-time)',
      description:
        'Plataforma completa de analítica industrial con motor SQL de OEE/Refugo/Pareto y predicción cronológica de fallas y desperdicio sobre 6.480 lotes en 6 máquinas, con demo interactiva en vivo.',
      problem:
        'En plantas de inyección y extrusión plástica, las paradas no programadas y los picos de refugo consumen decenas de miles de dólares en resina y horas-máquina antes de aparecer en el cierre mensual.',
      approach:
        'Diseñé consultas SQL reproducibles (OEE = Disponibilidad × Rendimiento × Calidad, MTTR y Pareto) conectadas a un benchmark cronológico sin data leakage (Logistic Regression, Random Forest e HistGradientBoosting) con Permutation Importance.',
      impact:
        'HistGradientBoosting alcanzó ROC-AUC de 0,928 y PR-AUC de 0,864 (Precisión 81,2%, Recall 74,1%), identificando Vibración RMS (42,9%) y Desviación Térmica (25,0%) como causas raíz principales — con ahorro preventivo estimado de US$ 107.515/año.',
      metricBadge: 'ROC-AUC 0,928 • Demo en Vivo',
      year: '2026',
      tags: ['Python', 'SQL', 'Scikit-Learn', 'OEE / Lean', 'Mantenimiento Predictivo', 'Industria 4.0'],
      link: 'https://github.com/sjimenezch001/plantops-ai',
      icon: Factory,
      category: 'Machine Learning',
      featured: true,
      coverImage: '/images/plantops-cover.jpg',
      hasDemo: true,
    },
    {
      id: 'retailpulse-ai',
      title: 'RetailPulse AI — Inteligencia de Ventas y Demanda',
      subtitle: 'DuckDB + LightGBM + Power BI + AWS Glue/Athena (piloto M5)',
      description:
        'Plataforma analítica integral (Bronze/Silver/Gold) con 3 páginas Power BI, backtest congelado de LightGBM (74,83% vs 79,48% WMAPE), asistente con guardrails (36/36) y prueba real en AWS Glue/Athena.',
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
      id: 'health-diagnostics',
      title: 'Diagnóstico Predictivo de Salud',
      subtitle: 'Clasificación enfocada en sensibilidad clínica',
      description:
        'Modelo de Regresión Logística de alta sensibilidad diseñado para detección preventiva de riesgo cardíaco minimizando falsos negativos.',
      problem:
        'En tamizaje médico preventivo, los falsos negativos tienen un costo crítico; optimizar solo la exactitud global deja pacientes en riesgo sin detectar.',
      approach:
        'Análisis bioestadístico, ingeniería de variables clínicas y modelado con Regresión Logística priorizando sensibilidad/recall y matriz de confusión.',
      impact:
        'Línea base transparente e interpretable para apoyo a triaje médico, alineada con criterios reales del sector sanitario.',
      metricBadge: 'Enfoque en Recall / Sensibilidad',
      year: '2024',
      tags: ['Python', 'Scikit-Learn', 'Regresión Logística', 'Salud', 'Estadística'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Heart%20Disease%20Detection%20-%20Logistic%20Regresion/Logistic%20Regression%20-%20Heart%20Disease%20Detection.ipynb',
      icon: Activity,
      category: 'Machine Learning',
    },
    {
      id: 'churn-prediction',
      title: 'Motor de Predicción de Fugas (Churn)',
      subtitle: 'Detección temprana de cuentas en riesgo',
      description:
        'Análisis predictivo de fuga de clientes (Telco) usando modelos basados en árboles para identificar palancas de retención de ingresos.',
      problem:
        'Retener clientes actuales es mucho más rentable que captar nuevos, pero los equipos comerciales necesitan identificar con anticipación quién va a cancelar y por qué.',
      approach:
        'EDA de contratos, facturación y antigüedad combinada con árboles de decisión y métodos supervisados evaluados con métricas de clasificación.',
      impact:
        'Segmentación accionable de los principales factores de fuga para enfocar campañas de retención de clientes.',
      metricBadge: 'Revenue Ops y Retención',
      year: '2024',
      tags: ['Python', 'Decision Trees', 'Machine Learning', 'Revenue Ops', 'EDA'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Telco%20Customer%20Churn%20Analysis%20-%20Supervised%20Learnings%20Aproaches/Supervised%20Learning%20-%20Tree%20Methods%20-%20TELCO%20Churn%20Analysis.ipynb',
      icon: Users,
      category: 'Machine Learning',
    },
    {
      id: 'ml-pipeline',
      title: 'Arquitectura de Pipeline ML End-to-End',
      subtitle: 'Preprocesamiento, comparación de modelos y ensembling',
      description:
        'Flujo modular en Scikit-Learn que integra preprocesamiento, modelado supervisado/no supervisado, ensembling y evaluación estandarizada.',
      problem:
        'Los notebooks aislados suelen sufrir fugas de datos (data leakage), baja reproducibilidad y comparaciones inconsistentes entre algoritmos.',
      approach:
        'Pipelines estructurados en Python para automatizar limpieza, transformación, validación cruzada, benchmarking y ensembling.',
      impact:
        'Plantilla reutilizable que acelera la experimentación rigurosa y la selección confiable de modelos.',
      metricBadge: 'Pipeline Reproducible',
      year: '2024',
      tags: ['Python', 'Scikit-Learn', 'Pipelines', 'Ensembling', 'Validación'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/ML%20Pipeline%20Analysis/A_Machine_Learning_Analysis_With_A_Pipeline_Aproach.ipynb',
      icon: Workflow,
      category: 'Machine Learning',
    },
    {
      id: 'socioeconomic-clustering',
      title: 'Clustering Socioeconómico Global',
      subtitle: 'Segmentación no supervisada para priorizar recursos',
      description:
        'Agrupamiento K-Means sobre indicadores macroeconómicos y de salud para detectar perfiles latentes de países y apoyar decisiones estratégicas.',
      problem:
        'Agrupar países manualmente combinando múltiples variables (PIB, salud, ingresos, inflación) genera criterios subjetivos.',
      approach:
        'Estandarización multivariada, análisis de correlaciones, selección del número óptimo de clusters y segmentación K-Means con visualización clara.',
      impact:
        'Clasificación objetiva de perfiles de desarrollo que demuestra extracción de estructura accionable desde datos sin etiquetas.',
      metricBadge: 'K-Means • Análisis Multivariado',
      year: '2024',
      tags: ['K-Means', 'Clustering', 'Scikit-Learn', 'Pandas', 'Visualización'],
      link: 'https://github.com/sjimenezch001/Portfolio/blob/master/Data%20Science/Country%20Analysis%20-%20Unsupervised%20Learning%20-%20Kmeans/Unsupervised%20Learning%20-%20Kmeans%20Clustering%20-%20Country%20Analysis.ipynb',
      icon: Globe,
      category: 'BI & Analytics',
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
      subtitle: 'Casos reais de Business Intelligence, análise estatística e Machine Learning com foco em impacto mensurável.',
      featuredBadge: 'Destaque 2026',
      filterAll: 'Todos',
      filterBI: 'BI & Analytics',
      filterML: 'Machine Learning',
      btnCaseStudy: 'Ver caso de estudo',
      btnLiveDemo: 'Abrir Demo Interativa',
      btnGitHub: 'Código no GitHub',
      moreOnGitHub: 'Ver todos os repositórios no GitHub',
      modalProblem: 'Contexto & Problema',
      modalApproach: 'Abordagem Técnica',
      modalImpact: 'Resultado & Entregável',
      modalOpenRepo: 'Abrir repositório no GitHub',
      modalClose: 'Fechar',
    },
    education: {
      eyebrow: 'Credenciais',
      title: 'Formação, Certificações & Idiomas',
      degreeTitle: 'Engenharia Industrial (equivalente a Engenharia de Produção)',
      degreeMeta: 'Universidad de Guayaquil, Equador • Concluído em 2017',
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
      p1: 'Acredito que ciência de dados e BI só geram valor real quando resolvem gargalos concretos da operação. Meus 7 anos na indústria de plásticos me ensinaram a olhar o sistema inteiro por trás dos números — processo, custo, qualidade e pessoas.',
      p2Start: 'Além do código e dos indicadores, cultivo a criatividade',
      p2Bold: 'escrevendo ficção científica',
      p2End: ' e explorando novas culturas. Isso traz clareza narrativa para meus dashboards e apresentações: cada número conta uma história, e meu trabalho é torná-la acionável.',
      pillarCardTitle: 'Diferencial Híbrido',
      pillarLeftTitle: 'Chão de Fábrica & Processos',
      pillarLeftItems: ['7 anos em manufatura de plásticos', 'Lean, PDCA, 5S, Kanban & RCA', 'ISO 9001, custos e SAP ERP'],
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
      subtitle: 'Practical Business Intelligence, statistical analysis, and Machine Learning case studies focused on real outcomes.',
      featuredBadge: 'Featured 2026',
      filterAll: 'All',
      filterBI: 'BI & Analytics',
      filterML: 'Machine Learning',
      btnCaseStudy: 'Read case study',
      btnLiveDemo: 'Launch Live Demo',
      btnGitHub: 'View on GitHub',
      moreOnGitHub: 'Explore all repositories on GitHub',
      modalProblem: 'Context & Problem',
      modalApproach: 'Technical Approach',
      modalImpact: 'Outcome & Deliverable',
      modalOpenRepo: 'Open GitHub Repository',
      modalClose: 'Close',
    },
    education: {
      eyebrow: 'Credentials',
      title: 'Education, Certifications & Languages',
      degreeTitle: 'B.S. in Industrial Engineering',
      degreeMeta: 'Universidad de Guayaquil, Ecuador • Graduated 2017',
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
      p1: "I believe data science and BI only matter when they solve real operational bottlenecks. Seven years in plastics manufacturing trained me to see the complete system behind every dataset—processes, costs, quality, and people.",
      p2Start: 'Beyond code and KPIs, I sharpen creative clarity by',
      p2Bold: 'writing science fiction',
      p2End: ' and exploring new cultures. That narrative mindset shapes my dashboards and executive reports: every number tells a story, and I make sure it drives action.',
      pillarCardTitle: 'Hybrid Advantage',
      pillarLeftTitle: 'Operations & Process Eng.',
      pillarLeftItems: ['7 years in plastics manufacturing', 'Lean, PDCA, 5S, Kanban & RCA', 'ISO 9001, cost analysis & SAP ERP'],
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
      subtitle: 'Casos aplicados de Business Intelligence, estadística y Machine Learning orientados a decisiones reales.',
      featuredBadge: 'Destacado 2026',
      filterAll: 'Todos',
      filterBI: 'BI & Analytics',
      filterML: 'Machine Learning',
      btnCaseStudy: 'Ver caso de estudio',
      btnLiveDemo: 'Abrir Demo Interactiva',
      btnGitHub: 'Ver en GitHub',
      moreOnGitHub: 'Ver todos los repositorios en GitHub',
      modalProblem: 'Contexto y Problema',
      modalApproach: 'Enfoque Técnico',
      modalImpact: 'Resultado y Entregable',
      modalOpenRepo: 'Abrir repositorio en GitHub',
      modalClose: 'Cerrar',
    },
    education: {
      eyebrow: 'Credenciales',
      title: 'Formación, Certificaciones e Idiomas',
      degreeTitle: 'Ingeniería Industrial (equivalente a Engenharia de Produção)',
      degreeMeta: 'Universidad de Guayaquil, Ecuador • Graduado en 2017',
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
      p1: 'Creo que la ciencia de datos y el BI solo generan valor cuando resuelven cuellos de botella reales de la operación. Mis 7 años en manufactura plástica me enseñaron a ver el sistema completo detrás de cada métrica: proceso, costos, calidad y personas.',
      p2Start: 'Más allá del código y los KPIs, entreno la claridad creativa',
      p2Bold: 'escribiendo ciencia ficción',
      p2End: ' y explorando nuevas culturas. Ese enfoque narrativo se refleja en mis dashboards y reportes: cada número cuenta una historia y mi trabajo es hacerla accionable.',
      pillarCardTitle: 'Ventaja Híbrida',
      pillarLeftTitle: 'Planta y Procesos',
      pillarLeftItems: ['7 años en manufactura de plásticos', 'Lean, PDCA, 5S, Kanban y RCA', 'ISO 9001, costos y SAP ERP'],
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
