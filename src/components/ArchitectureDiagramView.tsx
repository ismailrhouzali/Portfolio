import React, { useState } from 'react';
import { 
  Workflow, 
  ShieldCheck, 
  Server
} from 'lucide-react';
import type { ProjectArchitectureInfo } from '../types/portfolio';

interface ArchitectureDiagramViewProps {
  architecture: ProjectArchitectureInfo;
  projectSlug: string;
}

export const ArchitectureDiagramView: React.FC<ArchitectureDiagramViewProps> = ({
  architecture,
  projectSlug
}) => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'layers'>('diagram');

  // Render high-fidelity SVG diagrams tailored to each project's verified engineering architecture
  const renderSvgDiagram = () => {
    switch (architecture.diagramKey) {
      case 'smagcjm-diagram':
      case 'smagcjm-nli-loop':
        return (
          <svg viewBox="0 0 960 480" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#172554" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#065f46" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0.9" />
              </linearGradient>
              <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowAmber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Background Grid Pattern */}
            <rect width="960" height="480" fill="#080b12" rx="16" />
            <path d="M 0 60 L 960 60 M 0 120 L 960 120 M 0 180 L 960 180 M 0 240 L 960 240 M 0 300 L 960 300 M 0 360 L 960 360 M 0 420 L 960 420" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <path d="M 160 0 L 160 480 M 320 0 L 320 480 M 480 0 L 480 480 M 640 0 L 640 480 M 800 0 L 800 480" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

            {/* Container Boundaries */}
            <rect x="20" y="20" width="220" height="440" rx="12" fill="rgba(30, 41, 59, 0.3)" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <text x="35" y="45" fill="#94a3b8" fontSize="12" fontWeight="600" letterSpacing="0.05em">TIER 1: HITL EDITORIAL PORTAL</text>

            <rect x="260" y="20" width="420" height="440" rx="12" fill="rgba(37, 99, 235, 0.05)" stroke="rgba(59, 130, 246, 0.25)" />
            <text x="275" y="45" fill="#60a5fa" fontSize="12" fontWeight="600" letterSpacing="0.05em">TIER 2 & 3: LANGGRAPH ORCHESTRATION & NLI LOOP</text>

            <rect x="700" y="20" width="240" height="440" rx="12" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" />
            <text x="715" y="45" fill="#34d399" fontSize="12" fontWeight="600" letterSpacing="0.05em">TIER 4: LOCAL INFERENCE (100% ON-PREM)</text>

            {/* Tier 1 Nodes */}
            <g transform="translate(35, 75)">
              <rect width="190" height="65" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="15" y="26" fill="#f8fafc" fontSize="13" fontWeight="600">Journalist Dashboard</text>
              <text x="15" y="45" fill="#94a3b8" fontSize="10">React 19 / TypeScript / HITL</text>
            </g>

            <g transform="translate(35, 175)">
              <rect width="190" height="65" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <text x="15" y="26" fill="#f8fafc" fontSize="13" fontWeight="600">SSE Telemetry Stream</text>
              <text x="15" y="45" fill="#94a3b8" fontSize="10">Real-time state monitoring</text>
            </g>

            <g transform="translate(35, 275)">
              <rect width="190" height="65" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <text x="15" y="26" fill="#f8fafc" fontSize="13" fontWeight="600">Editorial Claim Inspector</text>
              <text x="15" y="45" fill="#94a3b8" fontSize="10">Sentence-by-sentence diffs</text>
            </g>

            {/* Connecting Arrows T1 -> T2 */}
            <line x1="225" y1="107" x2="280" y2="107" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="280" y1="207" x2="225" y2="207" stroke="#3b82f6" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#arrow)" />

            {/* Tier 2 & 3 Nodes (LangGraph + Agents) */}
            <g transform="translate(280, 75)">
              <rect width="170" height="55" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
              <text x="15" y="24" fill="#60a5fa" fontSize="10" fontWeight="600">AGENT 1: COLLECTOR</text>
              <text x="15" y="40" fill="#f8fafc" fontSize="12">SearXNG + RSS Ingestion</text>
            </g>

            <g transform="translate(480, 75)">
              <rect width="180" height="55" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
              <text x="15" y="24" fill="#60a5fa" fontSize="10" fontWeight="600">AGENT 2: RERANKER</text>
              <text x="15" y="40" fill="#f8fafc" fontSize="12">BM25 + Lexical Filtering</text>
            </g>

            {/* Arrow Collector -> Reranker */}
            <line x1="450" y1="102" x2="480" y2="102" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />

            <g transform="translate(380, 160)">
              <rect width="180" height="60" rx="8" fill="url(#accentGrad)" stroke="#60a5fa" strokeWidth="1.5" />
              <text x="15" y="25" fill="#ffffff" fontSize="10" fontWeight="600">AGENT 3: DRAFTER</text>
              <text x="15" y="44" fill="#ffffff" fontSize="12" fontWeight="700">Fact-First Synthesis</text>
            </g>

            {/* Arrow Reranker -> Drafter */}
            <path d="M 570 130 L 570 145 L 470 145 L 470 160" fill="none" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* NLI Loop Box */}
            <g transform="translate(320, 250)">
              <rect width="300" height="100" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="15" y="24" fill="#fbbf24" fontSize="11" fontWeight="700">AGENT 4: NLI ANTI-HALLUCINATION VERIFIER</text>
              <text x="15" y="44" fill="#cbd5e1" fontSize="11">Decomposes claims into atomic premises</text>
              <text x="15" y="62" fill="#cbd5e1" fontSize="11">Premise-Hypothesis entailment scoring (F1: 0.93)</text>
              <rect x="15" y="72" width="130" height="18" rx="4" fill="rgba(245, 158, 11, 0.2)" />
              <text x="22" y="85" fill="#fef08a" fontSize="9" fontWeight="600">Loop: Max 3 cycles</text>
            </g>

            {/* Arrow Drafter -> NLI */}
            <line x1="470" y1="220" x2="470" y2="250" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* Cyclic Arrow NLI -> Drafter (Redraft on rejection) */}
            <path d="M 320 290 L 290 290 L 290 190 L 380 190" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#arrowAmber)" />
            <text x="260" y="245" fill="#f59e0b" fontSize="9" fontWeight="600" transform="rotate(-90 260 245)">REJECT: RE-DRAFT</text>

            {/* Translation & Multimodal Agents */}
            <g transform="translate(300, 375)">
              <rect width="160" height="60" rx="8" fill="#1e293b" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <text x="12" y="22" fill="#93c5fd" fontSize="9" fontWeight="600">AGENTS 5-8: TRANSLATORS</text>
              <text x="12" y="42" fill="#f8fafc" fontSize="11">AR / FR / EN / ES Synthesis</text>
            </g>

            <g transform="translate(480, 375)">
              <rect width="180" height="60" rx="8" fill="#1e293b" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <text x="12" y="22" fill="#34d399" fontSize="9" fontWeight="600">AGENT 9: MULTIMODAL</text>
              <text x="12" y="42" fill="#f8fafc" fontSize="11">Bark TTS Audio + Image Gen</text>
            </g>

            {/* Connecting Arrow NLI -> Translators & Multimodal */}
            <path d="M 470 350 L 470 365 L 380 365 L 380 375" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M 470 350 L 470 365 L 570 365 L 570 375" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* Tier 4 Nodes (Local Inference) */}
            <g transform="translate(720, 75)">
              <rect width="200" height="75" rx="8" fill="url(#emeraldGrad)" stroke="#10b981" strokeWidth="1" />
              <text x="15" y="26" fill="#ffffff" fontSize="13" fontWeight="600">Ollama Runtime</text>
              <text x="15" y="46" fill="#d1fae5" fontSize="11">Llama-3 & Mistral 4-bit GGUF</text>
              <text x="15" y="62" fill="#a7f3d0" fontSize="9">Local GPU VRAM: 14.2 GB</text>
            </g>

            <g transform="translate(720, 185)">
              <rect width="200" height="70" rx="8" fill="#0f172a" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
              <text x="15" y="26" fill="#f8fafc" fontSize="13" fontWeight="600">ChromaDB Vector Store</text>
              <text x="15" y="46" fill="#94a3b8" fontSize="11">Dense embeddings on premises</text>
            </g>

            <g transform="translate(720, 285)">
              <rect width="200" height="70" rx="8" fill="#0f172a" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
              <text x="15" y="26" fill="#f8fafc" fontSize="13" fontWeight="600">Bark TTS Audio Engine</text>
              <text x="15" y="46" fill="#94a3b8" fontSize="11">Zero external voice API calls</text>
            </g>

            <g transform="translate(720, 385)">
              <rect width="200" height="55" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <text x="15" y="24" fill="#f8fafc" fontSize="12" fontWeight="600">Docker Container Stack</text>
              <text x="15" y="42" fill="#94a3b8" fontSize="10">Isolated microservice network</text>
            </g>

            {/* Connecting T3 -> T4 */}
            <line x1="660" y1="110" x2="720" y2="110" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow)" />
            <line x1="620" y1="220" x2="720" y2="220" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow)" />
            <line x1="660" y1="405" x2="720" y2="320" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow)" />
          </svg>
        );

      case 'arrhythmia-diagram':
      case 'arrhythmia-pipeline':
        return (
          <svg viewBox="0 0 960 420" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="emeraldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#047857" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#064e3b" stopOpacity="0.9" />
              </linearGradient>
              <marker id="arrowGreen" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
            <rect width="960" height="420" fill="#080b12" rx="16" />
            <path d="M 0 70 L 960 70 M 0 140 L 960 140 M 0 210 L 960 210 M 0 280 L 960 280 M 0 350 L 960 350" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

            {/* Stage 1: Continuous ECG Ingestion */}
            <g transform="translate(40, 90)">
              <rect width="180" height="150" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <text x="18" y="32" fill="#38bdf8" fontSize="11" fontWeight="700">STAGE 1: PATIENT TELEMETRY</text>
              <text x="18" y="58" fill="#f8fafc" fontSize="13" fontWeight="600">ICENTIA11K Lead Feeds</text>
              <text x="18" y="80" fill="#94a3b8" fontSize="11">250 Hz Continuous Signal</text>
              <path d="M 18 115 L 40 115 L 48 95 L 56 135 L 64 105 L 72 118 L 80 115 L 140 115" fill="none" stroke="#10b981" strokeWidth="2" />
              <text x="18" y="138" fill="#64748b" fontSize="9">Volume: 1.0 TB Streaming</text>
            </g>

            {/* Stage 2: Apache Kafka Broker */}
            <g transform="translate(260, 90)">
              <rect width="190" height="150" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
              <text x="18" y="32" fill="#34d399" fontSize="11" fontWeight="700">STAGE 2: DISTRIBUTED BROKER</text>
              <text x="18" y="58" fill="#f8fafc" fontSize="13" fontWeight="600">Apache Kafka Cluster</text>
              <text x="18" y="80" fill="#94a3b8" fontSize="11">Multi-partitioned topics</text>
              <text x="18" y="100" fill="#cbd5e1" fontSize="10">• Ingestion rate: 12.5k s/s</text>
              <text x="18" y="118" fill="#cbd5e1" fontSize="10">• Zero-loss fault tolerance</text>
              <text x="18" y="136" fill="#10b981" fontSize="10" fontWeight="600">Queue Latency: &lt; 25 ms</text>
            </g>

            <line x1="220" y1="165" x2="260" y2="165" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />

            {/* Stage 3: Apache Spark Structured Streaming */}
            <g transform="translate(490, 90)">
              <rect width="200" height="150" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
              <text x="18" y="32" fill="#34d399" fontSize="11" fontWeight="700">STAGE 3: STREAM PROCESSING</text>
              <text x="18" y="58" fill="#f8fafc" fontSize="13" fontWeight="600">Apache Spark Streaming</text>
              <text x="18" y="80" fill="#94a3b8" fontSize="11">Micro-batch windowing</text>
              <text x="18" y="100" fill="#cbd5e1" fontSize="10">• Bandpass filtering (0.5-45Hz)</text>
              <text x="18" y="118" fill="#cbd5e1" fontSize="10">• Sliding 2-sec tensor slicing</text>
              <text x="18" y="136" fill="#38bdf8" fontSize="10" fontWeight="600">Parallelized worker tasks</text>
            </g>

            <line x1="450" y1="165" x2="490" y2="165" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />

            {/* Stage 4: ResNet1D PyTorch Engine */}
            <g transform="translate(730, 90)">
              <rect width="190" height="150" rx="10" fill="url(#emeraldGrad2)" stroke="#34d399" strokeWidth="1.5" />
              <text x="18" y="32" fill="#a7f3d0" fontSize="11" fontWeight="700">STAGE 4: DEEP INFERENCE</text>
              <text x="18" y="58" fill="#ffffff" fontSize="13" fontWeight="700">ResNet1D Classifier</text>
              <text x="18" y="80" fill="#d1fae5" fontSize="11">PyTorch / TorchScript</text>
              <text x="18" y="104" fill="#ffffff" fontSize="14" fontWeight="800">98.5% Accuracy</text>
              <text x="18" y="124" fill="#d1fae5" fontSize="10">Atrial Fib / Ectopic Beat</text>
              <text x="18" y="138" fill="#ffffff" fontSize="9" fontWeight="600">Inference Lag: &lt; 120 ms</text>
            </g>

            <line x1="690" y1="165" x2="730" y2="165" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />

            {/* Stage 5: Alerting & WebSockets */}
            <g transform="translate(260, 280)">
              <rect width="430" height="90" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <text x="20" y="28" fill="#38bdf8" fontSize="11" fontWeight="700">STAGE 5: SUB-SECOND CLINICAL ALERTING LAYER</text>
              <text x="20" y="52" fill="#f8fafc" fontSize="12">FastAPI WebSocket Broadcasts &bull; Streamlit Clinician Dashboard</text>
              <text x="20" y="74" fill="#10b981" fontSize="13" fontWeight="700">Total Pipeline Latency: &lt; 500 ms (Signal Ingestion to Screen)</text>
            </g>

            {/* Downward connecting line from ResNet1D to Stage 5 */}
            <path d="M 825 240 L 825 325 L 690 325" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />
          </svg>
        );

      case 'arabert-diagram':
      case 'arabert-pipeline':
        return (
          <svg viewBox="0 0 960 400" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="400" fill="#080b12" rx="16" />
            <path d="M 0 80 L 960 80 M 0 160 L 960 160 M 0 240 L 960 240 M 0 320 L 960 320" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <marker id="arrowPurple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7" />
            </marker>

            {/* Step 1 */}
            <g transform="translate(40, 100)">
              <rect width="180" height="180" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
              <text x="18" y="32" fill="#c084fc" fontSize="11" fontWeight="700">STEP 1: WEB HARVESTING</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="600">Scrapy & BeautifulSoup</text>
              <text x="18" y="85" fill="#94a3b8" fontSize="11">500,000+ Arabic Articles</text>
              <text x="18" y="110" fill="#cbd5e1" fontSize="10">• Distributed proxy pool</text>
              <text x="18" y="130" fill="#cbd5e1" fontSize="10">• MD5 hash deduplication</text>
              <text x="18" y="150" fill="#a855f7" fontSize="10" fontWeight="600">Corpus Integrity Check</text>
            </g>

            {/* Step 2 */}
            <g transform="translate(260, 100)">
              <rect width="200" height="180" rx="10" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
              <text x="18" y="32" fill="#c084fc" fontSize="11" fontWeight="700">STEP 2: ARABIC LINGUISTICS</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="600">Morphological Cleansing</text>
              <text x="18" y="85" fill="#94a3b8" fontSize="11">Custom Regex & PyArabic</text>
              <text x="18" y="110" fill="#cbd5e1" fontSize="10">• Tashkeel (diacritics) stripping</text>
              <text x="18" y="130" fill="#cbd5e1" fontSize="10">• Alef / Hamza normalization</text>
              <text x="18" y="150" fill="#cbd5e1" fontSize="10">• Tatweel elongation removal</text>
            </g>

            <line x1="220" y1="190" x2="260" y2="190" stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrowPurple)" />

            {/* Step 3 */}
            <g transform="translate(500, 100)">
              <rect width="200" height="180" rx="10" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="1.5" />
              <text x="18" y="32" fill="#a78bfa" fontSize="11" fontWeight="700">STEP 3: TRANSFORMER</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="700">AraBERT v0.2 Engine</text>
              <text x="18" y="85" fill="#c4b5fd" fontSize="11">Hugging Face PyTorch</text>
              <text x="18" y="110" fill="#ffffff" fontSize="10">• 768-dim contextual embeddings</text>
              <text x="18" y="130" fill="#ffffff" fontSize="10">• Specialized Arabic tokenizer</text>
              <text x="18" y="150" fill="#c4b5fd" fontSize="10" fontWeight="600">Mean-pooled vector states</text>
            </g>

            <line x1="460" y1="190" x2="500" y2="190" stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrowPurple)" />

            {/* Step 4 */}
            <g transform="translate(740, 100)">
              <rect width="180" height="180" rx="10" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
              <text x="18" y="32" fill="#c084fc" fontSize="11" fontWeight="700">STEP 4: CLASSIFICATION</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="700">XGBoost Regressor/Head</text>
              <text x="18" y="85" fill="#94a3b8" fontSize="11">12 Journalistic Categories</text>
              <text x="18" y="115" fill="#34d399" fontSize="14" fontWeight="800">F1: 94.0%</text>
              <text x="18" y="140" fill="#cbd5e1" fontSize="10">Sub-20ms CPU Inference</text>
              <text x="18" y="158" fill="#a855f7" fontSize="9" fontWeight="600">FastAPI REST Serving</text>
            </g>

            <line x1="700" y1="190" x2="740" y2="190" stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrowPurple)" />
          </svg>
        );

      case 'smartcity-diagram':
      case 'smartcity-stgcn':
        return (
          <svg viewBox="0 0 960 400" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="400" fill="#080b12" rx="16" />
            <marker id="arrowCyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4" />
            </marker>

            {/* Neo4j Node */}
            <g transform="translate(40, 90)">
              <rect width="250" height="200" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
              <text x="20" y="35" fill="#22d3ee" fontSize="11" fontWeight="700">SPATIAL GRAPH DATABASE</text>
              <text x="20" y="65" fill="#f8fafc" fontSize="14" fontWeight="700">Neo4j Property Graph</text>
              <text x="20" y="90" fill="#94a3b8" fontSize="11">200,000+ Vertices & Edges</text>
              <text x="20" y="118" fill="#cbd5e1" fontSize="10">• Road segments & intersections</text>
              <text x="20" y="138" fill="#cbd5e1" fontSize="10">• Speed limit & lane attributes</text>
              <text x="20" y="158" fill="#cbd5e1" fontSize="10">• Spatial coordinates & length</text>
              <text x="20" y="180" fill="#06b6d4" fontSize="10" fontWeight="600">Adjacency Matrix Extraction</text>
            </g>

            {/* ST-GCN Node */}
            <g transform="translate(350, 90)">
              <rect width="280" height="200" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="20" y="35" fill="#7dd3fc" fontSize="11" fontWeight="700">DEEP LEARNING FORECASTING</text>
              <text x="20" y="65" fill="#ffffff" fontSize="14" fontWeight="800">ST-GCN (GCN + GRU)</text>
              <text x="20" y="90" fill="#bae6fd" fontSize="11">PyTorch Geometric Architecture</text>
              <text x="20" y="118" fill="#f0f9ff" fontSize="10">• Spatial: Chebyshev Graph Convolutions</text>
              <text x="20" y="138" fill="#f0f9ff" fontSize="10">• Temporal: Gated Recurrent Units (GRU)</text>
              <text x="20" y="158" fill="#34d399" fontSize="11" fontWeight="700">MAE: 2.1 km/h (15-60 min horizon)</text>
              <text x="20" y="180" fill="#bae6fd" fontSize="10">Congestion decay propagation</text>
            </g>

            <line x1="290" y1="190" x2="350" y2="190" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowCyan)" />

            {/* Dynamic Routing Node */}
            <g transform="translate(690, 90)">
              <rect width="230" height="200" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <text x="20" y="35" fill="#22d3ee" fontSize="11" fontWeight="700">DYNAMIC MOBILITY ENGINE</text>
              <text x="20" y="65" fill="#f8fafc" fontSize="14" fontWeight="700">Predictive Routing</text>
              <text x="20" y="90" fill="#94a3b8" fontSize="11">Dijkstra / A* on Forecasts</text>
              <text x="20" y="118" fill="#cbd5e1" fontSize="10">• Real-time impedance weights</text>
              <text x="20" y="138" fill="#34d399" fontSize="11" fontWeight="700">-14.8% Travel Time</text>
              <text x="20" y="158" fill="#cbd5e1" fontSize="10">• Emergency vehicle priority</text>
              <text x="20" y="180" fill="#22d3ee" fontSize="10">Streamlit telemetry UI</text>
            </g>

            <line x1="630" y1="190" x2="690" y2="190" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowCyan)" />
          </svg>
        );

      case 'mern-diagram':
      case 'mern-docker':
      case 'mern-k8s':
        return (
          <svg viewBox="0 0 960 380" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="380" fill="#080b12" rx="16" />
            <marker id="arrowSky" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
            </marker>

            {/* Step 1 */}
            <g transform="translate(40, 90)">
              <rect width="190" height="180" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
              <text x="18" y="32" fill="#38bdf8" fontSize="11" fontWeight="700">STAGE 1: SOURCE & CODE</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="600">GitLab Repository</text>
              <text x="18" y="85" fill="#94a3b8" fontSize="11">Feature & Main Branches</text>
              <text x="18" y="115" fill="#cbd5e1" fontSize="10">• React 19 Frontend</text>
              <text x="18" y="135" fill="#cbd5e1" fontSize="10">• Express / Node.js Backend</text>
              <text x="18" y="155" fill="#38bdf8" fontSize="10">Automated Webhooks</text>
            </g>

            {/* Step 2 */}
            <g transform="translate(270, 90)">
              <rect width="200" height="180" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="18" y="32" fill="#38bdf8" fontSize="11" fontWeight="700">STAGE 2: AUTOMATED GATES</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="600">GitLab CI Runner</text>
              <text x="18" y="85" fill="#94a3b8" fontSize="11">Jest & SAST Testing</text>
              <text x="18" y="115" fill="#34d399" fontSize="12" fontWeight="700">93% Test Coverage</text>
              <text x="18" y="135" fill="#cbd5e1" fontSize="10">• Security vulnerability scan</text>
              <text x="18" y="155" fill="#38bdf8" fontSize="10">&lt; 2.5 min build execution</text>
            </g>

            <line x1="230" y1="180" x2="270" y2="180" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrowSky)" />

            {/* Step 3 */}
            <g transform="translate(510, 90)">
              <rect width="190" height="180" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="18" y="32" fill="#38bdf8" fontSize="11" fontWeight="700">STAGE 3: MULTI-STAGE</text>
              <text x="18" y="60" fill="#f8fafc" fontSize="13" fontWeight="600">Docker Image Build</text>
              <text x="18" y="85" fill="#94a3b8" fontSize="11">Alpine Linux Base</text>
              <text x="18" y="115" fill="#34d399" fontSize="12" fontWeight="700">62 MB Compressed</text>
              <text x="18" y="135" fill="#cbd5e1" fontSize="10">• Zero devDependencies</text>
              <text x="18" y="155" fill="#38bdf8" fontSize="10">OCI Container Registry</text>
            </g>

            <line x1="470" y1="180" x2="510" y2="180" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrowSky)" />

            {/* Step 4 */}
            <g transform="translate(740, 90)">
              <rect width="180" height="180" rx="10" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="18" y="32" fill="#bae6fd" fontSize="11" fontWeight="700">STAGE 4: KUBERNETES</text>
              <text x="18" y="60" fill="#ffffff" fontSize="13" fontWeight="800">Deployment & Pods</text>
              <text x="18" y="85" fill="#e0f2fe" fontSize="11">Helm & Ingress</text>
              <text x="18" y="115" fill="#ffffff" fontSize="10">• Rolling updates (0 downtime)</text>
              <text x="18" y="135" fill="#ffffff" fontSize="10">• HPA auto-scaling</text>
              <text x="18" y="155" fill="#bae6fd" fontSize="10" fontWeight="600">Liveness / readiness probes</text>
            </g>

            <line x1="700" y1="180" x2="740" y2="180" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrowSky)" />
          </svg>
        );

      case 'bi-diagram':
      case 'bi-etl':
      default:
        return (
          <svg viewBox="0 0 960 380" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="380" fill="#080b12" rx="16" />
            <marker id="arrowGold" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#eab308" />
            </marker>

            {/* Dimension Customer */}
            <g transform="translate(60, 40)">
              <rect width="220" height="85" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
              <text x="15" y="26" fill="#facc15" fontSize="11" fontWeight="700">DIMENSION TABLE</text>
              <text x="15" y="48" fill="#f8fafc" fontSize="13" fontWeight="600">DimCustomer</text>
              <text x="15" y="68" fill="#94a3b8" fontSize="10">CustomerKey, Segment, Region</text>
            </g>

            {/* Dimension Date */}
            <g transform="translate(680, 40)">
              <rect width="220" height="85" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
              <text x="15" y="26" fill="#facc15" fontSize="11" fontWeight="700">DIMENSION TABLE</text>
              <text x="15" y="48" fill="#f8fafc" fontSize="13" fontWeight="600">DimDate</text>
              <text x="15" y="68" fill="#94a3b8" fontSize="10">DateKey, FiscalYear, Month, Quarter</text>
            </g>

            {/* Central FactSales */}
            <g transform="translate(340, 120)">
              <rect width="280" height="160" rx="12" fill="#713f12" stroke="#eab308" strokeWidth="2" />
              <text x="20" y="35" fill="#fef08a" fontSize="12" fontWeight="800">CENTRAL FACT TABLE (STAR SCHEMA)</text>
              <text x="20" y="65" fill="#ffffff" fontSize="16" fontWeight="800">FactSales</text>
              <text x="20" y="92" fill="#fef9c3" fontSize="12">&bull; Volume: $6M+ in Transactions</text>
              <text x="20" y="112" fill="#fef9c3" fontSize="12">&bull; Measures: Revenue, Margin, Units</text>
              <text x="20" y="132" fill="#fef9c3" fontSize="12">&bull; Foreign Keys: Customer, Date, Product</text>
              <text x="20" y="150" fill="#ffffff" fontSize="10" fontWeight="600">Optimized Columnar VertiPaq Indexing</text>
            </g>

            {/* Dimension Product */}
            <g transform="translate(60, 260)">
              <rect width="220" height="85" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
              <text x="15" y="26" fill="#facc15" fontSize="11" fontWeight="700">DIMENSION TABLE</text>
              <text x="15" y="48" fill="#f8fafc" fontSize="13" fontWeight="600">DimProduct</text>
              <text x="15" y="68" fill="#94a3b8" fontSize="10">ProductKey, Category, Cost</text>
            </g>

            {/* Dimension Region */}
            <g transform="translate(680, 260)">
              <rect width="220" height="85" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
              <text x="15" y="26" fill="#facc15" fontSize="11" fontWeight="700">DIMENSION TABLE</text>
              <text x="15" y="48" fill="#f8fafc" fontSize="13" fontWeight="600">DimTerritory</text>
              <text x="15" y="68" fill="#94a3b8" fontSize="10">TerritoryKey, Country, ExchangeRate</text>
            </g>

            {/* Connecting Star Lines to Fact */}
            <line x1="280" y1="82" x2="340" y2="150" stroke="#eab308" strokeWidth="2" markerEnd="url(#arrowGold)" />
            <line x1="680" y1="82" x2="620" y2="150" stroke="#eab308" strokeWidth="2" markerEnd="url(#arrowGold)" />
            <line x1="280" y1="302" x2="340" y2="240" stroke="#eab308" strokeWidth="2" markerEnd="url(#arrowGold)" />
            <line x1="680" y1="302" x2="620" y2="240" stroke="#eab308" strokeWidth="2" markerEnd="url(#arrowGold)" />
          </svg>
        );
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl overflow-hidden shadow-2xl">
      {/* Top Header & View Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-white/10 bg-slate-950/40">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Workflow className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">{architecture.title}</h3>
          </div>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">{architecture.description}</p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-white/10 self-stretch sm:self-auto">
          <button
            onClick={() => setActiveTab('diagram')}
            className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'diagram'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            System Topology
          </button>
          <button
            onClick={() => setActiveTab('layers')}
            className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'layers'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Tier Breakdown ({architecture.layers.length})
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-4 sm:p-6">
        {activeTab === 'diagram' ? (
          <div>
            <div className="relative rounded-xl border border-white/10 bg-slate-950/80 p-2 sm:p-4 overflow-x-auto">
              {renderSvgDiagram()}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-slate-400 px-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified technical architecture according to CV documentation</span>
              </div>
              <span className="font-mono text-slate-500">ID: {projectSlug}-arch</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {architecture.layers.map((layer, index) => (
              <div
                key={layer.layerName}
                className="p-5 rounded-xl border border-white/10 bg-slate-950/40 hover:border-blue-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-semibold text-blue-400 uppercase tracking-wider">
                      Layer 0{index + 1}
                    </span>
                    <Server className="w-4 h-4 text-slate-500" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{layer.layerName}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{layer.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
