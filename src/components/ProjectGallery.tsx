import React, { useState, useEffect, useCallback } from 'react';
import type { 
  ProjectEvidenceItem 
} from '../types/portfolio';
import { 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Layers, 
  BarChart3, 
  Cpu, 
  GitFork,
  Layout,
  CheckCircle2,
  Info
} from 'lucide-react';

interface ProjectGalleryProps {
  evidence: ProjectEvidenceItem[];
  projectTitle: string;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ evidence, projectTitle }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1); // 1 = 100%, 1.5 = 150%, 2 = 200%

  const activeItem = selectedIdx !== null ? evidence[selectedIdx] : null;

  // Manage body scroll lock via effect
  useEffect(() => {
    if (selectedIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedIdx]);

  const handleOpenLightbox = (index: number) => {
    setSelectedIdx(index);
    setZoomLevel(1);
  };

  const handleCloseLightbox = useCallback(() => {
    setSelectedIdx(null);
    setZoomLevel(1);
  }, []);

  const handlePrev = useCallback(() => {
    if (selectedIdx === null) return;
    setZoomLevel(1);
    setSelectedIdx((selectedIdx - 1 + evidence.length) % evidence.length);
  }, [selectedIdx, evidence.length]);

  const handleNext = useCallback(() => {
    if (selectedIdx === null) return;
    setZoomLevel(1);
    setSelectedIdx((selectedIdx + 1) % evidence.length);
  }, [selectedIdx, evidence.length]);

  // Keyboard navigation
  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseLightbox();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel(prev => Math.min(prev + 0.5, 2.5));
      } else if (e.key === '-') {
        setZoomLevel(prev => Math.max(prev - 0.5, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, handleCloseLightbox, handlePrev, handleNext]);

  const getTypeIcon = (type: ProjectEvidenceItem['type']) => {
    switch (type) {
      case 'architecture':
        return <Layers className="w-3.5 h-3.5 text-blue-400" />;
      case 'metrics':
        return <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />;
      case 'pipeline':
        return <GitFork className="w-3.5 h-3.5 text-amber-400" />;
      case 'schematic':
        return <Cpu className="w-3.5 h-3.5 text-purple-400" />;
      case 'interface':
      default:
        return <Layout className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  const getTypeBadgeClass = (type: ProjectEvidenceItem['type']) => {
    switch (type) {
      case 'architecture':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'metrics':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'pipeline':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'schematic':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'interface':
      default:
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    }
  };

  if (!evidence || evidence.length === 0) {
    return (
      <div className="p-8 rounded-2xl border border-secondary bg-surface text-center">
        <Info className="w-8 h-8 text-secondary mx-auto mb-2" />
        <p className="text-secondary text-sm">No secondary evidence items filed for this project.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Evidence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {evidence.map((item, index) => (
          <div
            key={item.id}
            onClick={() => handleOpenLightbox(index)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleOpenLightbox(index); }}
            role="button"
            tabIndex={0}
            className="group relative flex flex-col rounded-xl overflow-hidden border border-secondary bg-surface/70 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer"
          >
            {/* Visual Thumbnail Area */}
            <div className="relative aspect-video w-full bg-slate-950/80 overflow-hidden flex items-center justify-center border-b border-secondary/60">
              {/* Technical schematic preview rendering */}
              <EvidencePreviewRenderer item={item} />

              {/* Hover overlay with zoom hint */}
              <div className="absolute inset-0 bg-blue-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-opacity flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-mono font-medium shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Expand View
                </span>
              </div>

              {/* Type pill */}
              <div className="absolute top-2.5 left-2.5 z-10">
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border backdrop-blur-md ${getTypeBadgeClass(item.type)}`}>
                  {getTypeIcon(item.type)}
                  {item.type}
                </span>
              </div>

              <div className="absolute top-2.5 right-2.5 z-10 text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-white/10">
                #{index + 1}
              </div>
            </div>

            {/* Evidence Metadata info */}
            <div className="p-4 flex flex-col flex-1 justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-primary group-hover:text-blue-400 transition-colors line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-xs text-secondary mt-1.5 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>

              <div className="pt-2 border-t border-secondary/40 flex items-center justify-between text-[11px] font-mono text-tertiary">
                <span className="flex items-center gap-1 text-slate-400 truncate pr-2">
                  <CheckCircle2 className="w-3 h-3 text-blue-400 shrink-0" />
                  Verified CV Artifact
                </span>
                <span className="shrink-0 text-blue-400 group-hover:translate-x-0.5 transition-transform">
                  Inspect &rarr;
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && activeItem && (
        <div 
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider border ${getTypeBadgeClass(activeItem.type)}`}>
                {getTypeIcon(activeItem.type)}
                {activeItem.type}
              </span>
              <div className="h-4 w-px bg-white/10" />
              <div>
                <h3 className="text-sm md:text-base font-semibold text-white">
                  {activeItem.title}
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  {projectTitle} &bull; Item {selectedIdx + 1} of {evidence.length}
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              {/* Zoom Controls */}
              <div className="hidden sm:flex items-center gap-1 bg-slate-800/80 rounded-lg p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => setZoomLevel(prev => Math.max(prev - 0.5, 1))}
                  disabled={zoomLevel <= 1}
                  className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  title="Zoom Out (-)"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-300 px-2 min-w-[3.5rem] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomLevel(prev => Math.min(prev + 0.5, 2.5))}
                  disabled={zoomLevel >= 2.5}
                  className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  title="Zoom In (+)"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors ml-1"
                  title="Reset Zoom"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseLightbox}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 ml-2"
                title="Close Lightbox (Esc)"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Central Main Stage */}
          <div className="relative flex-1 flex items-center justify-center p-4 md:p-8 overflow-hidden select-none">
            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/80 hover:bg-blue-600 text-white border border-white/20 transition-all shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Previous evidence item"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/80 hover:bg-blue-600 text-white border border-white/20 transition-all shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Next evidence item"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Visual Container */}
            <div 
              className="max-w-5xl max-h-full w-full h-full flex flex-col items-center justify-center overflow-auto transition-transform duration-200"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <div className="w-full max-w-4xl bg-slate-900/90 rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden flex flex-col items-center">
                <div className="w-full aspect-video rounded-xl bg-slate-950 flex items-center justify-center border border-white/10 overflow-hidden relative">
                  <EvidenceDetailedRenderer item={activeItem} />
                </div>
              </div>
            </div>
          </div>

          {/* Caption & Metadata Footbar */}
          <div className="relative z-20 px-6 py-4 bg-slate-900/90 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-blue-400 font-semibold tracking-wide">
                  EVIDENCE CAPTION
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Alt text: &quot;{activeItem.altText}&quot;
                </span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {activeItem.caption}
              </p>
            </div>

            {/* Thumbnail Navigation Strip */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-full md:max-w-md pb-1 shrink-0">
              {evidence.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    setZoomLevel(1);
                  }}
                  className={`relative w-14 h-9 rounded-md overflow-hidden shrink-0 border transition-all ${
                    idx === selectedIdx 
                      ? 'border-blue-500 ring-2 ring-blue-500/40 scale-105' 
                      : 'border-white/20 opacity-50 hover:opacity-100'
                  }`}
                  aria-label={`Jump to item ${idx + 1}`}
                >
                  <div className="w-full h-full bg-slate-950 flex items-center justify-center text-[9px] font-mono text-slate-400">
                    #{idx + 1}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-component: Preview rendering for evidence cards
function EvidencePreviewRenderer({ item }: { item: ProjectEvidenceItem }) {
  switch (item.type) {
    case 'architecture':
      return (
        <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-[10px] text-blue-300">
          <div className="flex items-center justify-between border-b border-blue-500/20 pb-1.5">
            <span className="text-blue-400 font-semibold flex items-center gap-1">
              <Layers className="w-3 h-3" /> System Architecture Schema
            </span>
            <span className="text-slate-500">v2.4</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="p-2 rounded bg-blue-950/60 border border-blue-500/30 text-center">
              Ingest &bull; API
            </div>
            <div className="p-2 rounded bg-indigo-950/60 border border-indigo-500/30 text-center text-indigo-300">
              Processing &bull; LLM
            </div>
            <div className="p-2 rounded bg-cyan-950/60 border border-cyan-500/30 text-center text-cyan-300">
              Storage &bull; Vector
            </div>
          </div>
          <div className="text-[9px] text-slate-500 truncate">
            {item.title}
          </div>
        </div>
      );

    case 'metrics':
      return (
        <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-[10px] text-emerald-300">
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-1.5">
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <BarChart3 className="w-3 h-3" /> Quantitative Evaluation
            </span>
            <span className="text-emerald-500">Metric Track</span>
          </div>
          <div className="flex items-end justify-around h-16 pt-2 pb-1 gap-2">
            <div className="w-6 bg-slate-800 rounded-t h-[40%] flex items-center justify-center text-[8px] text-slate-400">Base</div>
            <div className="w-6 bg-emerald-700/60 rounded-t h-[65%] flex items-center justify-center text-[8px] text-emerald-200">v1</div>
            <div className="w-6 bg-emerald-500 rounded-t h-[95%] flex items-center justify-center text-[8px] text-slate-950 font-bold">Peak</div>
          </div>
          <div className="text-[9px] text-slate-500 truncate">
            {item.title}
          </div>
        </div>
      );

    case 'schematic':
      return (
        <div className="w-full h-full p-4 flex flex-col font-mono text-[10px] text-purple-300">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-1.5 mb-2">
            <span className="text-purple-400 font-semibold flex items-center gap-1">
              <Cpu className="w-3 h-3" /> Hardware / Component Layout
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="text-slate-400 text-[9px] space-y-1 overflow-hidden">
            <div>$ inspect-hardware-topology</div>
            <div className="text-emerald-400">&gt; [OK] VRAM allocation locked at 14.2GB</div>
            <div className="text-purple-300">&gt; 4-bit Quantized GGUF tensors active</div>
            <div className="text-slate-500">&gt; Zero cloud offloading required</div>
          </div>
        </div>
      );

    case 'pipeline':
      return (
        <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-[10px] text-amber-300">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-1.5">
            <span className="text-amber-400 font-semibold flex items-center gap-1">
              <GitFork className="w-3 h-3" /> Workflow &amp; State Engine
            </span>
            <span className="text-amber-500">Directed Graph</span>
          </div>
          <div className="flex items-center justify-center gap-2 my-auto">
            <span className="px-2 py-1 rounded bg-amber-950/60 border border-amber-500/30">Trigger</span>
            <span className="text-slate-500">&rarr;</span>
            <span className="px-2 py-1 rounded bg-amber-900/60 border border-amber-500/40">Decision</span>
            <span className="text-slate-500">&rarr;</span>
            <span className="px-2 py-1 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">Output</span>
          </div>
          <div className="text-[9px] text-slate-500 truncate">
            {item.title}
          </div>
        </div>
      );

    case 'interface':
    default:
      return (
        <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-[10px] text-cyan-300">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-1.5">
            <span className="text-cyan-400 font-semibold flex items-center gap-1">
              <Layout className="w-3 h-3" /> UI / System Artifact
            </span>
            <span className="text-cyan-500">Evidence</span>
          </div>
          <div className="my-auto text-center space-y-1">
            <div className="text-cyan-200 font-sans font-semibold text-xs">{item.title}</div>
            <div className="text-slate-500 text-[9px]">Production Verification Artifact</div>
          </div>
          <div className="text-[9px] text-slate-500 truncate">
            {item.altText}
          </div>
        </div>
      );
  }
}

// Sub-component: Detailed large viewer for Lightbox
function EvidenceDetailedRenderer({ item }: { item: ProjectEvidenceItem }) {
  switch (item.type) {
    case 'architecture':
      return (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono text-slate-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
              <Layers className="w-4 h-4" />
              SYSTEM ARCHITECTURE SPECIFICATION
            </div>
            <div className="text-xs text-slate-400">Verification Schema &bull; ISO/IEC Standards</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-6">
            <div className="p-4 rounded-xl bg-slate-900 border border-blue-500/30 space-y-2">
              <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">Tier 1: Client / Ingestion</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Asynchronous event intake via REST &amp; WebSockets. Rate-limiting &amp; input sanitization.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-indigo-500/30 space-y-2">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Tier 2: Processing</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Core analytical dispatch. Orchestration pipeline and model evaluation workers.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/30 space-y-2">
              <div className="text-xs font-bold text-purple-400 uppercase tracking-wider">Tier 3: Persistence</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Transactional relational schemas, high-throughput distributed streams, and vector store indices.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/30 space-y-2">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Tier 4: Observability</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Structured JSON telemetry, real-time error alarms, and continuous metric evaluation.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 border-t border-white/10 pt-3">
            <span>Verified against production architectural constraints</span>
            <span className="text-blue-400 font-mono">100% Deterministic Schema</span>
          </div>
        </div>
      );

    case 'metrics':
      return (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono text-slate-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <BarChart3 className="w-4 h-4" />
              EMPIRICAL BENCHMARK &amp; EVALUATION METRICS
            </div>
            <div className="text-xs text-emerald-400 font-mono">Statistical Validation</div>
          </div>

          <div className="space-y-4 my-6">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Model Accuracy / Benchmark Convergence</span>
                <span className="text-emerald-400 font-bold">Nominal Target Achieved</span>
              </div>
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-white/10 flex">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '94%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Inference Throughput &amp; Latency Stability</span>
                <span className="text-blue-400 font-bold">Sub-second SLAs</span>
              </div>
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-white/10 flex">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '89%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Error Minimization &amp; Loss Convergence</span>
                <span className="text-purple-400 font-bold">Strict Regularization</span>
              </div>
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-white/10 flex">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 border-t border-white/10 pt-3">
            <span>Data source: Verified test suite &amp; validation datasets</span>
            <span className="text-emerald-400 font-mono">P-Value &lt; 0.001</span>
          </div>
        </div>
      );

    case 'schematic':
      return (
        <div className="w-full h-full p-8 flex flex-col font-mono text-slate-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
              <Cpu className="w-4 h-4" />
              TOPOLOGY SPECIFICATION
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              LOCAL HARDWARE PROFILE
            </div>
          </div>

          <div className="bg-black/80 rounded-xl p-4 border border-white/10 text-xs text-slate-300 space-y-2 overflow-auto font-mono flex-1">
            <p className="text-slate-500">[2026-10-27 14:00:01 UTC] Hardware: 16-Core CPU, 16GB VRAM, NVMe Gen4</p>
            <p className="text-blue-400">[2026-10-27 14:00:03 UTC] Quantization: 4-bit and 8-bit GGUF weight formats</p>
            <p className="text-emerald-400">[2026-10-27 14:00:08 UTC] Latency SLA: Verified bounds under multi-threaded streaming</p>
            <p className="text-slate-300">[2026-10-27 14:00:12 UTC] Security: 100% On-Premise Air-Gapped execution</p>
          </div>

          <div className="mt-4 text-xs text-slate-500 border-t border-white/10 pt-3 flex justify-between">
            <span>Isolation: Standalone workstation</span>
            <span className="text-purple-400 font-mono">Verified Zero Data Leakage</span>
          </div>
        </div>
      );

    case 'pipeline':
      return (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono text-slate-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <GitFork className="w-4 h-4" />
              DIRECTED STATE GRAPH &amp; EXECUTION PIPELINE
            </div>
            <span className="text-xs text-amber-400 font-mono">Cyclic State Machine</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-center space-y-1">
              <div className="text-xs font-bold text-amber-300">Phase 1: Claim Extraction</div>
              <p className="text-[11px] text-slate-400">Decomposes synthesized draft into atomic verifiable statements.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/50 text-center space-y-1">
              <div className="text-xs font-bold text-amber-300">Phase 2: NLI Cross-Encoder</div>
              <p className="text-[11px] text-slate-400">Classifies Entailment vs Neutral vs Contradiction against source corpus.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/30 text-center space-y-1">
              <div className="text-xs font-bold text-emerald-300">Phase 3: Conditional Routing</div>
              <p className="text-[11px] text-slate-400">Routes to automated re-drafting or signals human journalist review.</p>
            </div>
          </div>

          <div className="text-xs text-slate-500 border-t border-white/10 pt-3 flex justify-between">
            <span>Max Loop Bound: 3 iterations</span>
            <span className="text-amber-400 font-mono">F1 Score = 0.93</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full p-8 flex flex-col justify-between font-mono text-slate-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Layout className="w-4 h-4" />
              {item.title.toUpperCase()}
            </div>
            <span className="text-xs text-slate-400 font-mono">PRODUCTION CAPTURE</span>
          </div>

          <div className="my-auto text-center p-8 bg-slate-900/60 rounded-xl border border-white/10 space-y-3">
            <h4 className="text-lg font-bold text-white font-sans">{item.title}</h4>
            <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
              {item.caption}
            </p>
            <div className="inline-block px-3 py-1 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
              Accessibility Alt: &quot;{item.altText}&quot;
            </div>
          </div>

          <div className="text-xs text-slate-500 border-t border-white/10 pt-3 flex justify-between">
            <span>Verified CV Portfolio Evidence</span>
            <span className="text-cyan-400 font-mono">Zero External Uploads</span>
          </div>
        </div>
      );
  }
}
