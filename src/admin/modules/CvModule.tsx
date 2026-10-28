import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  FileText, 
  Upload, 
  Trash2, 
  Download, 
  CheckCircle2
} from 'lucide-react';

export const CvModule: React.FC = () => {
  const [cvList, setCvList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [cvToDelete, setCvToDelete] = useState<any | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadCvs();
  }, []);

  const loadCvs = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getCvs();
      setCvList(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load CV documents');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadCv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Only PDF files are allowed for curriculum vitae');
      return;
    }

    setIsUploading(true);
    try {
      const res = await adminApi.uploadCv(file, true);
      showToast(`CV uploaded and set active: ${res.filename}`);
      loadCvs();
    } catch (err: any) {
      showToast(err.message || 'CV upload failed');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleActivateCv = async (docId: string) => {
    try {
      await adminApi.activateCv(docId);
      showToast('Active portfolio CV updated successfully');
      loadCvs();
    } catch (err: any) {
      showToast(err.message || 'Failed to activate CV');
    }
  };

  const handleDeleteClick = (cv: any) => {
    setCvToDelete(cv);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!cvToDelete) return;
    try {
      await adminApi.deleteCv(cvToDelete.id);
      showToast('CV document removed');
      setDeleteModalOpen(false);
      setCvToDelete(null);
      loadCvs();
    } catch (err: any) {
      showToast(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-red-400" />
            Curriculum Vitae Document Manager
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Upload new PDF versions &bull; Seamlessly toggle the active CV served on the public portfolio.
          </p>
        </div>

        <label className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>{isUploading ? 'Uploading...' : 'Upload New CV (PDF)'}</span>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleUploadCv}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading CV archive...</div>
      ) : cvList.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono space-y-2">
          <FileText className="w-10 h-10 text-slate-600 mx-auto" />
          <p>No CV document uploaded yet.</p>
          <p className="text-slate-500 text-[11px]">Upload Ismail&apos;s latest PDF CV to enable direct downloads on the portfolio hero section.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {cvList.map((cv) => (
            <div
              key={cv.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                cv.is_active
                  ? 'bg-slate-900/90 border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                  : 'bg-slate-900/50 border-white/10 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className={`p-3 rounded-xl ${cv.is_active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                  <FileText className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white font-sans">{cv.original_filename}</span>
                    {cv.is_active && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Active on Portfolio
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-3">
                    <span>{Math.round(cv.file_size / 1024)} KB</span>
                    <span>&bull;</span>
                    <span className="text-slate-500">Uploaded: {cv.uploaded_at.slice(0, 10)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!cv.is_active && (
                  <button
                    type="button"
                    onClick={() => handleActivateCv(cv.id)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 text-xs font-mono transition-colors cursor-pointer"
                  >
                    Set as Active
                  </button>
                )}
                <a
                  href={`/api/uploads/${cv.filename}`}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleDeleteClick(cv)}
                  disabled={cv.is_active && cvList.length > 1}
                  className="p-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  title={cv.is_active && cvList.length > 1 ? 'Cannot delete active CV' : 'Delete archived CV'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete CV Document"
        message={`Are you sure you want to permanently delete "${cvToDelete?.original_filename}"?`}
        confirmLabel="Confirm Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setCvToDelete(null);
        }}
      />
    </div>
  );
};
