import { useState, useEffect, Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsBento } from './components/ProjectsBento';
import { TechStackBento } from './components/TechStackBento';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsAchievementsBento } from './components/CertificationsAchievementsBento';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ImmersiveEnvironment } from './components/ImmersiveEnvironment';

// Lazy-load project detail page
const ProjectDetailPage = lazy(() => import('./components/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })));

export function AppContent() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || '');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      setCurrentHash(hash);
      if (hash === '#/projects' || hash === '#projects') {
        const el = document.getElementById('projects');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Check if hash points to a specific project case study: #/projects/:slug or #/project/:slug
  let projectSlug: string | null = null;
  if (currentHash.startsWith('#/projects/')) {
    projectSlug = currentHash.replace('#/projects/', '').split('?')[0];
  } else if (currentHash.startsWith('#/project/')) {
    projectSlug = currentHash.replace('#/project/', '').split('?')[0];
  }

  if (projectSlug && projectSlug.trim().length > 0) {
    return (
      <div className="min-h-screen bg-primary text-primary relative selection:bg-blue-600/30 selection:text-blue-300">
        <ImmersiveEnvironment />
        <Suspense fallback={<div className="min-h-screen bg-primary flex items-center justify-center text-secondary font-mono text-xs">Loading Case Study Hub...</div>}>
          <ProjectDetailPage
            slug={projectSlug}
            onNavigateHome={() => {
              window.location.hash = '#projects';
            }}
            onNavigateProject={(nextSlug) => {
              window.location.hash = `#/project/${nextSlug}`;
            }}
          />
        </Suspense>

        <CommandPalette 
          isOpen={commandPaletteOpen} 
          onClose={() => setCommandPaletteOpen(false)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary text-primary relative selection:bg-blue-600/30 selection:text-blue-300">
      {/* Background blueprint grid with radial mask */}
      <div className="fixed inset-0 bg-blueprint radial-mask pointer-events-none opacity-40 z-0" />
      <ImmersiveEnvironment />

      {/* Floating navigation bar */}
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Keyboard Command Palette (Ctrl + K) */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
      />

      {/* Main Content Sections - Strictly Frozen Order matching CV & Architecture */}
      <main className="relative z-10 flex flex-col space-y-4">
        <HeroSection />
        <AboutSection />
        <ProjectsBento />
        <TechStackBento />
        <ExperienceSection />
        <EducationSection />
        <CertificationsAchievementsBento />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioDataProvider>
      <LanguageProvider>
        <ThemeProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </ThemeProvider>
      </LanguageProvider>
    </PortfolioDataProvider>
  );
}
