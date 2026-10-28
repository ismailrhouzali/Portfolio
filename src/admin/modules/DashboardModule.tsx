import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { 
  FolderGit2, 
  Layers, 
  Briefcase, 
  Mail, 
  HardDrive, 
  PlusCircle, 
  Download, 
  ExternalLink,
  ArrowRight
} from 'lucide-react';

interface DashboardProps {
  onNavigateTab: (tabId: string) => void;
  onOpenProjectCreate: () => void;
}

export const DashboardModule: React.FC<DashboardProps> = ({ onNavigateTab, onOpenProjectCreate }) => {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getDashboardStats();
      setData(res);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !data) {
    return (
      <div className="p-8 text-center text-slate-400 font-mono text-sm">
        Loading system telemetry...
      </div>
    );
  }

  const { stats, recent_projects, recent_inquiries } = data;

  const statCards = [
    {
      label: 'Portfolio Projects',
      value: `${stats.published_projects} / ${stats.total_projects}`,
      sub: `${stats.published_projects} Published Live`,
      icon: FolderGit2,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
      tab: 'projects'
    },
    {
      label: 'Technical Skills',
      value: stats.total_skills,
      sub: 'Categorized by Domain',
      icon: Layers,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10 border-indigo-500/20',
      tab: 'skills'
    },
    {
      label: 'Experience & Education',
      value: stats.total_experiences + stats.total_certifications,
      sub: `${stats.total_experiences} Roles &bull; ${stats.total_certifications} Credentials`,
      icon: Briefcase,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
      tab: 'experience'
    },
    {
      label: 'Contact Inquiries',
      value: stats.total_inquiries,
      sub: `${stats.unread_inquiries} Unread Messages`,
      icon: Mail,
      color: stats.unread_inquiries > 0 ? 'text-amber-400' : 'text-slate-400',
      bg: stats.unread_inquiries > 0 ? 'bg-amber-500/10 border-amber-500/30' : 'bg-slate-800/40 border-white/10',
      tab: 'social'
    },
    {
      label: 'Media Storage',
      value: `${stats.media_disk_usage_mb} MB`,
      sub: `${stats.total_media_files} Uploaded Files`,
      icon: HardDrive,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
      tab: 'evidence'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 border border-blue-500/20 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            FastAPI Backend &bull; SQLite Storage Connected
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-sans">
            Content Administration Center
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-xl">
            Real-time management for Ismail Rhouzali&apos;s AI &amp; Data Engineering Portfolio. All changes persist immediately in SQLite.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenProjectCreate}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Project</span>
          </button>
          <a
            href={adminApi.getBackupDownloadUrl()}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 font-mono text-xs font-medium flex items-center gap-2 transition-all"
            title="Download full SQLite and Media backup"
          >
            <Download className="w-4 h-4" />
            <span>Export Backup</span>
          </a>
          <a
            href="#/"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-400 border border-blue-500/30 font-mono text-xs font-medium flex items-center gap-2 transition-all"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={i}
              onClick={() => onNavigateTab(c.tab)}
              className={`p-5 rounded-2xl border ${c.bg} hover:border-blue-500/40 transition-all cursor-pointer group flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {c.label}
                </span>
                <Icon className={`w-4 h-4 ${c.color}`} />
              </div>
              <div className="my-3">
                <div className="text-2xl font-bold font-mono text-white tracking-tight">
                  {c.value}
                </div>
                <div className="text-[11px] font-mono text-slate-400 mt-1" dangerouslySetInnerHTML={{ __html: c.sub }} />
              </div>
              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500 group-hover:text-blue-400 transition-colors">
                <span>Manage</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Two-Column Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-blue-400" />
              Recent Projects In SQLite
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-mono text-blue-400 hover:underline"
            >
              View All &rarr;
            </button>
          </div>

          <div className="space-y-2.5">
            {recent_projects.map((p: any) => (
              <div
                key={p.id}
                className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 hover:border-white/20 transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white font-sans">
                    {p.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 mt-1">
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      {p.category}
                    </span>
                    <span>&bull;</span>
                    <span className="text-slate-500">{p.status}</span>
                  </div>
                </div>
                <a
                  href={`#/project/${p.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  title="Open Project Case Study"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              Recent Contact Messages
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('social')}
              className="text-xs font-mono text-blue-400 hover:underline"
            >
              View Inbox &rarr;
            </button>
          </div>

          {recent_inquiries.length === 0 ? (
            <div className="p-6 text-center text-xs font-mono text-slate-500">
              No inquiries received yet. Visitors can message you from the public contact section.
            </div>
          ) : (
            <div className="space-y-2.5">
              {recent_inquiries.map((inq: any) => (
                <div
                  key={inq.id}
                  className={`p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                    inq.is_read ? 'bg-slate-950/40 border-white/5 opacity-70' : 'bg-amber-950/10 border-amber-500/20'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white font-sans">{inq.name}</span>
                      <span className="text-[10px] font-mono text-slate-500">&lt;{inq.email}&gt;</span>
                    </div>
                    <div className="text-xs text-slate-300 font-medium">{inq.subject}</div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {inq.created_at.slice(0, 10)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
