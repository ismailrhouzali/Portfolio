import React, { useState } from 'react';
import { useAdminAuth } from './context/AdminAuthContext';
import { adminApi } from './api';
import { useToast } from '../components/useToast';
import { DashboardModule } from './modules/DashboardModule';
import { ProfileModule } from './modules/ProfileModule';
import { ProjectsModule } from './modules/ProjectsModule';
import { EvidenceModule } from './modules/EvidenceModule';
import { SkillsModule } from './modules/SkillsModule';
import { ExperienceModule } from './modules/ExperienceModule';
import { EducationModule } from './modules/EducationModule';
import { CertificationsModule } from './modules/CertificationsModule';
import { CvModule } from './modules/CvModule';
import { SocialContactModule } from './modules/SocialContactModule';
import { SectionOrderModule } from './modules/SectionOrderModule';
import { ThemeSettingsModule } from './modules/ThemeSettingsModule';
import { BackupRestoreModule } from './modules/BackupRestoreModule';
import { 
  LayoutDashboard, 
  User, 
  FolderGit2, 
  HardDrive, 
  Layers, 
  Briefcase, 
  GraduationCap, 
  Award, 
  FileText, 
  Globe, 
  Sliders, 
  Palette, 
  Database, 
  LogOut, 
  ExternalLink, 
  Key, 
  Menu, 
  X 
} from 'lucide-react';

interface AdminLayoutProps {
  onReturnToSite: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onReturnToSite }) => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState<boolean>(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const { username, logout } = useAdminAuth();
  const { showToast } = useToast();

  const navigation = [
    { id: 'dashboard', label: '1. Dashboard Overview', icon: LayoutDashboard },
    { id: 'profile', label: '2. Profile & Bio', icon: User },
    { id: 'projects', label: '3. Projects & Case Studies', icon: FolderGit2 },
    { id: 'evidence', label: '4. Media & Evidence', icon: HardDrive },
    { id: 'skills', label: '5. Skills & Categories', icon: Layers },
    { id: 'experience', label: '6. Professional Experience', icon: Briefcase },
    { id: 'education', label: '7. Academic Education', icon: GraduationCap },
    { id: 'certifications', label: '8. Certifications', icon: Award },
    { id: 'cv', label: '9. CV Document', icon: FileText },
    { id: 'social', label: '10. Social & Contacts', icon: Globe },
    { id: 'sections', label: '11. Section Ordering', icon: Sliders },
    { id: 'theme', label: '12. Theme & Appearance', icon: Palette },
    { id: 'backup', label: '13. Backup & Recovery', icon: Database },
  ];

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      showToast('Password must be at least 8 characters');
      return;
    }

    setIsChangingPassword(true);
    try {
      await adminApi.changePassword({
        current_password: currentPassword,
        new_password: newPassword
      });
      showToast('Password changed successfully!');
      setPasswordModalOpen(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      showToast(err.message || 'Password change failed');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardModule onNavigateTab={(t) => setActiveTab(t)} onOpenProjectCreate={() => setActiveTab('projects')} />;
      case 'profile':
        return <ProfileModule />;
      case 'projects':
        return <ProjectsModule />;
      case 'evidence':
        return <EvidenceModule />;
      case 'skills':
        return <SkillsModule />;
      case 'experience':
        return <ExperienceModule />;
      case 'education':
        return <EducationModule />;
      case 'certifications':
        return <CertificationsModule />;
      case 'cv':
        return <CvModule />;
      case 'social':
        return <SocialContactModule />;
      case 'sections':
        return <SectionOrderModule />;
      case 'theme':
        return <ThemeSettingsModule />;
      case 'backup':
        return <BackupRestoreModule />;
      default:
        return <DashboardModule onNavigateTab={(t) => setActiveTab(t)} onOpenProjectCreate={() => setActiveTab('projects')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row relative selection:bg-blue-600/30 selection:text-blue-300">
      {/* Background blueprint grid */}
      <div className="fixed inset-0 bg-blueprint radial-mask pointer-events-none opacity-25 z-0" />

      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-col justify-between border-r border-white/10 bg-slate-900/90 backdrop-blur-xl relative z-20 shrink-0 h-screen sticky top-0">
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Brand header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-mono text-xs font-bold">
                IR
              </div>
              <div>
                <h1 className="text-sm font-bold text-white font-sans tracking-tight">Admin Console</h1>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  SQLite Connected
                </span>
              </div>
            </div>
          </div>

          {/* Module Nav Links */}
          <nav className="p-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User footbar */}
        <div className="p-4 border-t border-white/10 bg-slate-950/40 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
            <span className="truncate">User: <strong className="text-white">{username}</strong></span>
            <button
              type="button"
              onClick={() => setPasswordModalOpen(true)}
              className="text-slate-400 hover:text-blue-400 p-1 rounded hover:bg-white/5 transition-colors"
              title="Change Password"
            >
              <Key className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onReturnToSite}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
              <span>Public</span>
            </button>

            <button
              type="button"
              onClick={logout}
              className="px-2.5 py-1.5 rounded-lg bg-red-600/10 hover:bg-red-600/20 text-red-400 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Topbar */}
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-white/10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="font-bold text-sm text-white">Portfolio Admin</span>
        </div>
        <button
          type="button"
          onClick={onReturnToSite}
          className="text-xs font-mono text-blue-400 flex items-center gap-1"
        >
          <span>Live Site</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-950/95 p-6 pt-16 overflow-y-auto space-y-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-4 right-4 p-2 text-slate-400"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="space-y-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-mono text-xs flex items-center gap-3 ${
                  activeTab === item.id ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex justify-between">
            <button type="button" onClick={() => setPasswordModalOpen(true)} className="text-xs font-mono text-slate-400">
              Change Password
            </button>
            <button type="button" onClick={logout} className="text-xs font-mono text-red-400">
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1 relative z-10 p-4 sm:p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {renderActiveModule()}
        </div>
      </main>

      {/* Change Password Modal */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleChangePassword}
            className="w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 space-y-4 text-left"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Key className="w-4 h-4 text-blue-400" />
                <span>Change Admin Password</span>
              </h3>
              <button type="button" onClick={() => setPasswordModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">New Password (min 8 chars)</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button type="button" onClick={() => setPasswordModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white">
                Cancel
              </button>
              <button
                type="submit"
                disabled={isChangingPassword}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold"
              >
                {isChangingPassword ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
