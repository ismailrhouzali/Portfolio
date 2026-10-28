import React, { useEffect, useState } from 'react';
import type { Project } from '../types/portfolio';
import { usePortfolioData } from '../context/usePortfolioData';
import { ArchitectureDiagramView } from './ArchitectureDiagramView';
import { ProjectGallery } from './ProjectGallery';
import { GithubIcon } from './SocialIcons';
import { 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  FileText, 
  Video, 
  Calendar, 
  Building2, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  ShieldCheck, 
  Target, 
  Lightbulb, 
  Sparkles,
  GitCommit,
  Clock,
  Briefcase,
  GraduationCap,
  User,
  MonitorPlay
} from 'lucide-react';

interface ProjectDetailPageProps {
  slug: string;
  onNavigateHome: () => void;
  onNavigateProject: (slug: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  slug,
  onNavigateHome,
  onNavigateProject
}) => {
  const { projects: allProjects } = usePortfolioData();
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'evidence' | 'methodology' | 'metrics' | 'retrospective'>('overview');

  // Find project by slug
  const projectIndex = allProjects.findIndex(p => p.slug === slug);
  const project = projectIndex !== -1 ? allProjects[projectIndex] : allProjects[0];

  // Adjacent projects for smooth navigation
  const prevProject = projectIndex > 0 ? allProjects[projectIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = projectIndex < allProjects.length - 1 ? allProjects[projectIndex + 1] : allProjects[0];

  // Scroll to top on project change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const handleSelectAdjacent = (targetSlug: string) => {
    setActiveTab('overview');
    onNavigateProject(targetSlug);
  };

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'Production':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Production Deployed
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            Completed &amp; Validated
          </span>
        );
      case 'Research':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Lightbulb className="w-3.5 h-3.5 text-purple-400" />
            Research &amp; Benchmark
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            Active Development
          </span>
        );
      default:
        return null;
    }
  };

  const getKindBadge = (kind: Project['projectType']) => {
    switch (kind) {
      case 'pfe-internship':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            PFE End-of-Studies Internship (SNRT)
          </span>
        );
      case 'academic':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            Academic Research &amp; Master Project
          </span>
        );
      case 'personal':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <User className="w-3.5 h-3.5 text-sky-400" />
            Independent Engineering Project
          </span>
        );
      case 'demonstration':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <MonitorPlay className="w-3.5 h-3.5 text-rose-400" />
            Technical Demonstration Prototype
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-primary text-primary selection:bg-blue-600/30 selection:text-blue-300 relative pb-24">
      {/* Blueprint grid background */}
      <div className="fixed inset-0 bg-blueprint radial-mask pointer-events-none opacity-30 z-0" />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors group focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg px-2.5 py-1.5"
            aria-label="Back to all projects"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-blue-400" />
            <span className="hidden sm:inline">Back to All Projects</span>
            <span className="sm:hidden">Back</span>
          </button>

          {/* Center Category & Kind Pills */}
          <div className="hidden md:flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-800/80 text-slate-300 border border-white/10">
              {project.category}
            </span>
            {getKindBadge(project.projectType)}
          </div>

          {/* Quick Actions (External links) */}
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 border border-white/10 hover:border-blue-500/40 text-slate-300 hover:text-white hover:bg-slate-800 transition-all text-xs font-mono inline-flex items-center gap-1.5"
                title="View Source on GitHub"
              >
                <GithubIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-blue-600/20 border border-blue-500/30 hover:border-blue-500 hover:bg-blue-600/30 text-blue-300 hover:text-white transition-all text-xs font-mono inline-flex items-center gap-1.5"
                title="Open Live Demonstration"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Live Demo</span>
              </a>
            )}
            {project.documentationUrl && (
              <a
                href={project.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-all text-xs font-mono inline-flex items-center gap-1.5"
                title="View Technical Documentation"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Docs</span>
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-purple-600/20 border border-purple-500/30 hover:border-purple-500 hover:bg-purple-600/30 text-purple-300 hover:text-white transition-all text-xs font-mono inline-flex items-center gap-1.5"
                title="Watch Demonstration Video"
              >
                <Video className="w-4 h-4" />
                <span className="hidden sm:inline">Video</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Project Hero Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            {getStatusBadge(project.status)}
            <div className="md:hidden">
              {getKindBadge(project.projectType)}
            </div>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/30">
                <Sparkles className="w-3 h-3 text-blue-400" />
                Featured Flagship
              </span>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-blue-300/90 font-medium max-w-4xl leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Context Metadata Strip */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-400 font-mono border-y border-white/10 py-3.5">
            {project.organization && (
              <div className="flex items-center gap-2 text-slate-300">
                <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Host: <strong className="text-white font-semibold">{project.organization}</strong></span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Timeline: {project.startDate} &ndash; {project.completionDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Domain: {project.category}</span>
            </div>
          </div>

          {/* Quick Metrics KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {project.evaluationMetrics.slice(0, 6).map((metric, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 hover:border-blue-500/30 transition-all flex flex-col justify-between"
              >
                <span className="text-[11px] font-mono text-slate-400 line-clamp-1">
                  {metric.label}
                </span>
                <div className="mt-2 flex items-baseline justify-between gap-1">
                  <span className="text-lg sm:text-xl font-bold font-mono text-white tracking-tight">
                    {metric.value}
                  </span>
                  {metric.status === 'measured' ? (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" title="Verified Empirical Metric" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-600 shrink-0" title="Not measured" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Navigation Anchor Tabs */}
        <div className="sticky top-16 z-30 bg-slate-950/90 backdrop-blur-md border-b border-white/10 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2.5 no-scrollbar" aria-label="Tabs">
            {[
              { id: 'overview', label: '1. Problem & Solution' },
              { id: 'architecture', label: '2. System Architecture' },
              { id: 'evidence', label: `3. Evidence Gallery (${project.evidence.gallery.length})` },
              { id: 'methodology', label: '4. Methodology' },
              { id: 'metrics', label: '5. Empirical Metrics' },
              { id: 'retrospective', label: '6. Challenges & Lessons' }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium font-mono whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* SECTION 1: Problem Statement & Proposed Solution */}
        {activeTab === 'overview' && (
          <section className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Problem Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-red-950/10 via-slate-900/60 to-slate-900 border border-red-500/20 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 text-red-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4" />
                  Problem Statement &amp; Enterprise Constraints
                </div>
                <h3 className="text-xl font-bold text-white font-sans">
                  The Core Engineering Hurdle
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.problemStatement}
                </p>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <span className="text-xs font-mono text-slate-400 font-semibold tracking-wide uppercase flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-red-400" />
                    Target Project Objectives
                  </span>
                  <ul className="space-y-2">
                    {project.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-2" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Solution Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-blue-950/20 via-slate-900/60 to-slate-900 border border-blue-500/30 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  Proposed Architectural Solution
                </div>
                <h3 className="text-xl font-bold text-white font-sans">
                  Engineered Technical Approach
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.proposedSolution}
                </p>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <span className="text-xs font-mono text-slate-400 font-semibold tracking-wide uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    Key Architectural Capabilities
                  </span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {project.keyFeatures.map((feat, i) => (
                      <div key={i} className="p-3 rounded-lg bg-slate-800/50 border border-white/5 space-y-1">
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                          {feat.title}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Technology Stack Pill Wall */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 font-semibold tracking-wide uppercase flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-400" />
                  Complete Verified Technology Stack
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {project.technologies.length} Technologies
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-white/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 2: System Architecture & Schematics */}
        {activeTab === 'architecture' && (
          <section className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Layers className="w-6 h-6 text-blue-400" />
                  System Architecture &amp; Dataflow
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  High-contrast topological schematic representing component interactions, state boundaries, and pipeline execution.
                </p>
              </div>
            </div>

            {/* Integrated Scalable Technical Diagram Viewer */}
            <ArchitectureDiagramView 
              architecture={project.architecture} 
              projectSlug={project.slug} 
            />
          </section>
        )}

        {/* SECTION 3: Evidence Gallery (Multi-Screenshots & Schematics with Lightbox) */}
        {activeTab === 'evidence' && (
          <section className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-cyan-400" />
                  Evidence &amp; Artifact Verification Gallery
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Empirical proofs, system schematics, state graphs, and evaluation logs. All assets remain local with zero external service uploads.
                </p>
              </div>
              <div className="text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-3 py-1 rounded-lg self-start sm:self-auto">
                {project.evidence.gallery.length} Verified Artifacts
              </div>
            </div>

            {/* Reusable Project Gallery Component */}
            <ProjectGallery 
              evidence={project.evidence.gallery} 
              projectTitle={project.title} 
            />
          </section>
        )}

        {/* SECTION 4: Phased Implementation Methodology */}
        {activeTab === 'methodology' && (
          <section className="space-y-6 animate-fade-in">
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <GitCommit className="w-6 h-6 text-indigo-400" />
                Implementation Methodology
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Rigorous four-phase engineering roadmap from requirements capture to production verification.
              </p>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-blue-500/20 space-y-8 my-4">
              {project.methodology.map((step, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline node marker */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-blue-500 flex items-center justify-center text-[10px] font-mono text-blue-300 font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {idx + 1}
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-blue-500/30 transition-all space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider uppercase">
                        {step.step}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Phase Complete
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white font-sans">
                      {step.phase}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {step.description}
                    </p>

                    {step.deliverables && step.deliverables.length > 0 && (
                      <div className="pt-3 border-t border-white/10">
                        <span className="text-xs font-mono text-slate-400 uppercase tracking-wide block mb-2">
                          Key Phase Deliverables:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {step.deliverables.map((deliv, dIdx) => (
                            <span 
                              key={dIdx} 
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 border border-white/10 text-xs font-mono text-slate-300"
                            >
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              {deliv}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 5: Results & Empirical Evaluation Metrics */}
        {activeTab === 'metrics' && (
          <section className="space-y-6 animate-fade-in">
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
                Results &amp; Evaluation Metrics
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Strict CV-verified metrics. No invented metrics; unmeasured attributes are explicitly labeled.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.evaluationMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-xl border transition-all ${
                    metric.status === 'measured'
                      ? 'bg-slate-900/80 border-emerald-500/30 hover:border-emerald-500/60 shadow-lg shadow-emerald-500/5'
                      : 'bg-slate-900/40 border-white/10 opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-slate-400">{metric.label}</span>
                    {metric.status === 'measured' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Measured
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 px-2 py-0.5 rounded-full bg-slate-800 border border-white/10">
                        Not Measured
                      </span>
                    )}
                  </div>

                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight my-2">
                    {metric.value}
                  </div>

                  {metric.benchmarkDetail && (
                    <p className="text-xs text-slate-400 leading-relaxed border-t border-white/10 pt-2 mt-2">
                      {metric.benchmarkDetail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 6: Challenges, Limitations & Lessons Learned */}
        {activeTab === 'retrospective' && (
          <section className="space-y-8 animate-fade-in">
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-amber-400" />
                Engineering Challenges, Limitations &amp; Retrospective
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Authentic technical hurdles encountered during implementation, mitigations deployed, and key takeaways.
              </p>
            </div>

            {/* Challenges & Mitigations */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                Technical Challenges &amp; Mitigations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.challenges.map((ch, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-slate-900/60 border border-amber-500/20 space-y-3">
                    <div className="text-xs font-mono font-bold text-amber-400">
                      Challenge #{idx + 1}
                    </div>
                    <h4 className="text-sm font-bold text-white font-sans">
                      {ch.challenge}
                    </h4>
                    <div className="pt-2 border-t border-white/10 text-xs text-slate-300 leading-relaxed">
                      <strong className="text-blue-400 font-mono block mb-1">Mitigation:</strong>
                      {ch.mitigation}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Limitations & Lessons Learned */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {/* Limitations */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  Recognized System Limitations
                </h3>
                <ul className="space-y-2.5">
                  {project.limitations.map((lim, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <span className="text-slate-500 mt-0.5">&bull;</span>
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lessons Learned */}
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Lessons Learned &amp; Best Practices
                </h3>
                <ul className="space-y-2.5">
                  {project.lessonsLearned.map((les, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <span className="text-emerald-400 mt-0.5">&check;</span>
                      <span>{les}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Adjacent Project Navigation Footer */}
        <section className="pt-12 border-t border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Portfolio Project Navigation
            </span>
            <button
              type="button"
              onClick={onNavigateHome}
              className="text-xs font-mono text-blue-400 hover:text-blue-300 underline underline-offset-4"
            >
              Back to Full Grid
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Previous Project Card */}
            <div
              onClick={() => handleSelectAdjacent(prevProject.slug)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectAdjacent(prevProject.slug); }}
              role="button"
              tabIndex={0}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-blue-500/40 transition-all cursor-pointer group text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-2">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-blue-400" />
                Previous Project
              </div>
              <h4 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                {prevProject.title}
              </h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {prevProject.summary}
              </p>
            </div>

            {/* Next Project Card */}
            <div
              onClick={() => handleSelectAdjacent(nextProject.slug)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectAdjacent(nextProject.slug); }}
              role="button"
              tabIndex={0}
              className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-blue-500/40 transition-all cursor-pointer group text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div className="flex items-center justify-end gap-1.5 text-xs font-mono text-slate-400 mb-2">
                Next Project
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-blue-400" />
              </div>
              <h4 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                {nextProject.title}
              </h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {nextProject.summary}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
