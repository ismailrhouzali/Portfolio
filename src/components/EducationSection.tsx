import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award,
  BookOpen
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { InstitutionLogo } from './InstitutionLogos';
import { TechIcon } from './TechIcons';

export const EducationSection: React.FC = () => {
  const { education: educations } = usePortfolioData();
  const { t } = useLanguage();

  return (
    <section id="education" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{t.education.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.education.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.education.subtitle}
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educations.map((edu) => (
            <div 
              key={edu.id} 
              className="bento-card p-6 sm:p-7 flex flex-col justify-between space-y-5 group hover:border-blue-500/40 transition-all shadow-xs"
            >
              <div>
                {/* Header with Institution Crest */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <InstitutionLogo
                      name={edu.institution}
                      logoUrl={edu.logoUrl}
                      className="w-12 h-12 shrink-0"
                    />
                    <div>
                      <div className="text-blue-600 dark:text-blue-400 font-mono text-xs font-semibold">
                        {edu.institution}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>Rabat, Maroc</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 shrink-0 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-blue-500" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                {/* Degree Title */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-4 mb-2 leading-snug">
                  {edu.degree}
                </h3>

                {/* Honors / Distinctions Badge */}
                {edu.honors && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-semibold mb-3">
                    <Award className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{edu.honors}</span>
                  </div>
                )}

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                  {edu.description}
                </p>
              </div>

              {/* Coursework Tags */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="pt-3 border-t border-slate-200/80 dark:border-white/5 space-y-2">
                  <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                    <BookOpen className="w-3 h-3 text-blue-500" />
                    <span>{t.education.keyModules} :</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-[11px] font-mono text-slate-700 dark:text-slate-300 shadow-2xs hover:border-blue-400/40 transition-colors"
                      >
                        <TechIcon name={course} className="w-3 h-3" />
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
    </section>
  );
};
