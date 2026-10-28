import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  Award, 
  PlusCircle, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  Upload,
  X 
} from 'lucide-react';
import { InstitutionLogo } from '../../components/InstitutionLogos';

export const CertificationsModule: React.FC = () => {
  const [certs, setCerts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<any | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadCerts();
  }, []);

  const loadCerts = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getCertifications();
      setCerts(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load certifications');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingCert({
      name: '',
      issuer: 'DeepLearning.AI',
      date: '2024',
      category: 'Deep Learning',
      featured: false,
      verification_url: '',
      credential_id: '',
      skills: [''],
      logo_url: '',
      sort_order: certs.length
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (cert: any) => {
    setEditingCert(JSON.parse(JSON.stringify(cert)));
    setModalOpen(true);
  };

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !editingCert) return;
    const file = e.target.files[0];
    try {
      const res = await adminApi.uploadMedia(file);
      setEditingCert({ ...editingCert, logo_url: res.url });
      showToast(`Issuer logo uploaded: ${res.filename}`);
    } catch (err: any) {
      showToast(err.message || 'Logo upload failed');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;

    const cleaned = {
      ...editingCert,
      skills: Array.isArray(editingCert.skills)
        ? editingCert.skills.filter((s: string) => s.trim())
        : (editingCert.skills || '').split(',').map((s: string) => s.trim()).filter(Boolean)
    };

    try {
      if (cleaned.id) {
        await adminApi.updateCertification(cleaned.id, cleaned);
        showToast('Certification updated successfully');
      } else {
        await adminApi.createCertification(cleaned);
        showToast('Certification added successfully');
      }
      setModalOpen(false);
      setEditingCert(null);
      loadCerts();
    } catch (err: any) {
      showToast(err.message || 'Failed to save certification');
    }
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await adminApi.deleteCertification(itemToDelete.id);
      showToast('Certification deleted');
      setDeleteModalOpen(false);
      setItemToDelete(null);
      loadCerts();
    } catch (err: any) {
      showToast(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Certifications &amp; Professional Credentials
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Industry accreditations from DeepLearning.AI, Stanford Online, DataCamp, and Coursera.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Certification</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading certifications...</div>
      ) : certs.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
          No certification records in SQLite.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((c) => (
            <div
              key={c.id}
              className="p-5 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between space-y-3 shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <InstitutionLogo 
                      name={c.issuer} 
                      logoUrl={c.logo_url || c.logoUrl} 
                      className="w-9 h-9 rounded-xl shrink-0"
                    />
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        {c.category}
                      </span>
                      <h3 className="text-sm font-bold text-white font-sans mt-1">{c.name}</h3>
                      <div className="text-xs font-mono text-slate-400">
                        {c.issuer} &bull; <span className="text-slate-500">{c.date || c.issueDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(c)}
                      className="p-1.5 rounded-lg bg-blue-600/20 text-blue-300 hover:bg-blue-600/40 transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setItemToDelete(c);
                        setDeleteModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/40 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Skills tags */}
                {c.skills && c.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-3">
                    {c.skills.map((s: string) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-slate-950 border border-white/10 text-[10px] font-mono text-slate-400">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {c.verification_url && (
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                  <a
                    href={c.verification_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  {c.credential_id && (
                    <span className="text-[10px] text-slate-500">ID: {c.credential_id}</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {modalOpen && editingCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-3xl bg-slate-900 border border-white/10 p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingCert.id ? 'Edit Credential' : 'Add Certification'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Certification Title</label>
              <input
                type="text"
                value={editingCert.name}
                onChange={(e) => setEditingCert({ ...editingCert, name: e.target.value })}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Issuing Body</label>
                <input
                  type="text"
                  value={editingCert.issuer}
                  onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Issue Date</label>
                <input
                  type="text"
                  value={editingCert.date}
                  onChange={(e) => setEditingCert({ ...editingCert, date: e.target.value })}
                  placeholder="e.g. 2024"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Category</label>
                <input
                  type="text"
                  value={editingCert.category}
                  onChange={(e) => setEditingCert({ ...editingCert, category: e.target.value })}
                  placeholder="e.g. Deep Learning"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Credential ID</label>
                <input
                  type="text"
                  value={editingCert.credential_id || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, credential_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Verification URL</label>
              <input
                type="url"
                value={editingCert.verification_url || ''}
                onChange={(e) => setEditingCert({ ...editingCert, verification_url: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Skills Covered (comma-separated)</label>
              <input
                type="text"
                value={Array.isArray(editingCert.skills) ? editingCert.skills.join(', ') : editingCert.skills || ''}
                onChange={(e) => setEditingCert({ ...editingCert, skills: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            {/* Issuer Logo */}
            <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
              <label className="text-xs font-mono text-slate-300 uppercase block">Issuer Logo / Badge</label>
              <div className="flex items-center gap-3">
                <InstitutionLogo 
                  name={editingCert.issuer || 'Issuer'} 
                  logoUrl={editingCert.logo_url || editingCert.logoUrl} 
                  className="w-10 h-10 rounded-xl"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Logo Image</span>
                  <input type="file" accept="image/*" onChange={handleUploadLogo} className="hidden" />
                </label>
                <input
                  type="text"
                  value={editingCert.logo_url || editingCert.logoUrl || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, logo_url: e.target.value, logoUrl: e.target.value })}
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
                Save Credential
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Certification"
        message={`Are you sure you want to delete "${itemToDelete?.name}"?`}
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
