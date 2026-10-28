import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle, 
  Users, 
  ShieldCheck,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { achievements } from '../data/portfolioData';
import { InstitutionLogo } from './InstitutionLogos';
import { TechIcon } from './TechIcons';
import { InstantsStack } from './InstantsStack';
import type { AchievementItem } from '../types/portfolio';

export const CertificationsAchievementsBento: React.FC = () => {
  const { certifications } = usePortfolioData();
  const { t, language } = useLanguage();
  const [activeEnactusModal, setActiveEnactusModal] = useState<AchievementItem | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const handleOpenEnactusPhotos = (item: AchievementItem) => {
    if (item.images && item.images.length > 0) {
      setActiveEnactusModal(item);
      setActivePhotoIdx(0);
    }
  };

  return (
    <section id="certifications" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>{t.certifications.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.certifications.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.certifications.subtitle}
          </p>
        </div>

        {/* 2-Column Bento Grid */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          
          {/* Professional Certifications (col-span-12 lg:col-span-6) */}
          <div className="col-span-12 lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold px-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'fr' ? 'Titres & Accréditations Officielles' : 'Professional Certifications'}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert) => {
                const targetUrl = cert.verificationUrl || `https://www.google.com/search?q=${encodeURIComponent(cert.issuer + ' ' + cert.title + ' certificate verification')}`;
                
                return (
                  <a
                    key={cert.id}
                    href={targetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bento-card p-5 flex flex-col justify-between space-y-4 group cursor-pointer hover:border-blue-500 hover:shadow-xl transition-all duration-300 block relative"
                    title={t.certifications.clickToVerify}
                  >
                    <div>
                      {/* Header with Issuer Logo & External Arrow */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <InstitutionLogo
                            name={cert.issuer}
                            logoUrl={cert.logoUrl}
                            className="w-10 h-10 shrink-0 group-hover:scale-105 transition-transform"
                          />
                          <div>
                            <div className="text-blue-600 dark:text-blue-400 font-mono text-xs font-semibold">
                              {cert.issuer}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500">
                              {cert.issueDate}
                            </div>
                          </div>
                        </div>

                        <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 group-hover:bg-blue-600 group-hover:text-white text-slate-500 dark:text-slate-400 transition-all shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                        {cert.title}
                      </h4>

                      {/* Tech Badges with Brand Icons */}
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skillsCovered.map((skill, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 text-[10px] font-mono text-slate-700 dark:text-slate-300"
                          >
                            <TechIcon name={skill} className="w-3 h-3" />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>{t.certifications.verifiedCredential}</span>
                      </span>
                      <span className="text-[10px] text-blue-500 font-mono underline opacity-0 group-hover:opacity-100 transition-opacity">
                        {language === 'fr' ? 'Vérifier' : 'Verify'}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Extracurricular Leadership (col-span-12 lg:col-span-6) */}
          <div className="col-span-12 lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold px-1">
              <Users className="w-4 h-4" />
              <span>{t.certifications.leadershipTitle}</span>
            </div>

            <div className="space-y-4">
              {achievements.map((item) => (
                <div key={item.id} className="bento-card p-5 sm:p-6 space-y-4 hover:border-blue-500/40 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <InstitutionLogo
                        name="ENACTUS"
                        className="w-12 h-12 shrink-0"
                      />
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {item.title}
                        </h4>
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-mono font-medium mt-0.5">
                          {item.role} • {item.organization}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <p className="flex-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Interactive Enactus Instants Photo Stack Deck */}
                    {item.images && item.images.length > 0 && (
                      <div className="shrink-0 self-center sm:self-start">
                        <InstantsStack
                          photos={item.images}
                          title="Instants ENACTUS"
                          subtitle={language === 'fr' ? `${item.images.length} photos • Cliquer pour ouvrir` : `${item.images.length} photos • Click to explore`}
                          onClick={() => handleOpenEnactusPhotos(item)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Modal Lightbox for ENACTUS Photos */}
      {activeEnactusModal && activeEnactusModal.images && activeEnactusModal.images.length > 0 && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveEnactusModal(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950/60">
              <div className="flex items-center gap-3">
                <InstitutionLogo name="ENACTUS" className="w-8 h-8" />
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {activeEnactusModal.organization} — {activeEnactusModal.title}
                  </h4>
                  <div className="text-xs text-blue-500 font-mono">
                    {activeEnactusModal.role} ({activeEnactusModal.period})
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveEnactusModal(null)}
                className="p-2 rounded-xl bg-slate-200/80 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Carousel Viewport */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activeEnactusModal.images[activePhotoIdx].url}
                alt={activeEnactusModal.images[activePhotoIdx].title}
                className="w-full h-full object-contain"
              />

              {/* Prev / Next Controls */}
              {activeEnactusModal.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : activeEnactusModal.images!.length - 1))}
                    className="absolute left-3 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all cursor-pointer"
                    title="Photo précédente"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActivePhotoIdx((prev) => (prev < activeEnactusModal.images!.length - 1 ? prev + 1 : 0))}
                    className="absolute right-3 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all cursor-pointer"
                    title="Photo suivante"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white font-mono text-xs">
                {activePhotoIdx + 1} / {activeEnactusModal.images.length}
              </div>
            </div>

            {/* Caption & Thumbnails */}
            <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-950/80 space-y-4">
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white text-base">
                  {activeEnactusModal.images[activePhotoIdx].title}
                </h5>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {activeEnactusModal.images[activePhotoIdx].caption}
                </p>
              </div>

              {activeEnactusModal.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {activeEnactusModal.images.map((photo, idx) => (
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
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
