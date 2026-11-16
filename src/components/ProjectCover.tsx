import React, { useState } from 'react';
import { 
  Bot, 
  Activity, 
  Languages, 
  GitFork, 
  TrendingUp, 
  Workflow, 
  BarChart3, 
  Terminal,
  Cpu
} from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectCoverProps {
  project: Project;
  className?: string;
  variant?: 'card' | 'hero';
}

export const ProjectCover: React.FC<ProjectCoverProps> = ({ 
  project, 
  className = "w-full h-48 sm:h-52",
  variant = 'card'
}) => {
  const [imageError, setImageError] = useState(false);

  const rawCover = project.coverImage?.trim();
  const coverSrc = rawCover && rawCover.startsWith('/api/')
    ? `http://127.0.0.1:8000${rawCover}`
    : rawCover;

  const hasValidImage = Boolean(coverSrc) && !imageError;

  // Determine blueprint theme based on category or slug
  const getCategoryIllustration = () => {
    const slug = project.slug.toLowerCase();
    const cat = project.category.toLowerCase();

    if (slug.includes('agent') || cat.includes('agent')) {
      return (
        <svg className="w-full h-full opacity-60 dark:opacity-40" viewBox="0 0 360 180" fill="none">
          {/* Agent Network Nodes and Connections */}
          <circle cx="60" cy="90" r="14" className="stroke-blue-500/60 dark:stroke-blue-400/80 fill-blue-500/10" strokeWidth="2" />
          <circle cx="180" cy="50" r="18" className="stroke-indigo-500/80 dark:stroke-indigo-400 fill-indigo-500/20" strokeWidth="2.5" />
          <circle cx="180" cy="130" r="14" className="stroke-cyan-500/60 dark:stroke-cyan-400 fill-cyan-500/10" strokeWidth="2" />
          <circle cx="300" cy="90" r="16" className="stroke-purple-500/70 dark:stroke-purple-400 fill-purple-500/15" strokeWidth="2" />
          
          {/* Directed Links */}
          <line x1="74" y1="85" x2="162" y2="55" className="stroke-blue-500/40 dark:stroke-blue-400/50" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="74" y1="95" x2="166" y2="125" className="stroke-blue-500/40 dark:stroke-blue-400/50" strokeWidth="1.5" />
          <line x1="198" y1="55" x2="284" y2="85" className="stroke-indigo-500/50 dark:stroke-indigo-400/60" strokeWidth="1.5" />
          <line x1="194" y1="125" x2="286" y2="95" className="stroke-cyan-500/50 dark:stroke-cyan-400/60" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="180" y1="68" x2="180" y2="116" className="stroke-slate-400/40 dark:stroke-white/20" strokeWidth="1" strokeDasharray="2 2" />

          {/* Central Orchestrator Icon Glyph */}
          <text x="180" y="55" textAnchor="middle" dominantBaseline="middle" className="fill-indigo-600 dark:fill-indigo-300 font-mono text-[10px] font-bold">ORCH</text>
          <text x="60" y="94" textAnchor="middle" dominantBaseline="middle" className="fill-blue-600 dark:fill-blue-300 font-mono text-[9px]">PLAN</text>
          <text x="180" y="134" textAnchor="middle" dominantBaseline="middle" className="fill-cyan-600 dark:fill-cyan-300 font-mono text-[9px]">DEV</text>
          <text x="300" y="94" textAnchor="middle" dominantBaseline="middle" className="fill-purple-600 dark:fill-purple-300 font-mono text-[9px]">AUDIT</text>
        </svg>
      );
    }

    if (slug.includes('arrhythmia') || slug.includes('streaming') || cat.includes('data')) {
      return (
        <svg className="w-full h-full opacity-60 dark:opacity-40" viewBox="0 0 360 180" fill="none">
          {/* Streaming Kafka Bus Pipeline */}
          <line x1="20" y1="90" x2="340" y2="90" className="stroke-slate-300 dark:stroke-white/10" strokeWidth="1" strokeDasharray="4 4" />
          {/* Real-time ECG Pulse Waveform */}
          <path 
            d="M 30 90 L 90 90 L 105 75 L 115 105 L 125 40 L 140 140 L 150 90 L 170 90 L 195 90 L 210 75 L 220 105 L 230 35 L 245 145 L 255 90 L 330 90" 
            className="stroke-emerald-600 dark:stroke-emerald-400" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          {/* Metric Telemetry Nodes */}
          <circle cx="132" cy="90" r="5" className="fill-emerald-500 animate-pulse" />
          <circle cx="237" cy="90" r="5" className="fill-emerald-500 animate-pulse" />
          <text x="30" y="45" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[10px] font-semibold">KAFKA INGESTION &bull; SPARK ML ENGINE</text>
        </svg>
      );
    }

    if (slug.includes('arabert') || slug.includes('nlp') || cat.includes('nlp')) {
      return (
        <svg className="w-full h-full opacity-60 dark:opacity-40" viewBox="0 0 360 180" fill="none">
          {/* Transformer Multi-Head Self-Attention Matrix */}
          <rect x="50" y="40" width="60" height="28" rx="6" className="stroke-violet-500/70 fill-violet-500/10" strokeWidth="1.5" />
          <rect x="150" y="40" width="60" height="28" rx="6" className="stroke-violet-500/70 fill-violet-500/10" strokeWidth="1.5" />
          <rect x="250" y="40" width="60" height="28" rx="6" className="stroke-violet-500/70 fill-violet-500/10" strokeWidth="1.5" />
          
          <rect x="100" y="115" width="160" height="32" rx="8" className="stroke-purple-600 fill-purple-500/20" strokeWidth="2" />

          {/* Attention Flow Lines */}
          <path d="M 80 68 L 140 115" className="stroke-violet-400/50" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 180 68 L 180 115" className="stroke-violet-400/70" strokeWidth="2" />
          <path d="M 280 68 L 220 115" className="stroke-violet-400/50" strokeWidth="1.5" strokeDasharray="3 3" />

          <text x="80" y="58" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 font-mono text-[9px] font-bold">TOKEN [W1]</text>
          <text x="180" y="58" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 font-mono text-[9px] font-bold">TRANSFORM</text>
          <text x="280" y="58" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 font-mono text-[9px] font-bold">EMBED [Wn]</text>
          <text x="180" y="135" textAnchor="middle" className="fill-purple-700 dark:fill-purple-200 font-mono text-[10px] font-bold">ARABERT EMBEDDINGS (F1: 96.8%)</text>
        </svg>
      );
    }

    if (slug.includes('neo4j') || slug.includes('graph') || slug.includes('traffic')) {
      return (
        <svg className="w-full h-full opacity-60 dark:opacity-40" viewBox="0 0 360 180" fill="none">
          {/* Spatial Graph Network with Dijkstra Paths */}
          <circle cx="50" cy="60" r="12" className="stroke-cyan-500 fill-cyan-500/10" strokeWidth="1.5" />
          <circle cx="120" cy="130" r="14" className="stroke-blue-500 fill-blue-500/15" strokeWidth="2" />
          <circle cx="200" cy="50" r="15" className="stroke-cyan-600 fill-cyan-500/20" strokeWidth="2" />
          <circle cx="260" cy="120" r="13" className="stroke-teal-500 fill-teal-500/15" strokeWidth="1.5" />
          <circle cx="320" cy="70" r="11" className="stroke-cyan-500 fill-cyan-500/10" strokeWidth="1.5" />

          {/* Shortest Path Highlights */}
          <line x1="59" y1="67" x2="111" y2="122" className="stroke-cyan-500" strokeWidth="2.5" />
          <line x1="131" y1="120" x2="191" y2="61" className="stroke-cyan-500" strokeWidth="2.5" />
          <line x1="213" y1="59" x2="251" y2="110" className="stroke-teal-400" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="271" y1="112" x2="311" y2="76" className="stroke-cyan-500" strokeWidth="2.5" />
          
          <text x="180" y="160" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-300 font-mono text-[10px] font-bold">NEO4J SPATIAL TOPOLOGY &bull; DIJKSTRA OPTIMIZED</text>
        </svg>
      );
    }

    if (slug.includes('devops') || slug.includes('cicd') || slug.includes('mern')) {
      return (
        <svg className="w-full h-full opacity-60 dark:opacity-40" viewBox="0 0 360 180" fill="none">
          {/* CI/CD Multi-Stage Pipeline */}
          <rect x="25" y="65" width="60" height="50" rx="8" className="stroke-sky-500/80 fill-sky-500/10" strokeWidth="1.5" />
          <rect x="110" y="65" width="60" height="50" rx="8" className="stroke-blue-500/80 fill-blue-500/15" strokeWidth="1.5" />
          <rect x="195" y="65" width="60" height="50" rx="8" className="stroke-indigo-500/80 fill-indigo-500/15" strokeWidth="1.5" />
          <rect x="280" y="65" width="60" height="50" rx="8" className="stroke-emerald-500 fill-emerald-500/20" strokeWidth="2" />

          {/* Connectors */}
          <line x1="85" y1="90" x2="110" y2="90" className="stroke-sky-400" strokeWidth="2" />
          <line x1="170" y1="90" x2="195" y2="90" className="stroke-blue-400" strokeWidth="2" />
          <line x1="255" y1="90" x2="280" y2="90" className="stroke-indigo-400" strokeWidth="2" />

          <text x="55" y="87" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[9px] font-bold">GIT</text>
          <text x="55" y="100" textAnchor="middle" className="fill-slate-500 text-[8px] font-mono">PUSH</text>
          <text x="140" y="87" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 font-mono text-[9px] font-bold">TEST</text>
          <text x="140" y="100" textAnchor="middle" className="fill-slate-500 text-[8px] font-mono">PYTEST</text>
          <text x="225" y="87" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[9px] font-bold">BUILD</text>
          <text x="225" y="100" textAnchor="middle" className="fill-slate-500 text-[8px] font-mono">DOCKER</text>
          <text x="310" y="87" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[9px] font-bold">DEPLOY</text>
          <text x="310" y="100" textAnchor="middle" className="fill-emerald-600 text-[8px] font-mono">PROD</text>
        </svg>
      );
    }

    // Default Fallback: Clean Technical Architecture Grid
    return (
      <svg className="w-full h-full opacity-60 dark:opacity-40" viewBox="0 0 360 180" fill="none">
        <rect x="40" y="35" width="120" height="50" rx="8" className="stroke-blue-500/60 fill-blue-500/10" strokeWidth="1.5" />
        <rect x="200" y="35" width="120" height="50" rx="8" className="stroke-indigo-500/60 fill-indigo-500/10" strokeWidth="1.5" />
        <rect x="120" y="110" width="120" height="45" rx="8" className="stroke-emerald-500/60 fill-emerald-500/10" strokeWidth="1.5" />
        <line x1="100" y1="85" x2="150" y2="110" className="stroke-blue-400" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="260" y1="85" x2="210" y2="110" className="stroke-indigo-400" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="100" y="65" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 font-mono text-[10px] font-bold">INFERENCE API</text>
        <text x="260" y="65" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[10px] font-bold">MODEL RUNTIME</text>
        <text x="180" y="138" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px] font-bold">DATA PIPELINE</text>
      </svg>
    );
  };

  const getCategoryIcon = () => {
    const slug = project.slug.toLowerCase();
    if (slug.includes('agent')) return <Bot className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />;
    if (slug.includes('arrhythmia') || slug.includes('streaming')) return <Activity className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />;
    if (slug.includes('arabert') || slug.includes('nlp')) return <Languages className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />;
    if (slug.includes('neo4j') || slug.includes('graph')) return <GitFork className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />;
    if (slug.includes('salary')) return <TrendingUp className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />;
    if (slug.includes('devops') || slug.includes('mern')) return <Workflow className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />;
    if (slug.includes('bi')) return <BarChart3 className="w-3.5 h-3.5 text-yellow-500 dark:text-yellow-400" />;
    return <Cpu className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />;
  };

  return (
    <div className={`relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-slate-100/90 dark:bg-slate-950/70 shadow-xs group-hover:border-blue-500/40 transition-all ${className}`}>
      {hasValidImage ? (
        <div className="relative w-full h-full overflow-hidden">
          <img 
            src={coverSrc} 
            alt={project.title} 
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />
        </div>
      ) : (
        /* Minimalist Technical Blueprint Illustration */
        <div className="w-full h-full relative flex flex-col justify-between p-4 overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-900/90 dark:to-slate-950/90">
          {/* Subtle technical grid background */}
          <div className="absolute inset-0 bg-blueprint opacity-40 dark:opacity-20 pointer-events-none" />

          {/* SVG Vector Blueprint */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-2">
            {getCategoryIllustration()}
          </div>

          {/* Top Bar Badges */}
          <div className="flex items-center justify-between relative z-10">
            <span className="font-mono text-[10px] tracking-widest text-slate-600 dark:text-slate-300 uppercase bg-white/90 dark:bg-black/60 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/10 shadow-xs flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-blue-500" />
              <span>SYS_ARCH</span>
            </span>
            <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-1 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {project.status}
            </span>
          </div>

          {/* Bottom Bar Info */}
          <div className="relative z-10 pt-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-800 dark:text-white">
              {getCategoryIcon()}
              <span className="line-clamp-1">{project.category}</span>
            </div>
            {variant === 'card' && project.technologies && project.technologies.length > 0 && (
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono line-clamp-1 mt-0.5">
                {project.technologies.slice(0, 3).join(' • ')}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Status / Category badge overlay if has image */}
      {hasValidImage && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono z-10 pointer-events-none">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-white font-medium text-[11px] flex items-center gap-1.5">
            {getCategoryIcon()}
            <span>{project.category}</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-600/90 backdrop-blur-md text-white font-medium text-[11px] flex items-center gap-1 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {project.status}
          </span>
        </div>
      )}
    </div>
  );
};
