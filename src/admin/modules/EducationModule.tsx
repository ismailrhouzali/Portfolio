import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  GraduationCap, 
  PlusCircle, 
  Edit3, 
  Trash2, 
  Calendar, 
  Award, 
  Upload,
  X 
} from 'lucide-react';
import { InstitutionLogo } from '../../components/InstitutionLogos';

export const EducationModule: React.FC = () => {
  const [educationList, setEducationList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<any | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadEducation();
  }, []);

  const loadEducation = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getEducation();
      setEducationList(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load education');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingEdu({
      degree: '',
      institution: 'Faculté des Sciences de Rabat (FSR) — Université Mohammed V',
      location: 'Rabat, Morocco',
      period: '2024 – 2026',
      honors: '',
      description: '',
      coursework: [''],
      logo_url: '',
      sort_order: educationList.length
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingEdu(JSON.parse(JSON.stringify(item)));
    setModalOpen(true);
  };

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !editingEdu) return;
    const file = e.target.files[0];
    try {
      const res = await adminApi.uploadMedia(file);
      setEditingEdu({ ...editingEdu, logo_url: res.url });
      showToast(`Institution logo uploaded: ${res.filename}`);
    } catch (err: any) {
      showToast(err.message || 'Logo upload failed');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu) return;

    const cleaned = {
      ...editingEdu,
      coursework: Array.isArray(editingEdu.coursework)
        ? editingEdu.coursework.filter((c: string) => c.trim())
        : (editingEdu.coursework || '').split(',').map((c: string) => c.trim()).filter(Boolean)
    };

    try {
      if (cleaned.id) {
        await adminApi.updateEducation(cleaned.id, cleaned);
        showToast('Education record updated');
      } else {
        await adminApi.createEducation(cleaned);
        showToast('Education record created');
      }
      setModalOpen(false);
      setEditingEdu(null);
      loadEducation();
    } catch (err: any) {
      showToast(err.message || 'Failed to save education record');
    }
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await adminApi.deleteEducation(itemToDelete.id);
      showToast('Education record deleted');
      setDeleteModalOpen(false);
      setItemToDelete(null);
      loadEducation();
    } catch (err: any) {
      showToast(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            Education &amp; Academic Degrees
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Academic degrees, university institutions, graduation honors, and core coursework.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Degree</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading academic records...</div>
      ) : educationList.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
          No education records in SQLite.
        </div>
      ) : (
        <div className="space-y-4">
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-blue-500/30 transition-all space-y-3 shadow-xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/5 pb-3">
                <div className="flex items-start gap-3">
                  <InstitutionLogo 
                    name={edu.institution} 
                    logoUrl={edu.logo_url || edu.logoUrl} 
                    className="w-10 h-10 rounded-xl"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white font-sans">{edu.degree}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mt-1">
                      <span className="text-blue-400 font-semibold">{edu.institution}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {edu.period}
                      </span>
                      {edu.honors && (
                        <>
                          <span>&bull;</span>
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            {edu.honors}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(edu)}
                    className="p-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 transition-colors cursor-pointer"
                    title="Edit"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setItemToDelete(edu);
                      setDeleteModalOpen(true);
                    }}
                    className="p-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-400 transition-colors cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">{edu.description}</p>

              {/* Coursework Tags */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="pt-2 border-t border-white/5 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Core Coursework:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((c: string) => (
                      <span key={c} className="px-2.5 py-0.5 rounded bg-slate-950 border border-white/10 text-xs font-mono text-slate-300">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {modalOpen && editingEdu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleSave}
            className="w-full max-w-xl rounded-3xl bg-slate-900 border border-white/10 p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingEdu.id ? 'Edit Degree' : 'Add Academic Degree'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Degree Title</label>
              <input
                type="text"
                value={editingEdu.degree}
                onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                placeholder="e.g. Master Science et Ingénierie des Données"
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Institution / University</label>
              <input
                type="text"
                value={editingEdu.institution}
                onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Academic Period</label>
                <input
                  type="text"
                  value={editingEdu.period}
                  onChange={(e) => setEditingEdu({ ...editingEdu, period: e.target.value })}
                  placeholder="2024 – 2026"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Honors / Mention</label>
                <input
                  type="text"
                  value={editingEdu.honors || ''}
                  onChange={(e) => setEditingEdu({ ...editingEdu, honors: e.target.value })}
                  placeholder="e.g. Mention Très Bien"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Curriculum Description</label>
              <textarea
                rows={3}
                value={editingEdu.description}
                onChange={(e) => setEditingEdu({ ...editingEdu, description: e.target.value })}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Coursework (comma-separated)</label>
              <input
                type="text"
                value={Array.isArray(editingEdu.coursework) ? editingEdu.coursework.join(', ') : editingEdu.coursework || ''}
                onChange={(e) => setEditingEdu({ ...editingEdu, coursework: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            {/* Institution Logo */}
            <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
              <label className="text-xs font-mono text-slate-300 uppercase block">Institution Logo / Emblem</label>
              <div className="flex items-center gap-3">
                <InstitutionLogo 
                  name={editingEdu.institution || 'University'} 
                  logoUrl={editingEdu.logo_url || editingEdu.logoUrl} 
                  className="w-12 h-12 rounded-xl"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Logo Image</span>
                  <input type="file" accept="image/*" onChange={handleUploadLogo} className="hidden" />
                </label>
                <input
                  type="text"
                  value={editingEdu.logo_url || editingEdu.logoUrl || ''}
                  onChange={(e) => setEditingEdu({ ...editingEdu, logo_url: e.target.value, logoUrl: e.target.value })}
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
                Save Degree
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Academic Degree"
        message={`Are you sure you want to delete "${itemToDelete?.degree}"?`}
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
