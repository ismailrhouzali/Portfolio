import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Languages, 
  CheckCircle2,
  Compass
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';

export const AboutSection: React.FC = () => {
  const { profile } = usePortfolioData();
  const { t, language } = useLanguage();

  return (
    <section id="about" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.about.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.about.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-sm">
            {t.about.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          
          {/* Main Narrative Card (col-span-12 lg:col-span-8) */}
          <div className="col-span-12 lg:col-span-8 bento-card p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                <Compass className="w-4 h-4" />
                <span>{language === 'fr' ? 'Parcours & Vision d’Ingénierie' : 'Professional Trajectory'}</span>
              </div>
              
              <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {language === 'fr' ? (
                  t.about.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
                ) : (
                  profile.fullBio?.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                )}
              </div>
            </div>

            {/* Philosophy quote badge */}
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-500/20 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                  {language === 'fr' ? 'Philosophie d’Ingénierie' : 'Core Engineering Philosophy'}
                </div>
                <div className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-1 italic">
                  &ldquo;{language === 'fr' 
                    ? 'Architecture rigoureuse, vérifiabilité mathématique et résilience opérationnelle avant le battage médiatique.'
                    : profile.philosophy}&rdquo;
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Bento: Principles & Languages (col-span-12 lg:col-span-4) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-5 sm:gap-6">
            
            {/* Core Architectural Tenets */}
            <div className="bento-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold pb-2 border-b border-slate-200 dark:border-white/10">
                <Zap className="w-4 h-4" />
                <span>{t.about.focusTitle}</span>
              </div>

              <div className="space-y-3">
                {t.about.focusItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">{item.title}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spoken Languages Card */}
            <div className="bento-card p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold pb-2 border-b border-slate-200 dark:border-white/10">
                <Languages className="w-4 h-4" />
                <span>{language === 'fr' ? 'Langues Maîtrisées' : 'Spoken Languages'}</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{language === 'fr' ? 'Arabe' : 'Arabic'}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">{language === 'fr' ? 'Langue maternelle' : 'Native / Bilingual'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{language === 'fr' ? 'Français' : 'French'}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">{language === 'fr' ? 'Courant professionnel (B2/C1)' : 'Professional Working (B2/C1)'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{language === 'fr' ? 'Anglais' : 'English'}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">{language === 'fr' ? 'Professionnel technique (B2)' : 'Professional Working (B2)'}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
