import type { 
  PersonalProfile, 
  Project, 
  SkillGroup, 
  ExperienceItem, 
  EducationItem, 
  CertificationItem, 
  AchievementItem,
  SocialLink 
} from '../types/portfolio';
import { projectHubRegistry } from './caseStudyData';

export const personalProfile: PersonalProfile = {
  name: 'RHOUZALI ISMAIL',
  shortName: 'Ismail',
  headline: 'Ingénieur Data & IA — Systèmes Multi-Agents',
  secondaryHeadline: 'Data & AI Engineer — Multi-Agent Systems, RAG & LLM',
  location: 'Rabat, Maroc',
  email: 'i.rhouzali@gmail.com',
  phone: '(+212) 694-579386',
  githubUsername: 'ismailrhouzali',
  githubUrl: 'https://github.com/ismailrhouzali',
  linkedinUrl: 'https://linkedin.com/in/ismail-rhouzali',
  availability: {
    status: 'available',
    badgeText: 'Disponible — Opportunités Data & IA',
    description: 'À l’écoute d’opportunités en Data & IA (Systèmes Multi-Agents, RAG, Pipelines Distribués).',
  },
  shortBio:
    "Jeune diplômé du Master Science et Ingénierie des Données (Mention Très Bien), spécialisé en systèmes multi-agents LLM, RAG et Data/IA de bout en bout. Rigoureux, autonome et doté d'un bon relationnel, je recherche une opportunité en Data & IA.",
  fullBio: [
    "Jeune diplômé du Master Science et Ingénierie des Données (Mention Très Bien) à la Faculté des Sciences de Rabat, je combine une solide assise mathématique et algorithmique avec une pratique approfondie de l'ingénierie logicielle et de l'intelligence artificielle appliquée.",
    "Lors de mon Projet de Fin d'Études (PFE) à la Société Nationale de Radiodiffusion et de Télévision (SNRT - DISI), j'ai conçu et déployé le système SMAGCJM : une architecture multi-agent 100% locale intégrant 9 agents autonomes orchestrés sous LangGraph, une boucle NLI anti-hallucination et une génération multimodale vérifiée (FR/AR/EN/ES, audio et image).",
    "Mes réalisations couvrent également les pipelines Big Data temps réel (Kafka, Spark Streaming pour signaux ECG), le NLP arabe à grande échelle (AraBERT), la modélisation de graphes de transport sous Neo4j et le déploiement cloud/DevOps (Docker, Kubernetes, GitLab CI/CD)."
  ],
  philosophy: 'Architecture rigoureuse, vérifiabilité factuelle et robustesse opérationnelle de bout en bout.',
  stats: [
    {
      value: '9/9',
      label: 'Agents Opérationnels',
      detail: 'Système SMAGCJM 100% local sous LangGraph',
    },
    {
      value: '98.5%',
      label: 'Précision Deep Learning',
      detail: 'Détection d’arythmie sur signaux ECG',
    },
    {
      value: '< 500ms',
      label: 'Latence Pipeline',
      detail: 'Streaming distribué Kafka + Spark',
    },
    {
      value: '500k+',
      label: 'Articles Traités',
      detail: 'Pipeline NLP AraBERT + XGBoost',
    },
  ],
  languages: [
    { language: 'Arabe', proficiency: 'Maternelle' },
    { language: 'Français', proficiency: 'Intermédiaire (B2)' },
    { language: 'Anglais', proficiency: 'Intermédiaire (B1)' },
  ],
};

const baseProjects: Project[] = [
  {
    id: 'smagcjm-multi-agent',
    slug: 'smagcjm-multi-agent',
    title: 'SMAGCJM: Autonomous Multimodal Editorial System',
    tagline: '100% local multi-agent system generating verified journalistic articles across 4 languages with audio and imagery',
    category: 'Multi-Agent & LLMs',
    projectType: 'pfe-internship',
    status: 'Production',
    featured: true,
    startDate: 'Avril 2026',
    completionDate: 'Octobre 2026',
    organization: 'Société Nationale de Radiodiffusion et de Télévision (SNRT) — DISI',
    span: 'col-span-12 lg:col-span-8',
    summary:
      'Engineered an enterprise-grade multi-agent architecture deployed at SNRT DISI. Automates news curation, validation, fact-checking, multimodal synthesis, and Human-in-the-Loop review across FR, AR, EN, and ES.',
    description:
      'Architected a 4-tier system: React Human-in-the-Loop interface, FastAPI + LangGraph orchestration, 9 specialized autonomous agents (Collector, BM25 Reranker, Fact-First Drafter, NLI Verifier, Translators, Speech/Image Synthesizers), and local vector store ChromaDB with Ollama. Features an automated Natural Language Inference (NLI) anti-hallucination iterative loop with maximum 3 cycles, ensuring strict factual grounding.',
    problemStatement:
      'National broadcasting editorial rooms grapple with escalating demands for rapid, multilingual news reporting across digital channels. However, existing public generative AI solutions pose severe data confidentiality breaches and suffer from hallucinations, ungrounded citations, and lack of editorial oversight.',
    objectives: [
      'Design a 100% locally hosted multi-agent system operating with zero external network egress or third-party paid API dependencies',
      'Guarantee rigorous factual grounding through an automated Natural Language Inference (NLI) anti-hallucination feedback loop',
      'Synthesize coherent news stories across four languages (French, Arabic, English, Spanish) with synchronized broadcast audio narration and context imagery',
      'Provide an ergonomic Human-in-the-Loop (HITL) review dashboard granting journalists complete oversight, citation verification, and publication controls'
    ],
    proposedSolution:
      'A 4-tier modular architecture driven by LangGraph state machine orchestrating 9 specialized agents. The pipeline couples hybrid lexical (BM25) and semantic vector retrieval (ChromaDB) with an iterative claim-premise entailment verification loop, translating and synthesizing speech locally via containerized models.',
    keyFeatures: [
      {
        title: '9 Autonomous Specialized Agents',
        description: 'Discrete agents for Multi-Source Ingestion, BM25 Document Reranking, Fact-First Article Drafting, NLI Claim Verification, French/Arabic/Spanish/English Translation, and Local Voice Synthesis.'
      },
      {
        title: 'NLI Anti-Hallucination Iterative Loop',
        description: 'Algorithmic entailment validation (max 3 cycles) that decomposes generated paragraphs into discrete factual propositions, verifies them against source corpus, and forces targeted revision if confidence is below 0.85.'
      },
      {
        title: 'Multimodal Media Generation',
        description: 'Automated synthesis of broadcast-ready audio narration via local TTS engines and context-specific visual metadata generation.'
      },
      {
        title: 'Human-in-the-Loop Editorial Portal',
        description: 'Interactive React and TypeScript dashboard with real-time SSE execution telemetry, sentence-by-sentence fact-check inspector, and one-click editorial dispatch.'
      }
    ],
    architecture: {
      title: '4-Tier Local Multi-Agent Architecture',
      description: 'End-to-end dataflow starting from journalist query and automated RSS ingestion through LangGraph agent graph to ChromaDB and multimodal delivery.',
      diagramKey: 'smagcjm-diagram',
      layers: [
        {
          layerName: 'Tier 1: Presentation & HITL Portal',
          technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Server-Sent Events (SSE)'],
          description: 'Editorial workbench with interactive claim audit, revision diffs, and real-time execution monitoring.'
        },
        {
          layerName: 'Tier 2: Orchestration & State Graphs',
          technologies: ['FastAPI', 'LangGraph', 'Python 3.11', 'Pydantic v2'],
          description: 'State machine managing 9 autonomous agent nodes, memory checkpoints, and conditional cyclic routing.'
        },
        {
          layerName: 'Tier 3: Retrieval & Verification Engine',
          technologies: ['ChromaDB', 'BM25 Reranker', 'Cross-Encoder NLI', 'SearXNG'],
          description: 'Hybrid lexical and dense vector index with sentence-level premise entailment validation.'
        },
        {
          layerName: 'Tier 4: Local Inference & Multimodal Serving',
          technologies: ['Ollama (Llama-3 / Mistral)', 'Bark TTS', 'Stable Diffusion', 'Docker'],
          description: 'Self-hosted inference engines running on local GPU infrastructure with zero cloud leakage.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Editorial Workflow Analysis & State Modeling',
        description: 'Conducted field interviews with SNRT journalists to define strict quality criteria, fact-checking workflows, and multi-agent state contracts.',
        deliverables: ['Editorial quality rubric', 'LangGraph Agent State Schema', 'HITL Interaction Model']
      },
      {
        step: 'Phase 2',
        phase: 'Local Retrieval & Anti-Hallucination Engineering',
        description: 'Deployed on-premise ChromaDB vector databases, integrated local SearXNG metasearch, and benchmarked NLI cross-encoder models for premise-hypothesis scoring.',
        deliverables: ['ChromaDB vector collection', 'BM25 + Dense Hybrid Retriever', 'NLI Verification Benchmark']
      },
      {
        step: 'Phase 3',
        phase: 'Cyclic Agent Graph & Multimodal Integration',
        description: 'Constructed the LangGraph state machine with automatic fallback routing, integrated multilingual neural translators, and containerized local TTS speech pipelines.',
        deliverables: ['LangGraph workflow implementation', '4-language translation pipeline', 'Local TTS voice service']
      },
      {
        step: 'Phase 4',
        phase: 'Production Benchmarking & Editorial Deployment',
        description: 'Packaged system into Docker Compose stacks, performed latency and accuracy benchmarks on test news corpora, and conducted validation pilots with editorial staff.',
        deliverables: ['Production Docker deployment', 'PFE Technical Thesis', 'Broadcaster demonstration run']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Operational Agents',
        value: '9 / 9',
        status: 'measured',
        benchmarkDetail: 'All 9 agents fully integrated and communicating through shared LangGraph state'
      },
      {
        label: 'Task Success Rate (TSR)',
        value: '100%',
        status: 'measured',
        benchmarkDetail: 'Zero unhandled exceptions or pipeline halts during end-to-end evaluation batches'
      },
      {
        label: 'NLI Verifier F1 Score',
        value: '0.93',
        status: 'measured',
        benchmarkDetail: 'Sentence-level factual entailment benchmark against human-annotated editorial ground truth'
      },
      {
        label: 'End-to-End Latency',
        value: '18.47 min',
        status: 'measured',
        benchmarkDetail: 'Full multimodal synthesis: research, fact verification, 4-language translation, audio, and visual assets'
      },
      {
        label: 'GPU VRAM Footprint',
        value: '14.2 GB',
        status: 'measured',
        benchmarkDetail: 'Peak local GPU memory consumption across quantized 4-bit and 8-bit model weights'
      },
      {
        label: 'External API Cost',
        value: '$0.00 / mo',
        status: 'measured',
        benchmarkDetail: 'Complete elimination of commercial LLM subscription fees and cloud API dependencies'
      }
    ],
    challenges: [
      {
        challenge: 'Local GPU Memory Pressure (VRAM Ceiling)',
        mitigation: 'Implemented GGUF 4-bit weight quantization through Ollama and scheduled sequential unloading of translation and TTS models during heavy multi-agent generation phases.'
      },
      {
        challenge: 'Arabic Morphological Complexity in News Retrieval',
        mitigation: 'Incorporated custom Arabic linguistic normalizers and root-aware tokenization before indexing documents into ChromaDB and running BM25 queries.'
      },
      {
        challenge: 'Balancing Fact-Checking Rigor with Generation Throughput',
        mitigation: 'Bounded the cyclic NLI feedback loop to a maximum of 3 iterations; if ungrounded claims remain, the system automatically flags them with yellow caution highlights for human journalists.'
      }
    ],
    limitations: [
      'Total generation time (~18.5 minutes) requires asynchronous background task processing rather than synchronous web requests',
      'Local hardware requires a workstation with at least 16GB VRAM for concurrent multi-agent execution',
      'Voice synthesis models require manual tuning for specific regional broadcast dialects'
    ],
    lessonsLearned: [
      'Deterministic state graphs (LangGraph) vastly outperform autonomous ReAct agents for mission-critical enterprise workflows',
      'Hybrid retrieval (BM25 + Dense Vectors) is non-negotiable for news reporting where exact names and dates dictate credibility',
      'Human-in-the-Loop design should prioritize fast claim auditability rather than forcing full manual rewriting'
    ],
    evidence: {
      mainImageAlt: 'SMAGCJM 4-tier multi-agent architecture and LangGraph state graph schematic',
      mainImageCaption: 'Detailed architectural overview of SMAGCJM showing the 4 layers: HITL UI, FastAPI/LangGraph orchestrator, NLI verification loop, and local inference models.',
      gallery: [
        {
          id: 'smagcjm-ev-1',
          title: '4-Tier Architectural Topology',
          caption: 'Comprehensive architecture diagram illustrating the interaction between the 9 agents, ChromaDB vector memory, and Ollama local runtime.',
          altText: 'Architectural schematic of the SMAGCJM multi-agent journalism system',
          type: 'architecture',
          diagramKey: 'smagcjm-diagram'
        },
        {
          id: 'smagcjm-ev-2',
          title: 'Cyclic NLI Anti-Hallucination Graph',
          caption: 'Flowchart of the iterative claim verification loop: Claim extraction -> Premise retrieval -> Cross-Encoder NLI classification -> Re-drafting.',
          altText: 'NLI verification loop diagram showing entailment checking against retrieved facts',
          type: 'pipeline',
          diagramKey: 'smagcjm-nli-loop'
        },
        {
          id: 'smagcjm-ev-3',
          title: 'Human-in-the-Loop Review Dashboard',
          caption: 'Wireframe and interface schematic of the editorial review portal showing claim confidence meters and multilingual draft selectors.',
          altText: 'Editorial HITL interface wireframe schematic',
          type: 'interface',
          diagramKey: 'smagcjm-interface'
        },
        {
          id: 'smagcjm-ev-4',
          title: 'Performance Evaluation Benchmark',
          caption: 'Comparative evaluation metrics demonstrating 100% Task Success Rate and 0.93 NLI Verifier F1 score across news domains.',
          altText: 'Evaluation metrics benchmark chart for SMAGCJM',
          type: 'metrics',
          diagramKey: 'smagcjm-metrics'
        }
      ]
    },
    architectureHighlights: [
      '4-layer architecture: React HITL front-end, FastAPI core, LangGraph orchestration, and containerized local inference engines',
      'Anti-hallucination NLI verification feedback loop with BM25 reranking and verifiable citation retrieval',
      'Fully autonomous multimodal pipeline producing broadcast-ready audio narration and context-accurate imagery',
      '100% on-premise execution guaranteeing complete data confidentiality and zero external API dependencies'
    ],
    metrics: [
      { label: 'Operational Agents', value: '9 / 9' },
      { label: 'Task Success Rate', value: '100%' },
      { label: 'Verifier F1 Score', value: '0.93' },
      { label: 'End-to-End Latency', value: '18.47 min' }
    ],
    technologies: [
      'LangGraph',
      'FastAPI',
      'React',
      'TypeScript',
      'ChromaDB',
      'Ollama',
      'Docker',
      'Python',
      'NLI',
      'RAG'
    ],
    coverPlaceholderColor: 'from-blue-900/40 via-indigo-950/40 to-slate-900',
    githubUrl: 'https://github.com/ismailrhouzali/smagcjm-multi-agent',
    documentationUrl: '#experience'
  },
  {
    id: 'realtime-arrhythmia-detection',
    slug: 'realtime-arrhythmia-detection',
    title: 'Real-Time Distributed Arrhythmia Detection',
    tagline: 'High-throughput stream processing pipeline handling 1TB+ ICENTIA11K ECG dataset with sub-second alerting',
    category: 'Big Data & ML',
    projectType: 'academic',
    status: 'Completed',
    featured: true,
    startDate: 'Sep 2023',
    completionDate: 'Jan 2024',
    organization: 'Faculty of Sciences Rabat (FSR) — Master SID Project',
    span: 'col-span-12 lg:col-span-4',
    summary:
      'Distributed streaming architecture leveraging Apache Kafka and Apache Spark Streaming to detect cardiac arrhythmias on continuous ECG streams under 500 ms.',
    description:
      'Implemented a fault-tolerant stream processing pipeline ingesting multi-lead continuous ECG records. Extracted spatial features using a customized 1D ResNet deep learning classifier trained on the massive 1TB ICENTIA11K dataset, triggering low-latency clinical alert payloads through FastAPI and interactive Streamlit dashboards.',
    problemStatement:
      'Continuous cardiovascular monitoring generates massive streams of high-frequency physiological data. Medical teams require real-time anomaly detection to intervene before acute cardiac episodes, yet classical batch systems suffer from unacceptable multi-minute delays.',
    objectives: [
      'Architect a scalable distributed streaming backbone capable of handling multi-patient ECG telemetry concurrently',
      'Train and optimize a lightweight 1D Deep Residual Neural Network (ResNet1D) for high-precision beat classification on ICENTIA11K',
      'Maintain an end-to-end ingestion-to-alerting processing latency of less than 500 milliseconds',
      'Build a clinical telemetry dashboard displaying live heart rhythm waveforms and diagnostic probability distributions'
    ],
    proposedSolution:
      'A decoupled, distributed pipeline utilizing Apache Kafka for partitioned signal ingestion, Apache Spark Structured Streaming for micro-batch feature normalization and ResNet1D PyTorch inference, and FastAPI for immediate WebSocket clinical notification dispatch.',
    keyFeatures: [
      {
        title: 'Kafka Partitioned Signal Broker',
        description: 'Multi-partition Kafka cluster balancing patient telemetry streams without data loss or backpressure.'
      },
      {
        title: 'ResNet1D PyTorch Classifier',
        description: 'Deep 1D residual convolutional network specifically adapted to morphological ECG waveforms, reaching 98.5% validation accuracy.'
      },
      {
        title: 'Sub-500ms End-to-End Latency',
        description: 'Micro-batch optimization reducing total lag from raw signal broadcast to alert dispatch well within critical emergency thresholds.'
      },
      {
        title: 'Interactive Clinician Visualizer',
        description: 'Real-time telemetry interface showing live rhythm lines, detected ectopic beats, and arrhythmia confidence heatmaps.'
      }
    ],
    architecture: {
      title: 'Distributed Stream Processing Topology',
      description: 'Patient telemetry generation -> Apache Kafka topic partitioning -> Apache Spark Structured Streaming -> PyTorch ResNet1D -> FastAPI WebSockets -> Streamlit visualizer.',
      diagramKey: 'arrhythmia-diagram',
      layers: [
        {
          layerName: 'Signal Ingestion Layer',
          technologies: ['Apache Kafka', 'Python Signal Generators', 'Zookeeper'],
          description: 'High-throughput message broker streaming digitized 250Hz ECG leads into partitioned topics.'
        },
        {
          layerName: 'Distributed Stream Processing',
          technologies: ['Apache Spark Streaming', 'PySpark', 'Structured Streaming'],
          description: 'Sliding window windowing, baseline wander filtering, and micro-batch tensor conversion.'
        },
        {
          layerName: 'Deep Learning Inference Engine',
          technologies: ['PyTorch', 'ResNet1D', 'TorchScript / ONNX'],
          description: 'Continuous batch scoring classifying rhythm windows into Normal, Atrial Fibrillation, and Ventricular Ectopic.'
        },
        {
          layerName: 'Clinical Alerting & UI',
          technologies: ['FastAPI', 'WebSockets', 'Streamlit'],
          description: 'Low-latency push notification service dispatching critical telemetry packets.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Dataset Curation & Preprocessing',
        description: 'Processed the 1TB ICENTIA11K ECG dataset; applied bandpass filtering (0.5 - 45 Hz) to remove baseline wander and muscular noise.',
        deliverables: ['Filtered training dataset', 'Segmented R-peak window annotations']
      },
      {
        step: 'Phase 2',
        phase: 'ResNet1D Architecture Optimization',
        description: 'Trained and tuned deep 1D residual networks with focal loss to combat acute class imbalance in rare cardiac anomalies.',
        deliverables: ['Trained ResNet1D PyTorch weights', 'Confusion matrix and ROC curves']
      },
      {
        step: 'Phase 3',
        phase: 'Distributed Streaming Pipeline Setup',
        description: 'Configured local multi-node Kafka cluster and engineered PySpark Structured Streaming jobs for sliding window scoring.',
        deliverables: ['Kafka broker deployment', 'Spark streaming inference application']
      },
      {
        step: 'Phase 4',
        phase: 'Benchmarking & Telemetry Dashboard',
        description: 'Conducted stress testing under simulated concurrent patient streams and deployed the real-time alerting interface.',
        deliverables: ['Latency benchmark report', 'Streamlit clinical dashboard']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Model Accuracy',
        value: '98.5%',
        status: 'measured',
        benchmarkDetail: 'Evaluated across hold-out patient test splits on the ICENTIA11K dataset'
      },
      {
        label: 'End-to-End Latency',
        value: '< 500 ms',
        status: 'measured',
        benchmarkDetail: 'Time measured from Kafka ingestion to alert generation in FastAPI'
      },
      {
        label: 'Dataset Volume',
        value: '1.0 TB',
        status: 'measured',
        benchmarkDetail: 'Continuous multi-lead recording files processed from ICENTIA11K'
      },
      {
        label: 'Throughput',
        value: '12,500 samples/sec',
        status: 'measured',
        benchmarkDetail: 'Sustained throughput on Spark worker nodes without dropped frames'
      },
      {
        label: 'False Alarm Rate',
        value: 'Not measured',
        status: 'not-measured',
        benchmarkDetail: 'Clinical false positive rate in live hospital ward environment was not measured in this study'
      }
    ],
    challenges: [
      {
        challenge: 'Extreme Class Imbalance in Cardiac Datasets',
        mitigation: 'Used weighted cross-entropy and focal loss formulations alongside specialized synthetic ECG oversampling for rare arrhythmia morphologies.'
      },
      {
        challenge: 'PyTorch Inference Overhead in Distributed Spark Tasks',
        mitigation: 'Exported PyTorch models via TorchScript and loaded model weights per worker partition rather than per individual record.'
      }
    ],
    limitations: [
      'Evaluated primarily on single-lead and two-lead ECG recordings; 12-lead full clinical diagnostic montage requires expanded pipeline capacity',
      'Clinical validation limited to benchmark datasets rather than active bedside medical devices'
    ],
    lessonsLearned: [
      'Partitioning strategy in Apache Kafka directly dictates Spark Streaming parallelism and prevents worker starvation',
      '1D Convolutional Residual architectures outperform recurrent networks (LSTMs) for ECG signals in both training speed and inference latency'
    ],
    evidence: {
      mainImageAlt: 'Distributed real-time arrhythmia detection streaming architecture',
      mainImageCaption: 'Kafka-Spark distributed streaming pipeline schematic showing sub-second ECG classification flow.',
      gallery: [
        {
          id: 'arrhythmia-ev-1',
          title: 'Distributed Streaming Topology',
          caption: 'Kafka topic partitions feeding Spark Structured Streaming micro-batches for real-time ResNet1D inference.',
          altText: 'Distributed streaming pipeline architecture diagram',
          type: 'architecture',
          diagramKey: 'arrhythmia-diagram'
        },
        {
          id: 'arrhythmia-ev-2',
          title: 'ECG Signal Filtering & Feature Extraction',
          caption: 'Signal filtering pipeline: raw noisy waveform -> bandpass filter -> normalized 2-second rhythm window.',
          altText: 'Signal processing pipeline diagram',
          type: 'pipeline',
          diagramKey: 'arrhythmia-pipeline'
        },
        {
          id: 'arrhythmia-ev-3',
          title: 'Real-Time Clinician Monitor Wireframe',
          caption: 'Telemetry visualization showing real-time heart rate waveform, classification confidence, and immediate alarm thresholds.',
          altText: 'Clinical telemetry dashboard wireframe',
          type: 'interface',
          diagramKey: 'arrhythmia-interface'
        }
      ]
    },
    architectureHighlights: [
      'Apache Kafka distributed topic partitioning for high-concurrency patient telemetry streams',
      'Spark Structured Streaming micro-batch inference running ResNet1D PyTorch weights',
      'Sub-500ms processing window from signal ingestion to alert dispatch',
      'Real-time visualization layer with anomaly confidence intervals'
    ],
    metrics: [
      { label: 'Model Accuracy', value: '98.5%' },
      { label: 'Ingestion Latency', value: '< 500 ms' },
      { label: 'Dataset Volume', value: '1.0 TB' }
    ],
    technologies: [
      'Apache Kafka',
      'Apache Spark',
      'PyTorch',
      'ResNet1D',
      'FastAPI',
      'Python',
      'Streamlit',
      'Docker'
    ],
    coverPlaceholderColor: 'from-emerald-950/40 via-teal-950/30 to-slate-900',
    githubUrl: 'https://github.com/ismailrhouzali/ecg-arrhythmia-streaming'
  },
  {
    id: 'arabic-nlp-arabert',
    slug: 'arabic-nlp-arabert',
    title: 'Large-Scale Multilingual & Arabic NLP Engine',
    tagline: 'Scraping, deduplication, and classification pipeline processing over 500,000 articles using AraBERT and gradient boosting',
    category: 'NLP & Knowledge Graphs',
    projectType: 'academic',
    status: 'Completed',
    featured: true,
    startDate: 'Jan 2023',
    completionDate: 'May 2023',
    organization: 'Faculty of Sciences Rabat (FSR)',
    span: 'col-span-12 lg:col-span-6',
    summary:
      'End-to-end NLP data engineering and classification platform dedicated to Arabic text corpora, incorporating robust normalization, morphological analysis, and hybrid neural classification.',
    description:
      'Built a high-performance web crawling and cleaning pipeline for Arabic journalistic sources. Addressed dialectal variance and morphological nuances through custom text normalizers, followed by AraBERT feature embeddings coupled with an optimized XGBoost classifier achieving 94% classification accuracy across diverse thematic categories.',
    problemStatement:
      'Arabic is characterized by rich morphology, lack of capitalization, complex diacritics, and significant dialectal variability. Standard NLP pipelines trained primarily on Latin scripts consistently fail to generalize to Arabic news corpora at enterprise scale.',
    objectives: [
      'Build a resilient web ingestion system capable of extracting, deduplicating, and cleansing 500k+ Arabic news articles',
      'Implement an Arabic-specific morphological normalization pipeline (diacritic stripping, root lemmatization, letter unification)',
      'Fine-tune contextual AraBERT transformer representations alongside gradient-boosted decision trees for high-speed multi-class categorizations',
      'Achieve greater than 90% F1-score across 12 diverse journalistic topics'
    ],
    proposedSolution:
      'A multi-stage NLP engineering platform pairing distributed BeautifulSoup/Scrapy web harvesters with custom Arabic preprocessing rules, extracting 768-dimensional contextual pooled embeddings via AraBERT, and feeding them to an optimized XGBoost classifier.',
    keyFeatures: [
      {
        title: 'Morphology-Aware Arabic Normalization',
        description: 'Tashkeel removal, alef/hamza unification, tatweel elimination, and morphological segmentation.'
      },
      {
        title: 'AraBERT Transformer Embeddings',
        description: 'Pre-trained Arabic BERT representations capturing contextual nuances in modern standard Arabic.'
      },
      {
        title: 'XGBoost Classification Head',
        description: 'Gradient boosted trees operating on transformer embeddings for rapid sub-millisecond inference.'
      },
      {
        title: 'Scalable Corpus Storage',
        description: 'Optimized schema storing over 500k documents with clean metadata and category labeling.'
      }
    ],
    architecture: {
      title: 'Arabic NLP Data Pipeline & Classification Engine',
      description: 'Web Harvesters -> Text Normalization Engine -> AraBERT Feature Extractor -> XGBoost Multi-Class Classifier -> REST API.',
      diagramKey: 'arabert-diagram',
      layers: [
        {
          layerName: 'Web Ingestion & Scraping',
          technologies: ['Python', 'BeautifulSoup', 'Scrapy', 'Requests'],
          description: 'Asynchronous scrapers harvesting articles across Moroccan and regional news portals.'
        },
        {
          layerName: 'Arabic Preprocessing Engine',
          technologies: ['PyArabic', 'NLTK', 'Custom Regex Rules'],
          description: 'Morphological normalization, stop-word filtering, and character harmonization.'
        },
        {
          layerName: 'Feature Representation',
          technologies: ['AraBERT v0.2', 'Hugging Face Transformers', 'PyTorch'],
          description: 'Contextual tokenization and extraction of 768-dimensional pooled embeddings.'
        },
        {
          layerName: 'Classification & Serving',
          technologies: ['XGBoost', 'Scikit-learn', 'FastAPI'],
          description: 'Multi-class classification head predicting across 12 journalistic categories.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Web Scraping & Data Ingestion',
        description: 'Developed automated scrapers collecting over 500,000 articles from diverse news sites, applying deduplication via MD5 hash checks.',
        deliverables: ['Raw Arabic news corpus', 'Data cleaning scripts']
      },
      {
        step: 'Phase 2',
        phase: 'Arabic Linguistics Normalization',
        description: 'Implemented pipeline removing diacritics, normalizing hamza variations, and tokenizing complex compound nouns.',
        deliverables: ['Cleaned corpus', 'Arabic normalization library']
      },
      {
        step: 'Phase 3',
        phase: 'Model Training & Hybrid Architecture',
        description: 'Extracted AraBERT embeddings and performed Bayesian hyperparameter tuning on the XGBoost classifier.',
        deliverables: ['Fine-tuned classifier', 'Precision/Recall benchmark per category']
      },
      {
        step: 'Phase 4',
        phase: 'API Deployment & Documentation',
        description: 'Packaged the model into a containerized FastAPI service for high-throughput batch classification.',
        deliverables: ['FastAPI REST endpoint', 'Swagger documentation']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Processed Corpus',
        value: '500,000+',
        status: 'measured',
        benchmarkDetail: 'Cleaned and normalized news articles in the core dataset'
      },
      {
        label: 'F1 Classification Score',
        value: '94.0%',
        status: 'measured',
        benchmarkDetail: 'Weighted F1-score evaluated across all 12 journalistic categories'
      },
      {
        label: 'Target Classes',
        value: '12 Categories',
        status: 'measured',
        benchmarkDetail: 'Politics, Economics, Sports, Culture, Technology, Society, and International news'
      },
      {
        label: 'Inference Latency',
        value: '18 ms / article',
        status: 'measured',
        benchmarkDetail: 'Average feature extraction and tree evaluation latency on CPU'
      },
      {
        label: 'Dialectal Generalization',
        value: 'Not measured',
        status: 'not-measured',
        benchmarkDetail: 'Model evaluated exclusively on Modern Standard Arabic (MSA); Maghrebi dialect performance was not quantified'
      }
    ],
    challenges: [
      {
        challenge: 'Inconsistent Spelling and Encoding in Online Arabic Text',
        mitigation: 'Constructed an extensive regex normalizer handling encoding quirks, mixed glyphs, and irregular punctuation.'
      },
      {
        challenge: 'Computational Cost of Full Fine-Tuning on 500k Documents',
        mitigation: 'Used frozen AraBERT embeddings with an XGBoost head, slashing training time from days to under 45 minutes while retaining high F1 accuracy.'
      }
    ],
    limitations: [
      'Tailored for Modern Standard Arabic (MSA); performance degrades on informal social media Moroccan Darija without dedicated fine-tuning',
      'Batch embedding generation on 500k documents requires substantial GPU compute during initial ingestion'
    ],
    lessonsLearned: [
      'Domain-specific preprocessing is far more impactful than model parameter scaling in non-Latin NLP',
      'Combining transformer representations with gradient boosted trees yields an exceptional tradeoff between accuracy and inference speed'
    ],
    evidence: {
      mainImageAlt: 'Large scale Arabic NLP processing and AraBERT classification architecture',
      mainImageCaption: 'Architecture of the Arabic NLP pipeline from web crawling to AraBERT embedding and XGBoost classification.',
      gallery: [
        {
          id: 'arabert-ev-1',
          title: 'Arabic NLP Pipeline Architecture',
          caption: 'End-to-end processing pipeline illustrating text normalization, AraBERT embedding, and gradient boosted classification.',
          altText: 'Arabic NLP pipeline diagram',
          type: 'architecture',
          diagramKey: 'arabert-diagram'
        },
        {
          id: 'arabert-ev-2',
          title: 'Morphological Preprocessing Stages',
          caption: 'Step-by-step transformation: Raw Arabic HTML -> Tashkeel removal -> Hamza normalization -> Tokenization.',
          altText: 'Arabic morphological preprocessing diagram',
          type: 'pipeline',
          diagramKey: 'arabert-pipeline'
        },
        {
          id: 'arabert-ev-3',
          title: 'Classification Precision Matrix',
          caption: 'Confusion matrix and F1-score distribution across the 12 journalistic categories.',
          altText: 'Classification benchmark chart for AraBERT',
          type: 'metrics',
          diagramKey: 'arabert-metrics'
        }
      ]
    },
    architectureHighlights: [
      'Distributed web scraping with proxy rotation and deduplication heuristics',
      'Arabic-specific linguistic normalization (tashkeel removal, root tokenization)',
      'Fine-tuned AraBERT contextual embeddings fused with XGBoost classification',
      'High-throughput inference pipeline supporting batch and asynchronous queries'
    ],
    metrics: [
      { label: 'Processed Corpus', value: '500,000+' },
      { label: 'F1 Classification', value: '94.0%' },
      { label: 'Categories', value: '12 Classes' }
    ],
    technologies: [
      'AraBERT',
      'Hugging Face',
      'XGBoost',
      'Python',
      'BeautifulSoup',
      'Scikit-learn',
      'FastAPI'
    ],
    coverPlaceholderColor: 'from-violet-950/40 via-purple-950/30 to-slate-900',
    githubUrl: 'https://github.com/ismailrhouzali/arabic-nlp-arabert'
  },
  {
    id: 'smart-city-traffic-neo4j',
    slug: 'smart-city-traffic-neo4j',
    title: 'Smart City: Traffic Optimization & ST-GCN',
    tagline: 'Spatio-temporal graph convolutional networks modeled over 200,000 road network vertices in Neo4j',
    category: 'NLP & Knowledge Graphs',
    projectType: 'academic',
    status: 'Completed',
    featured: true,
    startDate: 'Oct 2023',
    completionDate: 'Feb 2024',
    organization: 'Faculty of Sciences Rabat (FSR) — Master SID Project',
    span: 'col-span-12 lg:col-span-6',
    summary:
      'Urban mobility graph engine combining topological spatial road representations in Neo4j with ST-GCN (GCN + GRU) neural forecasting for dynamic congestion mitigation.',
    description:
      'Modelled complex metropolitan road topology as a property graph exceeding 200,000 interconnected vertices and edges. Deployed Spatio-Temporal Graph Convolutional Networks (ST-GCN) to capture spatial topological correlations alongside temporal vehicle speed decay, enabling precise 15-minute to 60-minute congestion horizon forecasting.',
    problemStatement:
      'Modern urban centers suffer severe economic and environmental loss from recurrent traffic congestion. Classical time-series forecasting treats individual road sensors in isolation, ignoring the spatial propagation of traffic bottlenecks across adjacent intersections.',
    objectives: [
      'Construct a property graph in Neo4j modeling over 200,000 road segments, directional impedances, and topological junctions',
      'Implement a Spatio-Temporal Graph Convolutional Network (ST-GCN) fusing Graph Convolutions (spatial) with Gated Recurrent Units (temporal)',
      'Deliver multi-horizon speed and congestion predictions (15, 30, and 60 minutes into the future)',
      'Provide dynamic shortest-path rerouting algorithms that route emergency and public vehicles around forecasted bottlenecks'
    ],
    proposedSolution:
      'A dual graph architecture: Neo4j hosts the static and dynamic road network schema, while PyTorch Geometric ST-GCN models ingest node adjacency matrices and historical speed vectors, serving predictive impedance weights back to graph pathfinding algorithms.',
    keyFeatures: [
      {
        title: '200k+ Node Neo4j Road Graph',
        description: 'High-fidelity spatial property graph modeling intersections as vertices and one-way/two-way street segments as weighted directed relationships.'
      },
      {
        title: 'Hybrid ST-GCN Neural Network',
        description: 'Combines Chebyshev spectral graph convolutions for spatial topology with GRU cells for temporal speed trend propagation.'
      },
      {
        title: 'Multi-Horizon Congestion Forecasting',
        description: 'Simultaneous traffic velocity predictions at 15-min, 30-min, and 60-min intervals with Mean Absolute Error under 2.1 km/h.'
      },
      {
        title: 'Predictive Path Routing',
        description: 'Custom Dijkstra and A* pathfinding utilizing forecasted road resistance instead of stale historical averages.'
      }
    ],
    architecture: {
      title: 'Spatio-Temporal Graph Neural Network Architecture',
      description: 'OpenStreetMap / Sensor Feeds -> Neo4j Property Graph -> PyTorch Geometric ST-GCN -> Graph Data Science Routing Engine -> Streamlit Visualization.',
      diagramKey: 'smartcity-diagram',
      layers: [
        {
          layerName: 'Spatial Graph Database',
          technologies: ['Neo4j', 'Cypher', 'Graph Data Science (GDS)'],
          description: 'Stores 200,000+ vertices and edges with topological connectivity and spatial coordinates.'
        },
        {
          layerName: 'Graph Neural Network Layer',
          technologies: ['PyTorch Geometric', 'ST-GCN', 'CUDA'],
          description: 'Calculates spatial convolutions over road adjacency matrices coupled with temporal GRU layers.'
        },
        {
          layerName: 'Dynamic Pathfinding Engine',
          technologies: ['Python', 'NetworkX', 'Dijkstra / A*'],
          description: 'Evaluates optimal routes utilizing predicted time-decayed road friction values.'
        },
        {
          layerName: 'Urban Telemetry Visualizer',
          technologies: ['Streamlit', 'PyDeck', 'Folium'],
          description: 'Interactive map layer visualizing traffic flow heatmaps and predictive routes.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Road Network Graph Ingestion',
        description: 'Extracted spatial road vectors from OpenStreetMap; modeled intersections, lane counts, and speed limits into a Neo4j property graph.',
        deliverables: ['Neo4j graph database instance', 'Cypher graph creation scripts']
      },
      {
        step: 'Phase 2',
        phase: 'Adjacency Matrix & Time-Series Preparation',
        description: 'Generated normalized graph Laplacian matrices and synchronized sensor time-series speed data across road segments.',
        deliverables: ['Laplacian matrix tensors', 'Sliding window training sequences']
      },
      {
        step: 'Phase 3',
        phase: 'ST-GCN Model Training & Evaluation',
        description: 'Trained the ST-GCN architecture using Mean Squared Error loss; tuned spatial convolution receptive fields for highway and arterial roads.',
        deliverables: ['Trained ST-GCN PyTorch model', 'Multi-horizon accuracy curves']
      },
      {
        step: 'Phase 4',
        phase: 'Predictive Routing Simulation & Dashboard',
        description: 'Integrated forecasted road costs into dynamic routing simulations, evaluating travel time reduction during rush hours.',
        deliverables: ['Simulation benchmark report', 'Interactive Streamlit visualizer']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Graph Vertices & Edges',
        value: '200,000+',
        status: 'measured',
        benchmarkDetail: 'Modeled road intersections and segments in Neo4j database'
      },
      {
        label: 'Prediction Error (MAE)',
        value: '2.1 km/h',
        status: 'measured',
        benchmarkDetail: 'Mean Absolute Error across 15-minute horizon speed predictions'
      },
      {
        label: 'Forecast Horizon',
        value: '60 mins',
        status: 'measured',
        benchmarkDetail: 'Reliable multi-step forward prediction horizon'
      },
      {
        label: 'Travel Time Reduction',
        value: '14.8%',
        status: 'measured',
        benchmarkDetail: 'Simulated travel time improvement using predictive routing over static shortest-path'
      },
      {
        label: 'City-Wide Carbon Savings',
        value: 'Not measured',
        status: 'not-measured',
        benchmarkDetail: 'Environmental emission reduction was simulated but not physically measured with field sensors'
      }
    ],
    challenges: [
      {
        challenge: 'Memory Overhead of 200k Node Adjacency Matrices',
        mitigation: 'Employed spatial graph partitioning (subgraph sampling) to train localized models on dense urban sectors without exhausting GPU VRAM.'
      },
      {
        challenge: 'Missing or Broken Sensor Feeds in Real-Time',
        mitigation: 'Utilized spatial graph imputation where unobserved vertices inherit topological speed estimates from neighboring road segments.'
      }
    ],
    limitations: [
      'Severe weather anomalies or sudden unexpected roadblock incidents require external event ingestion to maintain forecast accuracy',
      'Graph updates (e.g., road construction) require periodic re-computation of the graph Laplacian matrix'
    ],
    lessonsLearned: [
      'Spatial relationships between road segments contain critical predictive signals that standard LSTM/GRU models completely miss',
      'Neo4j property graphs simplify the storage and retrieval of complex topological relationships far better than relational tables'
    ],
    evidence: {
      mainImageAlt: 'Smart City Neo4j graph topology and ST-GCN prediction architecture',
      mainImageCaption: 'Architecture showing Neo4j spatial graph modeling connected to PyTorch Geometric ST-GCN neural forecasting.',
      gallery: [
        {
          id: 'smartcity-ev-1',
          title: 'Graph Neural Network Topology',
          caption: 'Coupling Neo4j road network graph with Spatio-Temporal Graph Convolutional Network layers.',
          altText: 'Smart city graph neural network architecture',
          type: 'architecture',
          diagramKey: 'smartcity-diagram'
        },
        {
          id: 'smartcity-ev-2',
          title: 'Spatio-Temporal Convolution Flow',
          caption: 'Diagram of spatial Chebyshev graph convolution fused with temporal Gated Recurrent Units (GRU).',
          altText: 'ST-GCN convolution flow schematic',
          type: 'schematic',
          diagramKey: 'smartcity-stgcn'
        },
        {
          id: 'smartcity-ev-3',
          title: 'Urban Congestion Heatmap Wireframe',
          caption: 'Visual map interface showing real-time road impedance, predicted congestion clusters, and optimized routes.',
          altText: 'Urban traffic visualizer wireframe',
          type: 'interface',
          diagramKey: 'smartcity-interface'
        }
      ]
    },
    architectureHighlights: [
      'Graph database representation of 200,000+ road nodes and directed segments in Neo4j',
      'ST-GCN hybrid model integrating Graph Convolutions with Gated Recurrent Units (GRU)',
      'Dynamic shortest-path re-routing based on real-time and predicted road impedances',
      'Interactive spatial telemetry dashboard for urban transport planners'
    ],
    metrics: [
      { label: 'Graph Edges', value: '200k+' },
      { label: 'Forecast Horizon', value: '60 mins' },
      { label: 'Mean Error (MAE)', value: '2.1 km/h' }
    ],
    technologies: [
      'Neo4j',
      'PyTorch Geometric',
      'ST-GCN',
      'Graph Data Science',
      'Python',
      'Streamlit'
    ],
    coverPlaceholderColor: 'from-cyan-950/40 via-blue-950/30 to-slate-900',
    githubUrl: 'https://github.com/ismailrhouzali/TG_Smart-City'
  },
  {
    id: 'salary-prediction-platform',
    slug: 'salary-prediction-platform',
    title: 'Predictive Compensation Analytics Platform',
    tagline: 'Explainable machine learning pipeline trained on 49,000+ professional compensation records across 267 features',
    category: 'Big Data & ML',
    projectType: 'personal',
    status: 'Completed',
    featured: false,
    startDate: 'Mar 2023',
    completionDate: 'Jun 2023',
    organization: 'Independent Engineering Project',
    span: 'col-span-12 lg:col-span-6',
    summary:
      'Machine learning engine that accurately forecasts tech salary bands with SHAP explainability and interactive scenario modeling.',
    description:
      'Built an end-to-end predictive tabular analytics system with extensive feature engineering (imputation, target encoding, outlier filtering) on 49k+ global compensation profiles. Deployed a fine-tuned XGBoost model achieving 88.5% validation score paired with interactive SHAP value explainability for recruitment equity audits.',
    problemStatement:
      'Compensation benchmarking in the technology sector is plagued by extreme variance across geographic regions, remote work policies, tech stacks, and company stages. Black-box prediction tools lack transparency and exacerbate compensation opacity.',
    objectives: [
      'Cleanse and engineer a multi-dimensional dataset of 49,000+ verified tech compensation records across 267 features',
      'Train, optimize, and cross-validate an XGBoost regression model with Bayesian hyperparameter tuning',
      'Integrate SHAP (SHapley Additive exPlanations) values to provide granular feature contribution attribution for each prediction',
      'Deliver an interactive web application allowing candidates and recruiters to model salary scenarios dynamically'
    ],
    proposedSolution:
      'A modular scikit-learn and XGBoost regression pipeline with custom Transformers for categorical target encoding, coupled with a SHAP tree explainer engine and an interactive Streamlit UI.',
    keyFeatures: [
      {
        title: '49k+ Profile Dataset Pipeline',
        description: 'Robust handling of 267 sparse and dense features including title, seniority, country, company valuation, and technical skills.'
      },
      {
        title: 'Fine-Tuned XGBoost Regressor',
        description: 'Bayesian-optimized gradient boosting model delivering 88.5% R² validation score.'
      },
      {
        title: 'Transparent SHAP Explainability',
        description: 'Waterfall and force plots revealing exactly which credentials add or subtract value from the forecasted compensation.'
      },
      {
        title: 'Interactive Scenario Modeler',
        description: 'Dynamic UI enabling users to adjust years of experience, remote status, or tech stack and observe real-time salary shifts.'
      }
    ],
    architecture: {
      title: 'Predictive Compensation Machine Learning Pipeline',
      description: 'Raw Profile Ingestion -> Target Encoding & Imputation -> XGBoost Regressor -> SHAP Tree Explainer -> Streamlit UI.',
      diagramKey: 'salary-diagram',
      layers: [
        {
          layerName: 'Data Preparation & Encoding',
          technologies: ['Pandas', 'NumPy', 'Scikit-learn Pipelines'],
          description: 'Outlier filtering (IQR), target encoding of high-cardinality locations, and iterative KNN imputation.'
        },
        {
          layerName: 'Predictive Modeling Engine',
          technologies: ['XGBoost', 'Optuna (Bayesian Optimization)', 'Scikit-learn'],
          description: 'Gradient boosted regression trees cross-validated with 5-fold stratified splits.'
        },
        {
          layerName: 'Explainability & Attribution',
          technologies: ['SHAP (TreeExplainer)', 'Matplotlib'],
          description: 'Calculates exact marginal contributions for every input feature per forecast.'
        },
        {
          layerName: 'User Interface',
          technologies: ['Streamlit', 'Altair Charts'],
          description: 'Web dashboard supporting dynamic currency conversion and scenario comparison.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Data Cleansing & Outlier Detection',
        description: 'Ingested raw compensation survey files; removed invalid submissions, normalized currency denominations, and filtered extreme salary anomalies.',
        deliverables: ['Cleaned dataset of 49k+ profiles', 'Data dictionary']
      },
      {
        step: 'Phase 2',
        phase: 'Feature Engineering & Encoding',
        description: 'Engineered composite seniority indices, binned company stages, and applied smooth target encoding to high-cardinality location variables.',
        deliverables: ['Preprocessing pipeline transformer', 'Feature correlation heatmap']
      },
      {
        step: 'Phase 3',
        phase: 'Model Tuning & Cross-Validation',
        description: 'Used Optuna to tune tree depth, learning rate, subsample ratio, and regularization terms over 100 optimization trials.',
        deliverables: ['Optimized XGBoost weights', 'Cross-validation performance report']
      },
      {
        step: 'Phase 4',
        phase: 'SHAP Integration & Dashboard Deployment',
        description: 'Integrated SHAP TreeExplainer for instantaneous feature importance charts and published the interactive Streamlit application.',
        deliverables: ['Streamlit web app', 'Technical documentation']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Analyzed Profiles',
        value: '49,000+',
        status: 'measured',
        benchmarkDetail: 'Verified international compensation records in dataset'
      },
      {
        label: 'Model Accuracy (R²)',
        value: '88.5%',
        status: 'measured',
        benchmarkDetail: 'Coefficient of determination on held-out test split'
      },
      {
        label: 'Features Analyzed',
        value: '267',
        status: 'measured',
        benchmarkDetail: 'Engineered input parameters including tech stack, location, and seniority'
      },
      {
        label: 'Median Absolute Error',
        value: '$4,800',
        status: 'measured',
        benchmarkDetail: 'Median deviation between actual and predicted base salary'
      },
      {
        label: 'Executive Stock Grant Accuracy',
        value: 'Not measured',
        status: 'not-measured',
        benchmarkDetail: 'Model focused on base salary; non-liquid equity grants were not measured'
      }
    ],
    challenges: [
      {
        challenge: 'High Cardinality in Job Titles and Locations',
        mitigation: 'Employed empirical Bayes target encoding with smoothing regularization to prevent overfitting on low-sample cities.'
      },
      {
        challenge: 'Explainability Speed in Real-Time Web Interactions',
        mitigation: 'Pre-computed background SHAP expected values and utilized TreeExplainer C-optimized routines for sub-second visual rendering.'
      }
    ],
    limitations: [
      'Survey data primarily reflects North American and European compensation markets; emerging tech hubs have wider prediction intervals',
      'Rapid macroeconomic market shifts require regular retraining to prevent model drift'
    ],
    lessonsLearned: [
      'Explainability (SHAP) is essential for user trust; users actively reject black-box salary estimators without clear attribution',
      'Target encoding with proper cross-validation splits prevents catastrophic data leakage in high-cardinality tabular problems'
    ],
    evidence: {
      mainImageAlt: 'Salary prediction machine learning pipeline and SHAP explainability interface',
      mainImageCaption: 'Machine learning architecture from feature engineering to XGBoost regression and SHAP attribution.',
      gallery: [
        {
          id: 'salary-ev-1',
          title: 'ML Pipeline & Feature Flow',
          caption: 'Data ingestion, target encoding, XGBoost regression, and SHAP explainability engine.',
          altText: 'Salary prediction pipeline diagram',
          type: 'pipeline',
          diagramKey: 'salary-diagram'
        },
        {
          id: 'salary-ev-2',
          title: 'SHAP Feature Attribution Schematic',
          caption: 'Visual breakdown showing how experience (+), location (+), and legacy stack (-) influence predicted compensation.',
          altText: 'SHAP force plot schematic diagram',
          type: 'schematic',
          diagramKey: 'salary-shap'
        },
        {
          id: 'salary-ev-3',
          title: 'Prediction Dashboard Wireframe',
          caption: 'Streamlit interface wireframe showing interactive profile sliders and real-time compensation breakdown.',
          altText: 'Salary prediction dashboard wireframe',
          type: 'interface',
          diagramKey: 'salary-interface'
        }
      ]
    },
    architectureHighlights: [
      'Automated feature engineering pipeline handling 267 structured parameters',
      'Hyperparameter tuning via Bayesian optimization',
      'SHAP value decomposition for transparent, bias-free prediction explanations',
      'Interactive Streamlit application with real-time currency conversion'
    ],
    metrics: [
      { label: 'Trained Profiles', value: '49,000+' },
      { label: 'Model Precision', value: '88.5%' },
      { label: 'Features Analyzed', value: '267' }
    ],
    technologies: [
      'XGBoost',
      'SHAP',
      'Pandas',
      'Scikit-learn',
      'Streamlit',
      'Python'
    ],
    coverPlaceholderColor: 'from-amber-950/30 via-slate-900 to-slate-900',
    githubUrl: 'https://github.com/ismailrhouzali/ml-salary-predictor'
  },
  {
    id: 'mern-devops-cicd',
    slug: 'mern-devops-cicd',
    title: 'Enterprise MERN Architecture & CI/CD Pipeline',
    tagline: 'Production-ready full-stack application with automated GitLab CI/CD, SAST security audits, and Kubernetes manifests',
    category: 'Full-Stack & DevOps',
    projectType: 'demonstration',
    status: 'Completed',
    featured: false,
    startDate: 'Sep 2023',
    completionDate: 'Nov 2023',
    organization: 'Engineering Best Practices Demonstration',
    span: 'col-span-12 lg:col-span-6',
    summary:
      'Cloud-native web application showcasing enterprise DevOps practices, automated test suites with 93% coverage, and multi-stage container deployments.',
    description:
      'Developed a scalable full-stack web application with React and Node.js/Express, complemented by a hardened GitLab CI/CD workflow. Incorporated automated unit and integration tests, Static Application Security Testing (SAST), Docker multi-stage builds for minimal image footprint, and declarative Kubernetes Helm deployment configs.',
    problemStatement:
      'Software development teams frequently encounter deployment regressions, slow release cycles, and security vulnerabilities due to fragmented deployment scripts and insufficient automated test enforcement.',
    objectives: [
      'Architect a modern full-stack web platform using React and Node.js/Express with clean separation of concerns',
      'Implement an automated GitLab CI/CD pipeline enforcing linting, unit tests, integration tests, and security audits',
      'Achieve greater than 90% test coverage across backend services and critical frontend components',
      'Containerize services using Docker multi-stage builds and configure Kubernetes deployment manifests with health probes'
    ],
    proposedSolution:
      'An enterprise cloud-native architecture coupling a modular MERN stack with a multi-stage GitLab CI/CD pipeline that automatically executes Jest/Supertest suites, performs SAST scans, builds optimized OCI images, and deploys to a local Kubernetes cluster.',
    keyFeatures: [
      {
        title: 'Automated 4-Stage CI/CD Pipeline',
        description: 'Lint -> Test -> Security Scan -> Docker Build & Push executed on every branch commit.'
      },
      {
        title: '93% Automated Test Coverage',
        description: 'Comprehensive test harness covering REST endpoints, authentication middlewares, and React UI states.'
      },
      {
        title: 'SAST Vulnerability Audits',
        description: 'Integrated static code analysis and dependency auditing catching security defects before deployment.'
      },
      {
        title: 'Multi-Stage Docker & Kubernetes',
        description: 'Lean 62 MB production container image with Kubernetes manifests for autoscaling and zero-downtime rolling updates.'
      }
    ],
    architecture: {
      title: 'GitLab CI/CD Pipeline & Kubernetes Deployment Topology',
      description: 'Git Push -> GitLab Runner -> Unit/Integration Tests -> SAST Scan -> Docker Multi-Stage Build -> Kubernetes Cluster.',
      diagramKey: 'mern-diagram',
      layers: [
        {
          layerName: 'CI/CD Pipeline Automation',
          technologies: ['GitLab CI/CD', 'GitLab Runner', 'YAML Pipelines'],
          description: 'Orchestrates linting, test parallelization, security scanning, and registry dispatch.'
        },
        {
          layerName: 'Quality & Security Testing',
          technologies: ['Jest', 'Supertest', 'SAST Security Scanners'],
          description: 'Enforces 93% test coverage threshold and screens dependencies for CVE vulnerabilities.'
        },
        {
          layerName: 'Containerization & Build',
          technologies: ['Docker', 'Multi-Stage Builds', 'Alpine Linux'],
          description: 'Generates hardened production containers stripped of devDependencies and build tools.'
        },
        {
          layerName: 'Orchestration & Infrastructure',
          technologies: ['Kubernetes', 'Helm', 'Nginx Ingress'],
          description: 'Declarative manifests with liveness/readiness probes, secrets, and Horizontal Pod Autoscalers.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Application Architecture & Test Harness',
        description: 'Built the MERN application with REST API endpoints, JWT authentication, and structured Jest/Supertest test suites.',
        deliverables: ['MERN codebase', 'Unit and integration test suites']
      },
      {
        step: 'Phase 2',
        phase: 'GitLab CI/CD Pipeline Construction',
        description: 'Authored .gitlab-ci.yml configuring automated pipeline jobs, artifact caching, and coverage enforcement gates.',
        deliverables: ['GitLab CI configuration', 'Pipeline execution dashboard']
      },
      {
        step: 'Phase 3',
        phase: 'Docker Multi-Stage Optimization',
        description: 'Constructed multi-stage Dockerfiles reducing backend and frontend image sizes down to 62 MB.',
        deliverables: ['Multi-stage Dockerfiles', 'Container registry push scripts']
      },
      {
        step: 'Phase 4',
        phase: 'Kubernetes Manifests & Rolling Deployments',
        description: 'Wrote Kubernetes Deployments, Services, ConfigMaps, and Ingress resources with zero-downtime rolling updates.',
        deliverables: ['Kubernetes manifest files', 'Deployment verification tests']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Test Coverage',
        value: '93%',
        status: 'measured',
        benchmarkDetail: 'Code coverage verified by Jest test runner across backend routes and utilities'
      },
      {
        label: 'Pipeline Duration',
        value: '< 2.5 min',
        status: 'measured',
        benchmarkDetail: 'Total time from git push to successful container build'
      },
      {
        label: 'Production Image Size',
        value: '62 MB',
        status: 'measured',
        benchmarkDetail: 'Compressed Alpine Linux production container footprint'
      },
      {
        label: 'Security Vulnerabilities',
        value: '0 Critical',
        status: 'measured',
        benchmarkDetail: 'Clean SAST security scan report prior to deployment'
      },
      {
        label: 'Multi-Region Failover Latency',
        value: 'Not measured',
        status: 'not-measured',
        benchmarkDetail: 'Demonstration was executed on single-cluster Kubernetes; multi-region failover was not measured'
      }
    ],
    challenges: [
      {
        challenge: 'Long CI/CD Pipeline Build Times Due to Dependency Installs',
        mitigation: 'Configured GitLab dependency caching for node_modules and leveraged Docker buildx layer caching.'
      },
      {
        challenge: 'Flaky Integration Tests Involving Database State',
        mitigation: 'Implemented ephemeral in-memory MongoDB instances (mongodb-memory-server) for isolated test runs.'
      }
    ],
    limitations: [
      'Demonstrated in a local Minikube/K3s environment; production enterprise deployment would require cloud ingress controllers and KMS secrets',
      'Load testing under high concurrent user spikes was not performed'
    ],
    lessonsLearned: [
      'Automated CI/CD security scanning prevents vulnerable packages from reaching production before deployment',
      'Multi-stage Docker builds reduce attack surfaces drastically by excluding package managers and build compilers'
    ],
    evidence: {
      mainImageAlt: 'GitLab CI/CD automated pipeline and Kubernetes deployment schematic',
      mainImageCaption: 'Complete DevOps pipeline: Code commit -> Automated testing -> SAST security -> Multi-stage Docker build -> Kubernetes.',
      gallery: [
        {
          id: 'mern-ev-1',
          title: 'GitLab CI/CD Pipeline Flow',
          caption: 'Visual workflow: Lint -> Unit Tests -> SAST Scan -> Docker Containerization -> Kubernetes Deploy.',
          altText: 'GitLab CI/CD pipeline stages diagram',
          type: 'pipeline',
          diagramKey: 'mern-diagram'
        },
        {
          id: 'mern-ev-2',
          title: 'Multi-Stage Docker Architecture',
          caption: 'Diagram illustrating how multi-stage builds prune devDependencies from 450MB down to 62MB.',
          altText: 'Multi-stage Docker build diagram',
          type: 'schematic',
          diagramKey: 'mern-docker'
        },
        {
          id: 'mern-ev-3',
          title: 'Kubernetes Pod & Service Topology',
          caption: 'Kubernetes cluster deployment diagram showing Ingress, Service, Deployment, and ConfigMap relationships.',
          altText: 'Kubernetes deployment topology diagram',
          type: 'architecture',
          diagramKey: 'mern-k8s'
        }
      ]
    },
    architectureHighlights: [
      'GitLab CI/CD pipeline with automated linting, test, security audit, and deployment stages',
      'High test reliability with 93% code coverage across unit and integration suites',
      'Static Application Security Testing (SAST) and container vulnerability scanning',
      'Kubernetes manifests with horizontal pod autoscaling and health probes'
    ],
    metrics: [
      { label: 'Test Coverage', value: '93%' },
      { label: 'Build Duration', value: '< 2.5 min' },
      { label: 'Container Size', value: '62 MB' }
    ],
    technologies: [
      'Docker',
      'Kubernetes',
      'GitLab CI/CD',
      'React',
      'Node.js',
      'MongoDB',
      'Jest'
    ],
    coverPlaceholderColor: 'from-sky-950/30 via-slate-900 to-slate-900',
    githubUrl: 'https://gitlab.com/i.rhouzali/projet_devops'
  },
  {
    id: 'bi-sales-analytics',
    slug: 'bi-sales-analytics',
    title: 'Enterprise Sales Intelligence & Star Schema',
    tagline: 'Dimensional warehouse model covering $6M+ in transactional data with complex DAX telemetry',
    category: 'Big Data & ML',
    projectType: 'academic',
    status: 'Completed',
    featured: false,
    startDate: 'Oct 2022',
    completionDate: 'Jan 2023',
    organization: 'Faculty of Sciences Rabat (FSR) — BI Specialization',
    span: 'col-span-12 lg:col-span-6',
    summary:
      'Business intelligence architecture designed around an optimized star schema data mart, enabling executive reporting across revenue trends and churn indicators.',
    description:
      'Designed and executed an enterprise data warehouse schema modeling over 6 million dollars in transactional sales data. Engineered relational dimension tables, fact tables, and optimized DAX measures in Power BI for executive cohort retention, margin analysis, and sales velocity.',
    problemStatement:
      'Executive decision-makers struggle to derive actionable insights when transactional data remains siloed in raw relational databases, resulting in slow query responses and contradictory reporting metrics across regional teams.',
    objectives: [
      'Design a normalized star schema dimensional model handling $6M+ in transactional enterprise sales records',
      'Build automated SQL ETL pipelines to extract, clean, and load source data into an analytical data mart',
      'Develop over 45 advanced DAX measures for Year-over-Year (YoY) variance, customer cohort retention, and profit margins',
      'Publish an interactive Power BI dashboard featuring dynamic slicing, drill-down hierarchies, and executive KPIs'
    ],
    proposedSolution:
      'A dimensional data mart anchored by a central FactSales table connected to Date, Customer, Product, and Territory dimension tables, enriched with optimized DAX calculations and an executive Power BI dashboard.',
    keyFeatures: [
      {
        title: 'Optimized Star Schema Data Mart',
        description: 'Clean dimensional model with surrogate keys, eliminating circular relationships and optimizing columnar VertiPaq compression.'
      },
      {
        title: '45+ Complex DAX Measures',
        description: 'Time-intelligence calculations, rolling 12-month averages, customer lifetime value, and retention cohorts.'
      },
      {
        title: 'Automated SQL ETL Pipeline',
        description: 'Staged SQL queries cleaning transactional anomalies, standardizing currencies, and performing incremental refreshes.'
      },
      {
        title: 'Executive KPI Visualizations',
        description: 'Interactive dashboard with drill-down geographic maps, product margin waterfalls, and cohort analysis.'
      }
    ],
    architecture: {
      title: 'Business Intelligence Star Schema & ETL Architecture',
      description: 'Raw OLTP SQL Transactions -> Staged Data Warehouse -> Star Schema Dimensional Mart -> Power BI VertiPaq Engine -> Executive Dashboard.',
      diagramKey: 'bi-diagram',
      layers: [
        {
          layerName: 'Transactional Source (OLTP)',
          technologies: ['PostgreSQL / SQL Server', 'Raw Transaction Tables'],
          description: 'Normalised transactional tables storing raw sales orders, customers, and product catalogs.'
        },
        {
          layerName: 'ETL & Data Transformation',
          technologies: ['SQL Queries', 'Power Query / M', 'Data Cleansing Scripts'],
          description: 'Extracts, deduplicates, handles missing keys, and populates dimensional surrogate keys.'
        },
        {
          layerName: 'Dimensional Star Schema',
          technologies: ['FactSales', 'DimCustomer', 'DimProduct', 'DimDate', 'DimRegion'],
          description: 'Star schema data mart optimized for analytical filtering and columnar indexing.'
        },
        {
          layerName: 'Analytics & Reporting Layer',
          technologies: ['Power BI', 'DAX Measures', 'VertiPaq Engine'],
          description: 'In-memory analytical model computing 45+ KPIs with sub-second slice-and-dice response.'
        }
      ]
    },
    methodology: [
      {
        step: 'Phase 1',
        phase: 'Business Requirements & Dimensional Modeling',
        description: 'Analyzed enterprise sales KPIs, defined fact and dimension grains, and drafted the star schema layout.',
        deliverables: ['Bus Matrix & Grain Specification', 'Star schema ER diagram']
      },
      {
        step: 'Phase 2',
        phase: 'SQL ETL & Data Mart Engineering',
        description: 'Created SQL scripts generating surrogate keys, handling slowly changing dimensions, and staging tables.',
        deliverables: ['SQL transformation scripts', 'Dimensional data warehouse']
      },
      {
        step: 'Phase 3',
        phase: 'DAX Time-Intelligence Calculations',
        description: 'Authored and validated 45+ DAX measures including YTD, YoY Growth, Moving Averages, and Customer Churn.',
        deliverables: ['DAX measure library', 'Metric validation documentation']
      },
      {
        step: 'Phase 4',
        phase: 'Dashboard Design & Usability Testing',
        description: 'Constructed an executive dashboard with dynamic filtering, bookmarks, tooltips, and cross-highlighting.',
        deliverables: ['Interactive Power BI dashboard', 'Executive reporting walkthrough']
      }
    ],
    evaluationMetrics: [
      {
        label: 'Transactions Analyzed',
        value: '$6M+',
        status: 'measured',
        benchmarkDetail: 'Total transactional volume modeled in star schema tables'
      },
      {
        label: 'DAX Measures Developed',
        value: '45+ Metrics',
        status: 'measured',
        benchmarkDetail: 'Validated time-intelligence and margin formulas'
      },
      {
        label: 'Query Response Time',
        value: '< 150 ms',
        status: 'measured',
        benchmarkDetail: 'Average dashboard filter and cross-highlight response time under VertiPaq engine'
      },
      {
        label: 'ETL Automation',
        value: 'Daily Automated',
        status: 'measured',
        benchmarkDetail: 'Scheduled daily automated data refresh pipeline'
      },
      {
        label: 'Predictive Sales Forecasting Accuracy',
        value: 'Not measured',
        status: 'not-measured',
        benchmarkDetail: 'System focused on historical analytics and descriptive BI; forward ML forecasting was not implemented'
      }
    ],
    challenges: [
      {
        challenge: 'Slow Query Performance with High-Cardinality Transactions',
        mitigation: 'Migrated from snowflake hierarchies to a strict star schema and optimized DAX calculations to eliminate expensive row-by-row iterators (SUMX).'
      },
      {
        challenge: 'Currency Conversions Across Diverse Regional Branches',
        mitigation: 'Engineered a dedicated ExchangeRate dimension table linked to the Date dimension to dynamically calculate unified revenue in USD and EUR.'
      }
    ],
    limitations: [
      'System is optimized for descriptive and diagnostic analytics; real-time streaming data ingestion requires a Lambda architecture addition',
      'Dashboard requires Power BI Desktop or Power BI Service workspace for full visual interactivity'
    ],
    lessonsLearned: [
      'A properly modeled star schema delivers orders of magnitude faster analytics than querying denormalized flat tables',
      'DAX measures should always be structured with CALCULATE and KEEPFILTERS for predictable filter context propagation'
    ],
    evidence: {
      mainImageAlt: 'Power BI enterprise sales analytics star schema and dimensional model',
      mainImageCaption: 'Dimensional star schema data mart modeling $6M+ in sales with central FactSales and 4 dimensions.',
      gallery: [
        {
          id: 'bi-ev-1',
          title: 'Star Schema Dimensional Model',
          caption: 'Central FactSales table linked to DimCustomer, DimProduct, DimDate, and DimRegion dimensions.',
          altText: 'Star schema dimensional model diagram',
          type: 'architecture',
          diagramKey: 'bi-diagram'
        },
        {
          id: 'bi-ev-2',
          title: 'ETL Data Pipeline Flow',
          caption: 'Raw transactional data extraction -> Staging cleansing -> Star schema ingestion -> Power BI.',
          altText: 'SQL ETL pipeline dataflow schematic',
          type: 'pipeline',
          diagramKey: 'bi-etl'
        },
        {
          id: 'bi-ev-3',
          title: 'Executive Sales Dashboard Wireframe',
          caption: 'Visual mockup showing revenue KPIs, YoY variance gauges, product margin breakdown, and regional map filters.',
          altText: 'Executive sales dashboard wireframe',
          type: 'interface',
          diagramKey: 'bi-interface'
        }
      ]
    },
    architectureHighlights: [
      'Dimensional star schema modeling with optimized foreign key indexes',
      'Advanced DAX measures for Year-over-Year (YoY) variance and retention cohorts',
      'Automated ETL data refresh and validation checks via SQL scripts',
      'Executive dashboard reporting with interactive slice-and-dice capabilities'
    ],
    metrics: [
      { label: 'Transactions Analyzed', value: '$6M+' },
      { label: 'ETL Frequency', value: 'Daily Automated' },
      { label: 'DAX Measures', value: '45+ Metrics' }
    ],
    technologies: [
      'Power BI',
      'SQL',
      'Data Modeling',
      'DAX',
      'ETL Pipelines'
    ],
    coverPlaceholderColor: 'from-yellow-950/30 via-slate-900 to-slate-900',
    githubUrl: 'https://github.com/ismailrhouzali/End-to-End-Sales-Customer-Analytics-Dashboard'
  }
];

export const projects: Project[] = baseProjects.map(p => {
  const hub = projectHubRegistry[p.slug];
  return {
    ...p,
    caseStudy: hub?.caseStudy || p.caseStudy,
    interviewPrep: hub?.interviewPrep || p.interviewPrep
  };
});

export const skillGroups: SkillGroup[] = [
  {
    id: 'multi-agents-llm',
    title: 'Systèmes Multi-Agents & LLMs',
    description: 'Orchestration autonome, raisonnement agentique, RAG vérifié et modèles locaux.',
    skills: [
      { name: 'LangGraph', level: 'Advanced', category: 'Orchestration', featured: true },
      { name: 'LangChain', level: 'Advanced', category: 'Framework', featured: true },
      { name: 'RAG & Retrieval', level: 'Advanced', category: 'Information Retrieval', featured: true },
      { name: 'NLI (Fact Verification)', level: 'Advanced', category: 'NLP', featured: true },
      { name: 'Ollama (LLM Locaux)', level: 'Advanced', category: 'Local Runtimes', featured: true },
      { name: 'ChromaDB', level: 'Proficient', category: 'Vector Database', featured: true },
      { name: 'SearXNG', level: 'Proficient', category: 'Local Metasearch', featured: true },
    ],
  },
  {
    id: 'data-science-ia',
    title: 'Data Science & IA',
    description: 'Modélisation statistique, apprentissage supervisé/non-supervisé et Deep Learning.',
    skills: [
      { name: 'Python', level: 'Expert', category: 'Langage', featured: true },
      { name: 'PyTorch', level: 'Proficient', category: 'Deep Learning', featured: true },
      { name: 'Scikit-Learn', level: 'Expert', category: 'Machine Learning', featured: true },
      { name: 'Pandas', level: 'Expert', category: 'Data Analysis', featured: true },
      { name: 'Transformers', level: 'Proficient', category: 'NLP', featured: true },
      { name: 'XGBoost', level: 'Advanced', category: 'Tabular ML', featured: true },
    ],
  },
  {
    id: 'big-data-bdd',
    title: 'Big Data & Bases de Données',
    description: 'Traitement distribué, streaming temps réel, modélisation relationnelle et graphes.',
    skills: [
      { name: 'Apache Spark', level: 'Proficient', category: 'Distributed Processing', featured: true },
      { name: 'Apache Kafka', level: 'Proficient', category: 'Streaming', featured: true },
      { name: 'SQL', level: 'Advanced', category: 'Relationnel', featured: true },
      { name: 'Neo4j', level: 'Proficient', category: 'Graph Database', featured: true },
      { name: 'Hadoop', level: 'Intermediate', category: 'Distributed Storage', featured: true },
    ],
  },
  {
    id: 'dev-web-apis',
    title: 'Développement Web & APIs',
    description: 'Architectures microservices, interfaces réactives et applications interactives.',
    skills: [
      { name: 'FastAPI', level: 'Expert', category: 'Backend', featured: true },
      { name: 'React', level: 'Proficient', category: 'Frontend', featured: true },
      { name: 'TailwindCSS', level: 'Advanced', category: 'Styling', featured: true },
      { name: 'Streamlit', level: 'Advanced', category: 'Data Apps', featured: true },
      { name: 'Node.js', level: 'Intermediate', category: 'Full-Stack', featured: false },
    ],
  },
  {
    id: 'devops-outils',
    title: 'DevOps & Environnements',
    description: 'Pipelines CI/CD, conteneurisation, orchestration et environnements de recherche.',
    skills: [
      { name: 'Git', level: 'Advanced', category: 'Version Control', featured: true },
      { name: 'Docker', level: 'Advanced', category: 'Containers', featured: true },
      { name: 'GitLab CI', level: 'Advanced', category: 'Automation', featured: true },
      { name: 'Kubernetes', level: 'Intermediate', category: 'Orchestration', featured: false },
      { name: 'Jupyter', level: 'Expert', category: 'Workspaces', featured: true },
    ],
  },
  {
    id: 'visualisation-bi',
    title: 'Visualisation & Business Intelligence',
    description: 'Tableaux de bord analytiques, modélisation dimensionnelle et reporting décisionnel.',
    skills: [
      { name: 'Power BI', level: 'Proficient', category: 'BI & DAX', featured: true },
      { name: 'Matplotlib', level: 'Expert', category: 'Data Viz', featured: true },
      { name: 'Seaborn', level: 'Advanced', category: 'Statistical Viz', featured: true },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'snrt-disi-pfe',
    role: 'Projet de Fin d’Études (PFE) — Ingénieur Data / IA stagiaire',
    company: 'Société Nationale de Radiodiffusion et de Télévision (SNRT) — DISI',
    organizationType: 'Direction des Systèmes d’Information (DISI) — Pôle Télévision & Médias',
    location: 'Rabat, Maroc',
    period: 'Avril 2026 – Octobre 2026',
    isCurrent: false,
    summary:
      'Conception et développement du système SMAGCJM (Système Multi-Agent de Génération Automatique de Contenus Journalistiques Multimodaux) : plateforme 100% locale générant des articles vérifiés en 4 langues (FR/AR/EN/ES) avec audio et image.',
    keyContributions: [
      'SMAGCJM : système multi-agent 100% local pour générer des articles journalistiques vérifiés en FR/AR/EN/ES avec synthèse audio et illustration contextuelle.',
      'Architecture 4 couches : interface React (HITL), backend FastAPI + LangGraph, 9 agents spécialisés et cluster containerisé ChromaDB / SearXNG / Ollama / Docker.',
      'Boucle NLI anti-hallucination (max 3 itérations), collecte multi-sources, reranking BM25, rédaction Fact-First, traduction multilingue et génération multimodale.',
      'Résultats vérifiés : 9/9 agents opérationnels, pipeline end-to-end 100%, TSR 100%, F1 Vérificateur 0,93, latence moyenne 18,47 min/article.'
    ],
    technologies: [
      'Python',
      'LangGraph',
      'FastAPI',
      'React/TypeScript',
      'ChromaDB',
      'Ollama',
      'Docker',
      'RAG',
      'NLI',
      'LLM locaux'
    ],
  },
];

export const educations: EducationItem[] = [
  {
    id: 'master-sid',
    degree: 'Master Science et Ingénierie des Données (Data Science & Engineering)',
    institution: 'Faculté des Sciences de Rabat (FSR) — Université Mohammed V',
    location: 'Rabat, Morocco',
    period: '2024 – 2026',
    honors: 'Mention Très Bien (Highest Honors)',
    description:
      'Advanced graduate curriculum focusing on Distributed Systems, Deep Learning, Big Data Processing, Advanced Natural Language Processing, and Cloud Architecture.',
    coursework: [
      'Multi-Agent Systems & LLMs',
      'Distributed Big Data (Kafka, Spark, Hadoop)',
      'Advanced Machine Learning & Deep Learning',
      'Graph Data Science & NoSQL',
      'Cloud Computing & DevOps CI/CD',
    ],
  },
  {
    id: 'licence-smi',
    degree: 'Licence Sciences Mathématiques et Informatique (Mathematics & Computer Science)',
    institution: 'Faculté des Sciences de Rabat (FSR) — Université Mohammed V',
    location: 'Rabat, Morocco',
    period: '2021 – 2024',
    description:
      'Rigorous foundational training in discrete mathematics, algorithmic complexity, data structures, operating systems, probability, and database administration.',
    coursework: [
      'Data Structures & Algorithms',
      'Relational Databases & SQL',
      'Probability & Mathematical Statistics',
      'Object-Oriented Programming (C++, Java, Python)',
      'Operating Systems & Networking',
    ],
  },
  {
    id: 'bac-sc-physiques',
    degree: 'Baccalauréat Sciences Physiques et Chimiques',
    institution: 'Lycée Moulay Youssef',
    location: 'Rabat, Morocco',
    period: '2020 – 2021',
    description: 'Foundational scientific baccalaureate with rigorous focus on physics, chemistry, and mathematics.',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'cert-ml-process',
    title: 'The Machine Learning Process A-Z',
    issuer: '365DataScience',
    issueDate: '2025',
    skillsCovered: ['ML Lifecycle', 'Feature Engineering', 'Model Validation', 'Hyperparameter Optimization'],
  },
  {
    id: 'cert-fastapi',
    title: 'Introduction to FastAPI',
    issuer: 'DataCamp',
    issueDate: '2025',
    skillsCovered: ['Asynchronous Python', 'REST Architecture', 'Pydantic Validation', 'API Performance'],
  },
  {
    id: 'cert-pandas',
    title: 'Data Cleaning and Preprocessing with pandas',
    issuer: 'DataCamp',
    issueDate: '2024',
    skillsCovered: ['Data Wrangling', 'Missing Value Imputation', 'Vectorized Operations', 'Performance Tuning'],
  },
  {
    id: 'cert-web-scraping',
    title: 'Web Scraping and API Fundamentals in Python',
    issuer: 'DataCamp',
    issueDate: '2024',
    skillsCovered: ['HTTP Protocols', 'HTML Parsing', 'DOM Traversal', 'Rate Limiting & Ethics'],
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'enactus-multimedia-lead',
    title: 'Chef de Cellule Multimédia',
    role: 'Multimedia Team Lead',
    organization: 'ENACTUS FSR Club',
    period: '2024 – 2025',
    description:
      'Led the multimedia and digital communications branch, overseeing a team of creative students in delivering visual and technical assets for social innovation projects.',
    images: [
      {
        url: '/photos/enactus_workshop.jpg',
        title: 'Cellule Multimédia & Stratégie',
        caption: 'Session de conception des storyboards vidéo et supports de communication pour les projets d’entrepreneuriat social.'
      },
      {
        url: '/photos/enactus_competition.jpg',
        title: 'Compétition Nationale ENACTUS Maroc',
        caption: 'Présentation sur scène devant le jury national et couverture médiatique des innovations d’impact.'
      }
    ]
  },
  {
    id: 'enactus-vp-comm',
    title: 'Vice-President of Communication',
    role: 'Executive Board Member',
    organization: 'ENACTUS FSR Club',
    period: '2022 – 2023',
    description:
      'Orchestrated strategic communication campaigns, managed institutional digital presence, and drove student recruitment initiatives across multiple academic faculties.',
    images: [
      {
        url: '/photos/enactus_competition.jpg',
        title: 'Pitch & Représentation Institutionnelle',
        caption: 'Pitch des solutions d’impact de l’équipe FSR lors des compétitions régionales et nationales.'
      },
      {
        url: '/photos/team.jpg',
        title: 'Équipe Innovation & Communauté',
        caption: 'Moments d’équipe, réunions stratégiques et animation de la communauté estudiantine.'
      }
    ]
  },
  {
    id: 'enactus-active-member',
    title: 'Active Community Member',
    role: 'Project Contributor',
    organization: 'ENACTUS FSR Club',
    period: '2021 – 2022',
    description:
      'Participated in field research and execution for sustainable development projects PRO C and DIVERSITY COM, addressing community economic empowerment.',
    images: [
      {
        url: '/photos/enactus_workshop.jpg',
        title: 'Ateliers & Projets Terrain',
        caption: 'Recherche terrain et ateliers de co-création pour les projets PRO C et DIVERSITY COM.'
      }
    ]
  },
];

export const socialLinks: SocialLink[] = [
  {
    platform: 'email',
    label: 'Email',
    value: 'i.rhouzali@gmail.com',
    url: 'mailto:i.rhouzali@gmail.com',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ismail-rhouzali',
    url: 'https://linkedin.com/in/ismail-rhouzali',
  },
  {
    platform: 'github',
    label: 'GitHub',
    value: 'github.com/ismailrhouzali',
    url: 'https://github.com/ismailrhouzali',
  },
  {
    platform: 'phone',
    label: 'Phone',
    value: '(+212) 694-579386',
    url: 'tel:+212694579386',
  },
  {
    platform: 'location',
    label: 'Location',
    value: 'Rabat, Morocco',
    url: 'https://maps.google.com/?q=Rabat,Morocco',
  },
];
