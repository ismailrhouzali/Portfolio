import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  ArrowRight, 
  Terminal,
  Activity
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';
import type { Project, ProjectCategory } from '../types/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';
import { GithubIcon } from './SocialIcons';
import { TechIcon } from './TechIcons';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails }) => {
  const { t } = useLanguage();
  const coverSrc = project.coverImage?.startsWith('/api/')
    ? `http://127.0.0.1:8000${project.coverImage}`
    : project.coverImage;

  return (
    <div className="bento-card flex flex-col justify-between p-5 sm:p-6 h-full relative group transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl">
      <div className="space-y-4">
        {/* Unified Cover Image Banner */}
        <div className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-950/60 shadow-xs">
          {coverSrc ? (
            <div className="relative w-full h-full overflow-hidden">
              <img 
                src={coverSrc} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white font-medium text-[11px]">
                  {project.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/80 backdrop-blur-md text-white font-medium text-[11px] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  {project.status}
                </span>
              </div>
            </div>
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${project.coverPlaceholderColor || 'from-slate-900 to-slate-950'} flex flex-col justify-between p-4 relative`}>
              <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none" />
              <div className="flex items-center justify-between relative z-10">
                <span className="font-mono text-[10px] tracking-widest text-slate-300 uppercase bg-black/50 px-2 py-0.5 rounded border border-white/10">
                  SYSTEM ARCHITECTURE
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/20 text-emerald-300 font-medium">
                  {project.status}
                </span>
              </div>
              <div className="relative z-10 space-y-1">
                <div className="text-white font-mono text-xs font-semibold flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  <span>{project.category}</span>
                </div>
                <div className="text-[11px] text-slate-300 font-mono line-clamp-1">
                  {project.technologies?.slice(0, 4).join(' • ')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Unified Content Block */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>{project.category}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors leading-snug line-clamp-2 min-h-[3.25rem]">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 min-h-[3.6rem]">
            {project.summary}
          </p>
        </div>

        {/* Unified Key Metric / Highlight */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="p-2.5 rounded-xl bg-slate-100/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 font-mono text-xs flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-[11px] flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-blue-500" />
              <span>{project.metrics[0].label}</span>
            </span>
            <span className="text-blue-600 dark:text-blue-400 font-bold text-xs">{project.metrics[0].value}</span>
          </div>
        )}

        {/* Unified Technology Badges with Authentic Logos */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies?.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-slate-300"
            >
              <TechIcon name={tech} className="w-3.5 h-3.5" />
              <span>{tech}</span>
            </span>
          ))}
          {project.technologies && project.technologies.length > 4 && (
            <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-500">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Unified Action Footer */}
      <div className="pt-4 mt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
        <button
          onClick={() => onOpenDetails(project)}
          className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600/10 hover:bg-blue-600 text-blue-600 hover:text-white dark:text-blue-400 dark:hover:text-white border border-blue-500/20 text-xs font-mono font-semibold transition-all cursor-pointer shadow-2xs group/btn"
        >
          <span>{t.projects.viewCaseStudy}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>

        <div className="flex items-center gap-1.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all cursor-pointer"
              title="GitHub Repository"
              aria-label="GitHub Repository"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all cursor-pointer"
              title="Live Deployment"
              aria-label="Live Deployment"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const ProjectsBento: React.FC = () => {
  const { projects: allProjects } = usePortfolioData();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const categories: (ProjectCategory | 'All')[] = [
    'All',
    'Multi-Agent & LLMs',
    'Big Data & ML',
    'NLP & Knowledge Graphs',
    'Full-Stack & DevOps',
  ];

  const filteredProjects = selectedCategory === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>{t.projects.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.projects.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 sm:mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                  : 'bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200/80 dark:border-white/5 shadow-2xs'
              }`}
            >
              {cat === 'All' ? t.projects.allFilter : cat}
            </button>
          ))}
        </div>

        {/* Unified Multi-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setActiveProjectModal(p)}
            />
          ))}
        </div>

        {/* Deep-Dive Case Study Modal */}
        {activeProjectModal && (
          <ProjectDetailModal
            project={activeProjectModal}
            onClose={() => setActiveProjectModal(null)}
          />
        )}

      </div>
    </section>
  );
};
