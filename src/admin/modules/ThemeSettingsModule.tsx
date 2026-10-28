import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { 
  Palette, 
  Sun, 
  Moon, 
  Save, 
  Grid 
} from 'lucide-react';

export const ThemeSettingsModule: React.FC = () => {
  const [theme, setTheme] = useState<any>({
    default_theme: 'dark',
    accent_color: 'blue',
    font_family: 'sans',
    show_grid_blueprint: true
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getTheme();
      setTheme({
        ...res,
        show_grid_blueprint: !!res.show_grid_blueprint
      });
    } catch (err: any) {
      showToast(err.message || 'Failed to load theme settings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await adminApi.updateTheme(theme);
      showToast('Theme settings saved to SQLite!');
    } catch (err: any) {
      showToast(err.message || 'Failed to save theme settings');
    } finally {
      setIsSaving(false);
    }
  };

  const colors = [
    { id: 'blue', name: 'Cyber Blue', hex: '#3b82f6', border: 'border-blue-500' },
    { id: 'indigo', name: 'Deep Indigo', hex: '#6366f1', border: 'border-indigo-500' },
    { id: 'emerald', name: 'Terminal Emerald', hex: '#10b981', border: 'border-emerald-500' },
    { id: 'cyan', name: 'Electric Cyan', hex: '#06b6d4', border: 'border-cyan-500' },
    { id: 'amber', name: 'Golden Amber', hex: '#f59e0b', border: 'border-amber-500' },
  ];

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-3xl animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Palette className="w-5 h-5 text-amber-400" />
            Theme &amp; Visual Appearance
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Configure system color palette, default theme mode, and subtle background architectural accents.
          </p>
        </div>
        <button
          type="submit"
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Appearance'}</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading theme settings...</div>
      ) : (
        <div className="space-y-6">
          {/* Default Theme Mode */}
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-3">
            <span className="text-xs font-mono text-slate-300 uppercase tracking-wide block">
              Default Theme Mode
            </span>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setTheme({ ...theme, default_theme: 'dark' })}
                className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  theme.default_theme === 'dark'
                    ? 'bg-slate-950 border-blue-500 ring-2 ring-blue-500/30'
                    : 'bg-slate-950/40 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-slate-900 text-blue-400">
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-sans">Dark Mode (Default)</div>
                  <div className="text-xs font-mono text-slate-400">Deep blueprint slate with high contrast</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTheme({ ...theme, default_theme: 'light' })}
                className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  theme.default_theme === 'light'
                    ? 'bg-slate-950 border-blue-500 ring-2 ring-blue-500/30'
                    : 'bg-slate-950/40 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-slate-900 text-amber-400">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-sans">Light Mode</div>
                  <div className="text-xs font-mono text-slate-400">Clean engineering paper aesthetic</div>
                </div>
              </button>
            </div>
          </div>

          {/* Accent Color Palette */}
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-3">
            <span className="text-xs font-mono text-slate-300 uppercase tracking-wide block">
              Primary Cyber Accent Palette
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setTheme({ ...theme, accent_color: c.id })}
                  className={`p-3.5 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                    theme.accent_color === c.id
                      ? `bg-slate-950 ${c.border} ring-2 ring-white/20`
                      : 'bg-slate-950/40 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full" style={{ backgroundColor: c.hex }} />
                  <div className="text-xs font-bold text-white font-sans">{c.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Blueprint Grid Overlay Toggle */}
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <Grid className="w-4 h-4 text-blue-400" />
                Architectural Blueprint Background Grid
              </span>
              <p className="text-xs text-slate-400 font-mono">
                Render subtle 40px engineering grid with radial focus vignette on portfolio sections.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={theme.show_grid_blueprint}
                onChange={(e) => setTheme({ ...theme, show_grid_blueprint: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      )}
    </form>
  );
};
