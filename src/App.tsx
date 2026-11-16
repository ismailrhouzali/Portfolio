import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { usePortfolioData } from './context/usePortfolioData';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { ProjectsBento } from './components/ProjectsBento';
import { TechStackBento } from './components/TechStackBento';
import { CertificationsAchievementsBento } from './components/CertificationsAchievementsBento';
import { LifeAlbumSection } from './components/LifeAlbumSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminAuthProvider } from './admin/context/AdminAuthContext';

// Lazy-load heavier routes to ensure instant initial homepage load and eliminate latency
const ProjectDetailPage = lazy(() => import('./components/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })));
const AdminLayout = lazy(() => import('./admin/AdminLayout').then(m => ({ default: m.AdminLayout })));

export function AppContent() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || '');
  const { sections } = usePortfolioData();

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

  // 1. Check if hash points to local admin console: #admin or #/admin
  const isAdmin = currentHash === '#admin' || currentHash.startsWith('#/admin');
  if (isAdmin) {
    return (
      <AdminAuthProvider>
        <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 font-mono text-xs">Loading Admin Console...</div>}>
          <AdminLayout onReturnToSite={() => { window.location.hash = ''; }} />
        </Suspense>
      </AdminAuthProvider>
    );
  }

  // 2. Check if hash points to a specific project case study: #/projects/:slug or #/project/:slug
  let projectSlug: string | null = null;
  if (currentHash.startsWith('#/projects/')) {
    projectSlug = currentHash.replace('#/projects/', '').split('?')[0];
  } else if (currentHash.startsWith('#/project/')) {
    projectSlug = currentHash.replace('#/project/', '').split('?')[0];
  }

  if (projectSlug && projectSlug.trim().length > 0) {
    return (
      <div className="min-h-screen bg-primary text-primary relative selection:bg-blue-600/30 selection:text-blue-300">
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

  // Section component registry for dynamic ordering and visibility
  const sectionComponentMap: Record<string, React.ReactNode> = {
    hero: <HeroSection key="hero" />,
    about: <AboutSection key="about" />,
    projects: <ProjectsBento key="projects" />,
    skills: <TechStackBento key="skills" />,
    experience: <ExperienceSection key="experience" />,
    education: <EducationSection key="education" />,
    certifications: <CertificationsAchievementsBento key="certifications" />,
    life: <LifeAlbumSection key="life" />,
    blog: <BlogSection key="blog" />,
    contact: <ContactSection key="contact" />,
  };

  // Sort sections by sort_order and filter visible
  const activeSections = [...sections]
    .sort((a, b) => a.sort_order - b.sort_order)
    .filter((s) => s.is_visible && sectionComponentMap[s.section_id]);

  return (
    <div className="min-h-screen bg-primary text-primary relative selection:bg-blue-600/30 selection:text-blue-300">
      {/* Background blueprint grid with radial mask */}
      <div className="fixed inset-0 bg-blueprint radial-mask pointer-events-none opacity-40 z-0" />

      {/* Floating navigation bar */}
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Keyboard Command Palette (Ctrl + K) */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
      />

      {/* Dynamic Main Content Sections - Strictly Minimalist and Well-Ordered */}
      <main className="relative z-10 flex flex-col space-y-4">
        {activeSections.length > 0 ? (
          activeSections.map((sec) => sectionComponentMap[sec.section_id])
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <ProjectsBento />
            <TechStackBento />
            <ExperienceSection />
            <EducationSection />
            <CertificationsAchievementsBento />
            <ContactSection />
          </>
        )}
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
