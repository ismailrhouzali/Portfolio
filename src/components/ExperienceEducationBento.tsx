import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Award,
  Images,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { InstitutionLogo } from './InstitutionLogos';
import { TechIcon } from './TechIcons';

export const ExperienceEducationBento: React.FC = () => {
  const { experiences, education: educations } = usePortfolioData();
  const [activeGalleryExp, setActiveGalleryExp] = useState<any | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Gallery evidence photos for enterprise experience
  const EXPERIENCE_PHOTOS: Record<string, Array<{ url: string; title: string; caption: string }>> = {
    default: [
      {
        url: '/photos/snrt_engineering.jpg',
        title: 'SNRT DISI Broadcasting Operations',
        caption: 'High-availability infrastructure and multi-channel telemetry monitoring stations in Rabat.'
      },
      {
        url: '/photos/workspace.jpg',
        title: 'Multi-Agent Engineering Environment',
        caption: 'Development and evaluation of LangGraph agentic reasoning graphs and local Ollama runtimes.'
      },
      {
        url: '/photos/team.jpg',
        title: 'Technical Collaboration & Innovation',
        caption: 'Architecture design reviews, peer reviews, and collaborative engineering sessions.'
      }
    ]
  };

  const handleOpenGallery = (exp: any) => {
    setActiveGalleryExp(exp);
    setActivePhotoIdx(0);
  };

  return (
    <section id="experience" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Career &amp; Academic Timeline</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Professional Experience &amp; Education
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            Hands-on enterprise systems deployment and academic foundation in data science and mathematics.
          </p>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          
          {/* Experience Column (col-span-12 lg:col-span-7) */}
          <div className="col-span-12 lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold px-1">
              <Building2 className="w-4 h-4" />
              <span>Engineering Roles &amp; Field Milestones</span>
            </div>

            {experiences.map((exp) => (
              <div 
                key={exp.id} 
                className="bento-card p-6 sm:p-7 space-y-5 group transition-all"
              >
                {/* Header with Institution/Company Logo */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-start gap-3.5">
                    <InstitutionLogo
                      name={exp.company}
                      logoUrl={exp.logoUrl}
                      className="w-12 h-12 sm:w-14 sm:h-14"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {exp.role}
                      </h3>
                      <div className="text-blue-600 dark:text-blue-400 font-mono text-xs font-medium mt-0.5">
                        {exp.company}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                        {exp.organizationType}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300">
                      <Calendar className="w-3 h-3 text-blue-500 dark:text-blue-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Interactive Photo Album Preview for Experience */}
                <div 
                  onClick={() => handleOpenGallery(exp)}
                  className="p-3 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 hover:border-blue-500/50 cursor-pointer transition-all flex items-center justify-between gap-4 group/album"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2 overflow-hidden">
                      <img src="/photos/snrt_engineering.jpg" alt="Evidence" className="w-10 h-10 rounded-xl object-cover border-2 border-white dark:border-slate-900" />
                      <img src="/photos/workspace.jpg" alt="Evidence" className="w-10 h-10 rounded-xl object-cover border-2 border-white dark:border-slate-900" />
                      <img src="/photos/team.jpg" alt="Evidence" className="w-10 h-10 rounded-xl object-cover border-2 border-white dark:border-slate-900" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 group-hover/album:text-blue-500 transition-colors">
                        <Images className="w-3.5 h-3.5 text-blue-500" />
                        <span>Experience Photo Album &amp; Evidence</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        Click to view workspace, operations room &amp; sprint moments
                      </div>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-medium border border-blue-500/20">
                    3 Photos
                  </span>
                </div>

                {/* Key Contributions */}
                <div className="space-y-2.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Core Technical Deliverables:
                  </div>
                  <ul className="space-y-2">
                    {exp.keyContributions.map((contrib, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{contrib}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies with Brand Icons */}
                <div className="pt-2 border-t border-slate-200/80 dark:border-white/5 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-slate-300 shadow-2xs hover:border-blue-400/50 transition-colors"
                    >
                      <TechIcon name={tech} className="w-3.5 h-3.5" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education Column (col-span-12 lg:col-span-5) */}
          <div className="col-span-12 lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold px-1">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Formation</span>
            </div>

            <div className="space-y-4">
              {educations.map((edu) => (
                <div key={edu.id} className="bento-card p-6 space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <InstitutionLogo
                        name={edu.institution}
                        logoUrl={edu.logoUrl}
                        className="w-11 h-11"
                      />
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {edu.degree}
                        </h4>
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-mono mt-0.5">
                          {edu.institution}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>

                  {edu.honors && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-medium">
                      <Award className="w-3.5 h-3.5" />
                      <span>{edu.honors}</span>
                    </div>
                  )}

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {edu.description}
                  </p>

                  {edu.coursework && (
                    <div className="pt-2 border-t border-slate-200/80 dark:border-white/5">
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1.5 font-medium">
                        Key Coursework &amp; Domains:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-[11px] font-mono text-slate-700 dark:text-slate-300 shadow-2xs"
                          >
                            <TechIcon name={course} className="w-3.5 h-3.5" />
                            <span>{course}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Experience Photo Lightbox Modal */}
      {activeGalleryExp && (
        <div 
          onClick={() => setActiveGalleryExp(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Left Photo View with Carousel Navigation */}
            <div className="md:w-3/5 bg-black relative flex items-center justify-center min-h-[300px]">
              <img
                src={EXPERIENCE_PHOTOS.default[activePhotoIdx].url}
                alt={EXPERIENCE_PHOTOS.default[activePhotoIdx].title}
                className="w-full h-full max-h-[70vh] md:max-h-[85vh] object-contain"
              />

              {/* Prev / Next controls */}
              <button
                onClick={() => setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : EXPERIENCE_PHOTOS.default.length - 1))}
                className="absolute left-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActivePhotoIdx((prev) => (prev < EXPERIENCE_PHOTOS.default.length - 1 ? prev + 1 : 0))}
                className="absolute right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Details Panel */}
            <div className="md:w-2/5 p-6 flex flex-col justify-between text-white space-y-4">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {activeGalleryExp.company} Milestone
                    </span>
                    <h3 className="text-xl font-bold mt-2 text-white">
                      {EXPERIENCE_PHOTOS.default[activePhotoIdx].title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveGalleryExp(null)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {EXPERIENCE_PHOTOS.default[activePhotoIdx].caption}
                </p>

                {/* Thumbnails row */}
                <div className="pt-2 border-t border-white/10">
                  <div className="text-xs font-mono text-slate-400 mb-2">Album Evidence:</div>
                  <div className="grid grid-cols-3 gap-2">
                    {EXPERIENCE_PHOTOS.default.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => setActivePhotoIdx(i)}
                        className={`h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          activePhotoIdx === i ? 'border-blue-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={p.url} alt={p.title} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">{activePhotoIdx + 1} of {EXPERIENCE_PHOTOS.default.length}</span>
                <button
                  onClick={() => setActiveGalleryExp(null)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
