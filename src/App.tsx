import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { usePortfolioData } from './context/usePortfolioData';
import { AdminAuthProvider, useAdminAuth } from './admin/context/AdminAuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';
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
import { ProjectDetailPage } from './components/ProjectDetailPage';

function AdminView({ onReturn }: { onReturn: () => void }) {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-mono">Verifying local session...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onReturnToSite={onReturn} />;
  }

  return <AdminLayout onReturnToSite={onReturn} />;
}

export function AppContent() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || '');
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const { sections } = usePortfolioData();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '');
      setCurrentPath(window.location.pathname || '/');
    };
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setCurrentHash(window.location.hash || '');
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleReturnToSite = () => {
    if (window.location.pathname.startsWith('/admin')) {
      window.history.pushState(null, '', '/');
      setCurrentPath('/');
    }
    window.location.hash = '#/';
    setCurrentHash('#/');
  };

  // 1. Check for Admin Panel route: /admin or #/admin
  const isAdminRoute = currentPath.startsWith('/admin') || currentHash.startsWith('#/admin');
  if (isAdminRoute) {
    return <AdminView onReturn={handleReturnToSite} />;
  }

  // 2. Check if hash points to a specific project case study: #/project/:slug
  const isProjectDetail = currentHash.startsWith('#/project/');
  const projectSlug = isProjectDetail ? currentHash.replace('#/project/', '').split('?')[0] : null;

  if (isProjectDetail && projectSlug) {
    return (
      <div className="min-h-screen bg-primary text-primary relative selection:bg-blue-600/30 selection:text-blue-300">
        <ProjectDetailPage
          slug={projectSlug}
          onNavigateHome={() => {
            window.location.hash = '#projects';
          }}
          onNavigateProject={(nextSlug) => {
            window.location.hash = `#/project/${nextSlug}`;
          }}
        />

        {/* Global Keyboard Command Palette (Ctrl + K) accessible from Case Study */}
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
    experience: <ExperienceSection key="experience" />,
    education: <EducationSection key="education" />,
    projects: <ProjectsBento key="projects" />,
    skills: <TechStackBento key="skills" />,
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

      {/* Dynamic Main Content Sections */}
      <main className="relative z-10 flex flex-col space-y-4">
        {activeSections.length > 0 ? (
          activeSections.map((sec) => sectionComponentMap[sec.section_id])
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <ExperienceSection />
            <EducationSection />
            <ProjectsBento />
            <TechStackBento />
            <CertificationsAchievementsBento />
            <LifeAlbumSection />
            <BlogSection />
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
      <AdminAuthProvider>
        <LanguageProvider>
          <ThemeProvider>
            <ToastProvider>
              <AppContent />
            </ToastProvider>
          </ThemeProvider>
        </LanguageProvider>
      </AdminAuthProvider>
    </PortfolioDataProvider>
  );
}
