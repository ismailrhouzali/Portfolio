import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Search, 
  ArrowUpRight, 
  Sparkles,
  Layers,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Award,
  Mail
} from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Minimalist, well-ordered engineering navigation
  const navLinks = [
    { label: t.nav.about, href: '#about', icon: Sparkles },
    { label: t.nav.projects, href: '#projects', icon: FolderGit2 },
    { label: t.nav.skills, href: '#skills', icon: Layers },
    { label: t.nav.experience, href: '#experience', icon: Briefcase },
    { label: t.nav.education, href: '#education', icon: GraduationCap },
    { label: t.nav.certifications, href: '#certifications', icon: Award },
    { label: t.nav.contact, href: '#contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'education', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-4 pt-3 sm:pt-5 pointer-events-none transition-all duration-300">
      <div 
        className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 px-3.5 sm:px-5 py-2 rounded-full border transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 dark:bg-[#0c101a]/85 border-slate-200/90 dark:border-white/10 shadow-lg dark:shadow-2xl backdrop-blur-xl' 
            : 'bg-white/85 dark:bg-[#0c101a]/70 border-slate-200/80 dark:border-white/10 backdrop-blur-lg shadow-sm dark:shadow-lg'
        }`}
      >
        {/* Profile Monogram Brand */}
        <a 
          href="#hero" 
          className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
        >
          <div className="w-8 h-8 rounded-full bg-blue-600/15 dark:bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-mono text-xs font-bold tracking-wider group-hover:scale-105 group-hover:bg-blue-600/30 transition-all">
            IR
          </div>
          <span className="hidden sm:inline-block font-mono text-xs font-semibold tracking-wider text-slate-900 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            ISMAIL<span className="text-blue-600 dark:text-blue-500">.DEV</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-0.5 text-xs font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600/10 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 border border-blue-500/30 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher Pill [FR | EN] */}
          <div className="inline-flex items-center rounded-full p-0.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[11px] font-mono shadow-2xs">
            <button
              onClick={() => setLanguage('fr')}
              className={`px-2.5 py-1 rounded-full transition-all cursor-pointer font-bold ${
                language === 'fr'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Version Française"
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full transition-all cursor-pointer font-bold ${
                language === 'en'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="English Version"
            >
              EN
            </button>
          </div>

          {/* Bilingual CV Downloads */}
          <div className="hidden lg:inline-flex items-center rounded-full p-0.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[11px] font-mono">
            <a
              href="/cv/cv-ismail-rhouzali-fr.pdf"
              target="_blank"
              rel="noreferrer"
              download="CV-Ismail-Rhouzali-FR.pdf"
              className="px-2 py-1 rounded-full text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-white/10 font-semibold transition-all"
              title="Télécharger le CV en Français"
            >
              CV (FR)
            </a>
            <span className="w-px h-3 bg-slate-300 dark:bg-white/20" />
            <a
              href="/cv/cv-ismail-rhouzali-en.pdf"
              target="_blank"
              rel="noreferrer"
              download="CV-Ismail-Rhouzali-EN.pdf"
              className="px-2 py-1 rounded-full text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-white/10 font-semibold transition-all"
              title="Download CV in English"
            >
              CV (EN)
            </a>
          </div>

          {/* Quick Command Palette Button */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-mono transition-all cursor-pointer"
            title={t.nav.quickSearch}
            aria-label="Open command palette"
          >
            <Search className="w-3.5 h-3.5 text-blue-500" />
            <span className="hidden sm:inline text-[11px] text-slate-500 dark:text-slate-400">Ctrl+K</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-700" />
            )}
          </button>

          {/* Contact CTA */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>{t.nav.contact}</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-1.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden pointer-events-auto fixed top-16 left-3 right-3 z-50 p-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 backdrop-blur-2xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-2 font-medium text-sm">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                  <span>{link.label}</span>
                </a>
              );
            })}

            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
              <div className="flex gap-2">
                <a
                  href="/cv/cv-ismail-rhouzali-fr.pdf"
                  target="_blank"
                  download
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300"
                >
                  CV (FR)
                </a>
                <a
                  href="/cv/cv-ismail-rhouzali-en.pdf"
                  target="_blank"
                  download
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300"
                >
                  CV (EN)
                </a>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium"
              >
                <span>{t.nav.contact}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
