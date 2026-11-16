import React, { useEffect } from 'react';
import type { Project } from '../types/portfolio';
import { usePortfolioData } from '../context/usePortfolioData';
import { ProjectCaseStudyHub } from './ProjectCaseStudyHub/ProjectCaseStudyHub';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Lightbulb, 
  Clock, 
  GraduationCap, 
  Briefcase, 
  User, 
  MonitorPlay,
  Home,
  FolderGit2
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
    onNavigateProject(targetSlug);
  };

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'Production':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Production Deployed
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
            Completed &amp; Validated
          </span>
        );
      case 'Research':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-500/20">
            <Lightbulb className="w-3.5 h-3.5 text-purple-500" />
            Research &amp; Benchmark
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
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
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/30">
            <GraduationCap className="w-3 h-3 text-purple-500" />
            Master PFE Internship
          </span>
        );
      case 'academic':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30">
            <Briefcase className="w-3 h-3 text-indigo-500" />
            Academic Capstone
          </span>
        );
      case 'personal':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            <User className="w-3 h-3 text-cyan-500" />
            Independent Project
          </span>
        );
      case 'demonstration':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
            <MonitorPlay className="w-3 h-3 text-emerald-500" />
            Technical Demonstration
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-primary text-primary selection:bg-blue-600/30 selection:text-blue-300 pb-24">
      {/* Background blueprint grid with radial mask */}
      <div className="fixed inset-0 bg-blueprint radial-mask pointer-events-none opacity-30 z-0" />

      {/* Top Floating Breadcrumb Bar */}
      <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-secondary/85 border-b border-subtle py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Arborescence Breadcrumbs: / -> /projects -> /projects/:slug */}
          <nav className="flex items-center gap-2 text-xs font-mono flex-wrap">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors cursor-pointer group"
              title="Portfolio Home"
            >
              <Home className="w-3.5 h-3.5 group-hover:text-blue-500 transition-colors" />
              <span>home</span>
            </button>
            <span className="text-muted">/</span>
            <a
              href="#projects"
              className="flex items-center gap-1 text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>projects</span>
            </a>
            <span className="text-muted">/</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 truncate max-w-[140px] sm:max-w-xs">
              {project.slug}
            </span>
          </nav>

          {/* Project Header Pills */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline-block px-3 py-1 rounded-xl text-xs font-mono bg-tertiary text-primary border border-subtle">
              {project.category}
            </span>
            {getKindBadge(project.projectType)}
            {getStatusBadge(project.status)}
          </div>
        </div>
      </header>

      {/* Main Hub Workspace */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Core Case Study & Interview Preparation Hub */}
        <ProjectCaseStudyHub
          project={project}
          onNavigateHome={onNavigateHome}
          onNavigateProject={onNavigateProject}
        />

        {/* Adjacent Project Navigation Footer */}
        <section className="pt-12 border-t border-subtle space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-muted">
              Explore Other Engineering Case Studies
            </span>
            <a
              href="#projects"
              className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 flex items-center gap-1"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>View All 7 Systems</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Previous Project Card */}
            <div
              onClick={() => handleSelectAdjacent(prevProject.slug)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectAdjacent(prevProject.slug); }}
              role="button"
              tabIndex={0}
              className="p-5 rounded-2xl bento-card hover:border-blue-500/40 transition-all cursor-pointer group text-left focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            >
              <div className="flex items-center gap-1.5 text-xs font-mono text-muted mb-2">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-blue-500" />
                <span>Previous Case Study</span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 font-sans">
                {prevProject.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed font-sans">
                {prevProject.summary}
              </p>
            </div>

            {/* Next Project Card */}
            <div
              onClick={() => handleSelectAdjacent(nextProject.slug)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectAdjacent(nextProject.slug); }}
              role="button"
              tabIndex={0}
              className="p-5 rounded-2xl bento-card hover:border-blue-500/40 transition-all cursor-pointer group text-right focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            >
              <div className="flex items-center justify-end gap-1.5 text-xs font-mono text-muted mb-2">
                <span>Next Case Study</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-blue-500" />
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 font-sans">
                {nextProject.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed font-sans">
                {nextProject.summary}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
