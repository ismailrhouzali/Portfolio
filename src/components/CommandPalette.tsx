import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Search, 
  Terminal, 
  FolderGit2, 
  Layers, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Copy, 
  Sun, 
  Moon, 
  ExternalLink, 
  X,
  FileCode,
  Sparkles,
  Key
} from 'lucide-react';
import { projects, personalProfile } from '../data/portfolioData';
import { useTheme } from '../context/useTheme';
import { useToast } from './useToast';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (projectId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject: _onSelectProject,
}) => {
  const [query, setQuery] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) handleClose();
      } else if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.summary.toLowerCase().includes(query.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const navigationItems = [
    { label: 'Hero / Overview', href: '#hero', icon: Terminal, section: 'Overview' },
    { label: 'About Ismail', href: '#about', icon: Sparkles, section: 'About' },
    { label: 'Featured Projects', href: '#projects', icon: FolderGit2, section: 'Projects' },
    { label: 'Technical Stack & Pillars', href: '#skills', icon: Layers, section: 'Skills' },
    { label: 'Experience & Background', href: '#experience', icon: Briefcase, section: 'Timeline' },
    { label: 'Academic Foundation', href: '#education', icon: GraduationCap, section: 'Education' },
    { label: 'Certifications & Accreditations', href: '#certifications', icon: GraduationCap, section: 'Credentials' },
    { label: 'Contact & Inquiry', href: '#contact', icon: Mail, section: 'Contact' },
  ].filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalProfile.email);
    showToast('Email copied: ' + personalProfile.email);
    handleClose();
  };

  const navigateTo = (href: string) => {
    handleClose();
    if (href.startsWith('#/')) {
      window.location.hash = href;
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = href;
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-2xl overflow-hidden backdrop-blur-xl animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950/40">
          <Search className="w-5 h-5 text-blue-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, stack, navigation, or actions..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            autoFocus
          />
          <button
            onClick={handleClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-4 font-sans">
          {/* Quick Actions */}
          <div>
            <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
              Quick Actions
            </div>
            <div className="mt-1 space-y-1">
              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-blue-600/20 hover:text-blue-600 dark:hover:text-blue-300 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Copy className="w-4 h-4 text-blue-500" />
                  <span>Copy Direct Email</span>
                </div>
                <span className="text-xs font-mono text-slate-400 group-hover:text-blue-500">
                  {personalProfile.email}
                </span>
              </button>

              <button
                onClick={() => {
                  toggleTheme();
                  showToast(`Theme switched to ${theme === 'dark' ? 'Light' : 'Dark'}`);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-blue-600/20 hover:text-blue-600 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-500" />
                  ) : (
                    <Moon className="w-4 h-4 text-indigo-500" />
                  )}
                  <span>Toggle Color Theme</span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Currently {theme.toUpperCase()}
                </span>
              </button>

              <button
                onClick={() => {
                  navigateTo('#projects');
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-blue-600/20 hover:text-blue-600 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <FolderGit2 className="w-4 h-4 text-blue-500" />
                  <span>Explore Engineering Projects</span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  #projects
                </span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  window.location.hash = '#/admin';
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-blue-600/20 hover:text-blue-600 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Key className="w-4 h-4 text-indigo-500" />
                  <span>Open Local Admin Console &amp; Studio</span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  #/admin
                </span>
              </button>

              <a
                href={personalProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-blue-600/20 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                  <span>Open GitHub Profile</span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  @{personalProfile.githubUsername}
                </span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          {navigationItems.length > 0 && (
            <div>
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
                Jump to Section
              </div>
              <div className="mt-1 space-y-1">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      onClick={() => navigateTo(item.href)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-slate-400" />
                        <span>{item.label}</span>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">
                        {item.href}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
                Projects ({filteredProjects.length})
              </div>
              <div className="mt-1 space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onClose();
                      window.location.hash = `#/projects/${project.slug}`;
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-blue-600/20 hover:text-blue-600 dark:hover:text-blue-300 transition-colors text-left group cursor-pointer"
                  >
                    <div className="flex items-start gap-2.5">
                      <FileCode className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-200">
                          {project.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {project.tagline}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 shrink-0 ml-2">
                      {project.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {navigationItems.length === 0 && filteredProjects.length === 0 && (
            <div className="py-8 text-center text-sm text-slate-400 font-mono">
              No matching commands or projects found for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-white/10 border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300">Esc</kbd> to close</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-white/10 border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300">↵</kbd> to select</span>
          </div>
          <span>Ctrl + K</span>
        </div>
      </div>
    </div>
  );
};
