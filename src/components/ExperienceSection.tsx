import React, { useState } from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { InstitutionLogo } from './InstitutionLogos';
import { TechIcon } from './TechIcons';
import { InstantsStack } from './InstantsStack';
import type { ExperienceItem } from '../types/portfolio';

export const ExperienceSection: React.FC = () => {
  const { experiences } = usePortfolioData();
  const { t, language } = useLanguage();
  const [activeGalleryExp, setActiveGalleryExp] = useState<ExperienceItem | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const EXPERIENCE_PHOTOS = [
    {
      url: '/photos/snrt_engineering.jpg',
      title: language === 'fr' ? 'Régie et Ingénierie Opérationnelle SNRT' : 'SNRT DISI Broadcasting Operations',
      caption: language === 'fr' 
        ? 'Supervision des infrastructures haute disponibilité et postes de télémétrie à Rabat.'
        : 'High-availability infrastructure and multi-channel telemetry monitoring stations in Rabat.'
    },
    {
      url: '/photos/workspace.jpg',
      title: language === 'fr' ? 'Environnement de Développement Multi-Agents' : 'Multi-Agent Engineering Environment',
      caption: language === 'fr'
        ? 'Conception et évaluation des graphes d’inférence LangGraph et modèles locaux Ollama.'
        : 'Development and evaluation of LangGraph agentic reasoning graphs and local Ollama runtimes.'
    },
    {
      url: '/photos/team.jpg',
      title: language === 'fr' ? 'Sessions d’Ingénierie & Revue d’Architecture' : 'Technical Collaboration & Innovation',
      caption: language === 'fr'
        ? 'Travail en équipe, revues de code rigoureuses et validation continue des prototypes.'
        : 'Architecture design reviews, peer code reviews, and collaborative engineering sessions.'
    }
  ];

  const handleOpenGallery = (exp: ExperienceItem) => {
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
              <span>{t.experience.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.experience.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Experience Timeline Cards */}
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div 
              key={exp.id} 
              className="bento-card p-6 sm:p-8 space-y-6 group transition-all hover:border-blue-500/40"
            >
              {/* Header with Company Logo */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10">
                <div className="flex items-start gap-4">
                  <InstitutionLogo
                    name={exp.company}
                    logoUrl={exp.logoUrl}
                    className="w-14 h-14 sm:w-16 sm:h-16 shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {exp.role}
                    </h3>
                    <div className="text-blue-600 dark:text-blue-400 font-mono text-sm font-semibold mt-1 flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 font-mono">
                      {exp.organizationType}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 font-mono text-xs shrink-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Content Row: Description & Deliverables on the Left, Compact Instants Deck on the Right */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
                <div className="flex-1 space-y-4">
                  {/* Summary Description */}
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Key Contributions */}
                  <div className="space-y-2.5 pt-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-semibold">
                      {t.experience.achievementsLabel} :
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {exp.keyContributions.map((contrib, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{contrib}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Compact Instants Stack on the Right */}
                <div className="shrink-0 self-center lg:self-start">
                  <InstantsStack
                    photos={EXPERIENCE_PHOTOS}
                    title="Instants SNRT"
                    subtitle={language === 'fr' ? '3 photos • Cliquer pour ouvrir' : '3 photos • Click to explore'}
                    onClick={() => handleOpenGallery(exp)}
                  />
                </div>
              </div>

              {/* Technologies with Brand Icons */}
              <div className="pt-3 border-t border-slate-200/80 dark:border-white/5 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-800 dark:text-slate-200 shadow-2xs hover:border-blue-400/50 transition-colors"
                  >
                    <TechIcon name={tech} className="w-3.5 h-3.5" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Experience Photo Modal */}
      {activeGalleryExp && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveGalleryExp(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950/60">
              <div className="flex items-center gap-3">
                <InstitutionLogo name={activeGalleryExp.company} className="w-8 h-8" />
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {activeGalleryExp.company} — {t.experience.viewPhotos}
                  </h4>
                  <div className="text-xs text-blue-500 font-mono">
                    {activeGalleryExp.role}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveGalleryExp(null)}
                className="p-2 rounded-xl bg-slate-200/80 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Carousel Viewport */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
              <img
                src={EXPERIENCE_PHOTOS[activePhotoIdx].url}
                alt={EXPERIENCE_PHOTOS[activePhotoIdx].title}
                className="w-full h-full object-contain"
              />

              {/* Prev / Next Controls */}
              <button
                onClick={() => setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : EXPERIENCE_PHOTOS.length - 1))}
                className="absolute left-3 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all cursor-pointer"
                title="Photo précédente"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActivePhotoIdx((prev) => (prev < EXPERIENCE_PHOTOS.length - 1 ? prev + 1 : 0))}
                className="absolute right-3 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all cursor-pointer"
                title="Photo suivante"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white font-mono text-xs">
                {activePhotoIdx + 1} / {EXPERIENCE_PHOTOS.length}
              </div>
            </div>

            {/* Caption & Thumbnails */}
            <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-950/80 space-y-4">
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white text-base">
                  {EXPERIENCE_PHOTOS[activePhotoIdx].title}
                </h5>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {EXPERIENCE_PHOTOS[activePhotoIdx].caption}
                </p>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-1">
                {EXPERIENCE_PHOTOS.map((photo, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      activePhotoIdx === idx 
                        ? 'border-blue-500 scale-105 shadow-md' 
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
