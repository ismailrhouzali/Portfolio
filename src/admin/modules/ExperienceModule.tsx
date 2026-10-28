import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  Briefcase, 
  PlusCircle, 
  Edit3, 
  Trash2, 
  Calendar, 
  CheckCircle2, 
  Upload,
  X 
} from 'lucide-react';
import { InstitutionLogo } from '../../components/InstitutionLogos';

export const ExperienceModule: React.FC = () => {
  const [experiences, setExperiences] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<any | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadExperiences();
  }, []);

  const loadExperiences = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getExperiences();
      setExperiences(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load experiences');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingExp({
      role: '',
      company: '',
      organization_type: '',
      location: 'Rabat, Morocco',
      period: '2026',
      is_current: false,
      summary: '',
      key_contributions: [''],
      technologies: ['Python', 'FastAPI'],
      logo_url: '',
      sort_order: experiences.length
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingExp(JSON.parse(JSON.stringify(item)));
    setModalOpen(true);
  };

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !editingExp) return;
    const file = e.target.files[0];
    try {
      const res = await adminApi.uploadMedia(file);
      setEditingExp({ ...editingExp, logo_url: res.url });
      showToast(`Company logo uploaded: ${res.filename}`);
    } catch (err: any) {
      showToast(err.message || 'Logo upload failed');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp) return;

    const cleaned = {
      ...editingExp,
      key_contributions: (editingExp.key_contributions || []).filter((c: string) => c.trim()),
      technologies: Array.isArray(editingExp.technologies)
        ? editingExp.technologies
        : (editingExp.technologies || '').split(',').map((t: string) => t.trim()).filter(Boolean)
    };

    try {
      if (cleaned.id) {
        await adminApi.updateExperience(cleaned.id, cleaned);
        showToast('Experience updated successfully');
      } else {
        await adminApi.createExperience(cleaned);
        showToast('Experience entry created');
      }
      setModalOpen(false);
      setEditingExp(null);
      loadExperiences();
    } catch (err: any) {
      showToast(err.message || 'Failed to save experience');
    }
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await adminApi.deleteExperience(itemToDelete.id);
      showToast('Experience deleted');
      setDeleteModalOpen(false);
      setItemToDelete(null);
      loadExperiences();
    } catch (err: any) {
      showToast(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-400" />
            Professional Experience Manager
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Industry roles, public broadcaster internships (SNRT DISI), and verified engineering milestones.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading experience timeline...</div>
      ) : experiences.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
          No experience records in SQLite.
        </div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-blue-500/30 transition-all space-y-4 shadow-xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/5 pb-3">
                <div className="flex items-start gap-3">
                  <InstitutionLogo 
                    name={exp.company} 
                    logoUrl={exp.logo_url || exp.logoUrl} 
                    className="w-10 h-10 rounded-xl"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white font-sans">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mt-1">
                      <span className="text-blue-400 font-semibold">{exp.company}</span>
                      <span>&bull;</span>
                      <span>{exp.organization_type || exp.organizationType}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(exp)}
                    className="p-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 transition-colors cursor-pointer"
                    title="Edit"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setItemToDelete(exp);
                      setDeleteModalOpen(true);
                    }}
                    className="p-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-400 transition-colors cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">{exp.summary}</p>

              {/* Contributions */}
              {exp.key_contributions && exp.key_contributions.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {exp.key_contributions.map((c: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Technologies */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {exp.technologies.map((t: string) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-950 border border-white/10 text-[11px] font-mono text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {modalOpen && editingExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleSave}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-white/10 p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingExp.id ? 'Edit Professional Role' : 'Add Professional Experience'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Role / Title</label>
                <input
                  type="text"
                  value={editingExp.role}
                  onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                  placeholder="e.g. Data & AI Engineer Intern (PFE)"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Company / Organization</label>
                <input
                  type="text"
                  value={editingExp.company}
                  onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                  placeholder="e.g. SNRT"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Department / Sector</label>
                <input
                  type="text"
                  value={editingExp.organization_type || editingExp.organizationType || ''}
                  onChange={(e) => setEditingExp({ ...editingExp, organization_type: e.target.value, organizationType: e.target.value })}
                  placeholder="DISI Department"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Period</label>
                <input
                  type="text"
                  value={editingExp.period}
                  onChange={(e) => setEditingExp({ ...editingExp, period: e.target.value })}
                  placeholder="April 2026 – Oct 2026"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Location</label>
                <input
                  type="text"
                  value={editingExp.location}
                  onChange={(e) => setEditingExp({ ...editingExp, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Summary Description</label>
              <textarea
                rows={3}
                value={editingExp.summary}
                onChange={(e) => setEditingExp({ ...editingExp, summary: e.target.value })}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs leading-relaxed"
              />
            </div>

            {/* Key Contributions */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-300 uppercase flex items-center justify-between">
                <span>Key Contributions &amp; Achievements</span>
                <button
                  type="button"
                  onClick={() => setEditingExp({ ...editingExp, key_contributions: [...(editingExp.key_contributions || []), ''] })}
                  className="text-[11px] text-blue-400 hover:underline"
                >
                  + Add Bullet
                </button>
              </label>
              {(editingExp.key_contributions || []).map((b: string, i: number) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={b}
                    onChange={(e) => {
                      const copy = [...editingExp.key_contributions];
                      copy[i] = e.target.value;
                      setEditingExp({ ...editingExp, key_contributions: copy });
                    }}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const copy = editingExp.key_contributions.filter((_: any, idx: number) => idx !== i);
                      setEditingExp({ ...editingExp, key_contributions: copy });
                    }}
                    className="text-slate-500 hover:text-red-400"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Technologies Used (comma-separated)</label>
              <input
                type="text"
                value={Array.isArray(editingExp.technologies) ? editingExp.technologies.join(', ') : editingExp.technologies || ''}
                onChange={(e) => setEditingExp({ ...editingExp, technologies: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            {/* Company / Institution Logo */}
            <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
              <label className="text-xs font-mono text-slate-300 uppercase block">Company / Institution Logo</label>
              <div className="flex items-center gap-3">
                <InstitutionLogo 
                  name={editingExp.company || 'Company'} 
                  logoUrl={editingExp.logo_url || editingExp.logoUrl} 
                  className="w-12 h-12 rounded-xl"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Logo Image</span>
                  <input type="file" accept="image/*" onChange={handleUploadLogo} className="hidden" />
                </label>
                <input
                  type="text"
                  value={editingExp.logo_url || editingExp.logoUrl || ''}
                  onChange={(e) => setEditingExp({ ...editingExp, logo_url: e.target.value, logoUrl: e.target.value })}
                  placeholder="or paste image URL / upload path"
                  className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-white font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold">
                Save Experience
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Experience Entry"
        message={`Are you sure you want to delete role "${itemToDelete?.role}" at ${itemToDelete?.company}?`}
        confirmLabel="Confirm Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setItemToDelete(null);
        }}
      />
    </div>
  );
};
