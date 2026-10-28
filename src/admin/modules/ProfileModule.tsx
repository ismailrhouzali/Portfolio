import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { 
  User, 
  Save, 
  Upload, 
  CheckCircle2, 
  MapPin, 
  Mail, 
  Phone
} from 'lucide-react';

export const ProfileModule: React.FC = () => {
  const [profile, setProfile] = useState<any>({
    name: '',
    title: '',
    short_bio: '',
    about_text: '',
    email: '',
    phone: '',
    location: '',
    availability_status: '',
    portrait_url: '',
    resume_url: '',
    github_url: '',
    linkedin_url: '',
    kaggle_url: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getProfile();
      setProfile(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load profile settings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await adminApi.updateProfile(profile);
      showToast('Profile and headline saved to SQLite successfully!');
    } catch (err: any) {
      showToast(err.message || 'Failed to save profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadPortrait = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    try {
      const res = await adminApi.uploadMedia(file);
      setProfile({ ...profile, portrait_url: res.url });
      showToast(`Portrait uploaded: ${res.filename}`);
    } catch (err: any) {
      showToast(err.message || 'Portrait upload failed');
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-slate-400 font-mono text-sm">Loading profile...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-blue-400" />
            Profile &amp; Professional Headline
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Personal bio, headline titles, and direct contact channels stored in SQLite.
          </p>
        </div>
        <button
          type="submit"
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Profile Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide">
            Full Name
          </label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Primary Headline */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide">
            Professional Headline
          </label>
          <input
            type="text"
            value={profile.title}
            onChange={(e) => setProfile({ ...profile, title: e.target.value })}
            required
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            Location
          </label>
          <input
            type="text"
            value={profile.location}
            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Availability Badge */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Availability Badge Text
          </label>
          <input
            type="text"
            value={profile.availability_status}
            onChange={(e) => setProfile({ ...profile, availability_status: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            Direct Email
          </label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-blue-400" />
            Contact Phone
          </label>
          <input
            type="text"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* GitHub URL */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide">
            GitHub URL
          </label>
          <input
            type="url"
            value={profile.github_url}
            onChange={(e) => setProfile({ ...profile, github_url: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* LinkedIn URL */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase tracking-wide">
            LinkedIn URL
          </label>
          <input
            type="url"
            value={profile.linkedin_url}
            onChange={(e) => setProfile({ ...profile, linkedin_url: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Short Bio */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-slate-300 uppercase tracking-wide">
          Elevator Short Bio (Hero Section)
        </label>
        <textarea
          rows={3}
          value={profile.short_bio}
          onChange={(e) => setProfile({ ...profile, short_bio: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* About Section Detailed Text */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-slate-300 uppercase tracking-wide">
          Full Bio &amp; Philosophy (About Section)
        </label>
        <textarea
          rows={5}
          value={profile.about_text}
          onChange={(e) => setProfile({ ...profile, about_text: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Portrait Photo Uploader */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
        <span className="text-xs font-mono text-slate-300 uppercase tracking-wide block">
          Portrait Photo Asset
        </span>
        <div className="flex items-center gap-4">
          {profile.portrait_url ? (
            <img 
              src={profile.portrait_url} 
              alt="Portrait" 
              className="w-16 h-16 rounded-2xl object-cover border border-white/20 bg-slate-950" 
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center text-slate-500 font-mono text-xs">
              No Image
            </div>
          )}
          <div className="space-y-1">
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5 text-blue-400" />
              <span>Upload New Portrait</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleUploadPortrait}
                className="hidden"
              />
            </label>
            <p className="text-[11px] font-mono text-slate-500">
              Accepts PNG, WebP, or JPEG (Max 15MB). Stored safely in data/uploads/.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};
