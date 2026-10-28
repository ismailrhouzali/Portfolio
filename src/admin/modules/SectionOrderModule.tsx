import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { 
  Sliders, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  EyeOff, 
  Save 
} from 'lucide-react';

export const SectionOrderModule: React.FC = () => {
  const [sections, setSections] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    loadSections();
  }, []);

  const loadSections = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getSections();
      setSections(res.sort((a: any, b: any) => a.sort_order - b.sort_order));
    } catch (err: any) {
      showToast(err.message || 'Failed to load section settings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= sections.length) return;

    const copy = [...sections];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;

    // Re-assign sort_order
    const updated = copy.map((sec, idx) => ({ ...sec, sort_order: idx + 1 }));
    setSections(updated);
  };

  const handleToggleVisible = (index: number) => {
    const copy = [...sections];
    copy[index].is_visible = !copy[index].is_visible;
    setSections(copy);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await adminApi.updateSections(sections);
      showToast('Section order and visibility saved to SQLite!');
    } catch (err: any) {
      showToast(err.message || 'Failed to save section settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-400" />
            Section Visibility &amp; Flow Ordering
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Reorder the vertical narrative of the portfolio and toggle section visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Layout Order'}</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading section configuration...</div>
      ) : (
        <div className="space-y-3">
          {sections.map((sec, idx) => (
            <div
              key={sec.section_id}
              className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                sec.is_visible
                  ? 'bg-slate-900/80 border-white/10 shadow-md'
                  : 'bg-slate-950/40 border-white/5 opacity-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-800 border border-white/10 text-slate-300 font-mono text-xs flex items-center justify-center font-bold">
                  #{idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white font-sans">{sec.title}</h3>
                  <span className="text-[11px] font-mono text-blue-400">id: {sec.section_id}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleVisible(idx)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                    sec.is_visible
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-slate-800 text-slate-400 border border-white/10'
                  }`}
                >
                  {sec.is_visible ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>

                <div className="flex items-center rounded-xl bg-slate-800 border border-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                    title="Move section up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 'down')}
                    disabled={idx === sections.length - 1}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
                    title="Move section down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
