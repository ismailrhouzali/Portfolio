import React from 'react';
import { BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const BlogSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="blog" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.blog.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.blog.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.blog.subtitle}
          </p>
        </div>

        {/* Clean, Minimalist Coming Soon Card */}
        <div className="bento-card p-10 sm:p-16 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden group">
          {/* Subtle blueprint grid background */}
          <div className="absolute inset-0 bg-blueprint opacity-10 pointer-events-none" />
          
          <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 dark:text-blue-400 mb-2 shadow-xs group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-7 h-7" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>{language === 'fr' ? 'Bientôt disponible' : 'Coming Soon'}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {language === 'fr' ? 'Articles & Retours d’Ingénierie en Préparation' : 'Engineering Notes & Articles in Progress'}
          </h3>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-mono max-w-lg leading-relaxed">
            {language === 'fr' 
              ? 'Réflexions approfondies sur les systèmes distribués, l’orchestration multi-agents et le streaming de données à grande échelle.'
              : 'Technical writeups on distributed systems, multi-agent LLM reasoning graphs, and scalable stream computing.'}
          </p>
        </div>

      </div>
    </section>
  );
};
