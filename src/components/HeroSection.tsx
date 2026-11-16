import React from 'react';
import { 
  ArrowRight, 
  Copy, 
  MapPin, 
  Activity, 
  Check, 
  ExternalLink,
  FileDown
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from './useToast';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { TechIcon } from './TechIcons';

export const HeroSection: React.FC = () => {
  const { profile, activeCvUrl } = usePortfolioData();
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    showToast(t.hero.copied);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="pt-28 sm:pt-36 pb-12 sm:pb-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 12-Column Hero Bento */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          
          {/* Main Hero Card (col-span-12 lg:col-span-8) */}
          <div className="col-span-12 lg:col-span-8 bento-card p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative group">
            {/* Background subtle glow effect */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 group-hover:bg-blue-600/15 transition-all duration-700" />
            
            <div className="space-y-6 relative z-10">
              {/* Header row: Availability Badge & Location */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 radar-dot shrink-0" />
                  <span>{profile.availability.badgeText}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                  <span>{profile.location}</span>
                </div>
              </div>

              {/* Main Headline & Role */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
                  {language === 'fr' ? 'Ingénieur Logiciel & Spécialiste IA / Data' : 'Software Architect & Applied AI Engineer'}
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] font-sans">
                  {profile.name}
                </h1>

                <p className="text-base sm:text-xl font-medium text-slate-700 dark:text-slate-300 font-mono pt-1">
                  {language === 'fr' 
                    ? 'Conception de systèmes multi-agents, pipelines Big Data temps réel et architectures cloud résilientes.' 
                    : profile.headline}
                </p>
              </div>

              {/* Elevator Bio Paragraph */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                {language === 'fr'
                  ? 'Double formation Master en IA & Big Data et Diplôme d\'Ingénieur d\'État (ENSIAS). Expérience éprouvée à la SNRT dans la fiabilisation d\'infrastructures critiques et la livraison de systèmes d\'inférence distribués.'
                  : profile.shortBio}
              </p>

              {/* Specialization Pills with Authentic Brand Logos */}
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center gap-2 shadow-2xs">
                  <TechIcon name="python" className="w-3.5 h-3.5" /> Python &amp; Multi-Agent
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center gap-2 shadow-2xs">
                  <TechIcon name="fastapi" className="w-3.5 h-3.5" /> FastAPI &amp; PyTorch
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center gap-2 shadow-2xs">
                  <TechIcon name="kafka" className="w-3.5 h-3.5" /> Kafka &amp; Spark Streaming
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center gap-2 shadow-2xs">
                  <TechIcon name="docker" className="w-3.5 h-3.5" /> Docker &amp; MLOps
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center gap-2 shadow-2xs">
                  <TechIcon name="postgresql" className="w-3.5 h-3.5" /> PostgreSQL &amp; Redis
                </span>
              </div>
            </div>

            {/* Action Buttons: Explore, Bilingual CV FR/ENG, Copy Email, Socials */}
            <div className="pt-8 sm:pt-10 flex flex-wrap items-center gap-3 relative z-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{language === 'fr' ? 'Découvrir les Projets' : 'Explore Projects'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Bilingual CV Selector (FR & ENG + Dynamic Active CV) */}
              <div className="inline-flex items-center rounded-xl p-0.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-xs">
                {activeCvUrl && (
                  <>
                    <a
                      href={activeCvUrl}
                      target="_blank"
                      rel="noreferrer"
                      download
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-emerald-700 dark:text-emerald-400 hover:bg-white dark:hover:bg-white/10 font-mono text-xs font-semibold transition-all"
                      title="Télécharger le dernier CV Actif (PDF)"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>CV Actif</span>
                    </a>
                    <span className="w-px h-4 bg-slate-300 dark:bg-white/20" />
                  </>
                )}
                <a
                  href="/cv/cv-ismail-rhouzali-fr.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download="CV-Ismail-Rhouzali-FR.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-white dark:hover:bg-white/10 font-mono text-xs font-semibold transition-all"
                  title="Télécharger le CV en Français (PDF)"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>CV (FR)</span>
                </a>
                <span className="w-px h-4 bg-slate-300 dark:bg-white/20" />
                <a
                  href="/cv/cv-ismail-rhouzali-en.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download="CV-Ismail-Rhouzali-EN.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-white dark:hover:bg-white/10 font-mono text-xs font-semibold transition-all"
                  title="Download CV in English (PDF)"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>CV (EN)</span>
                </a>
              </div>

              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white font-medium text-sm transition-all focus:outline-none cursor-pointer"
                title={t.hero.copyEmail}
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-4 h-4 text-blue-500 dark:text-blue-400" />}
                <span>{copied ? (language === 'fr' ? 'Copié !' : 'Copied') : t.hero.copyEmail}</span>
              </button>

              {/* Social Icon Quick Links */}
              <div className="flex items-center gap-1.5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-all cursor-pointer"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-all cursor-pointer"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>

              <a
                href={`mailto:${profile.email}?subject=Opportunity%20Inquiry%20-%20${encodeURIComponent(profile.name)}`}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white font-medium text-sm transition-all"
              >
                <span>{t.hero.directInquiry}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right Column Bento: Portrait with Real Photo & Telemetry Card (col-span-12 lg:col-span-4) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-5 sm:gap-6">
            
            {/* Visual Portrait Card with Real Profile Picture and Fallback */}
            <div className="bento-card p-6 flex items-center gap-4 relative overflow-hidden group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-xl shrink-0 group-hover:scale-105 transition-transform bg-slate-100 dark:bg-slate-900 relative">
                <img
                  src={profile.portraitUrl || '/ismail.png'}
                  alt={profile.name}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== '/ismail.png') {
                      target.src = '/ismail.png';
                    }
                  }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-slate-900 dark:text-white text-base">
                  {profile.name}
                </div>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-mono font-medium">
                  {profile.headline}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {profile.location}
                </div>
              </div>
            </div>

            {/* Engineering Metrics Card */}
            <div className="bento-card p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Activity className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                    <span>{t.hero.telemetryTitle}</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {t.hero.activeStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4">
                  {profile.stats.map((stat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="text-2xl sm:text-3xl font-mono font-bold text-slate-900 dark:text-white tracking-tight">
                        {stat.value}
                      </div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Competencies Footer */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>{language === 'fr' ? 'Spécialisation' : 'Focus'}</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  Multi-Agent &bull; Big Data &bull; MLOps
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
