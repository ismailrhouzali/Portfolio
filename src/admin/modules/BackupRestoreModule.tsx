import React, { useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  Database, 
  Download, 
  Upload, 
  ShieldCheck, 
  CheckCircle2, 
  FileArchive,
  RefreshCw
} from 'lucide-react';

export const BackupRestoreModule: React.FC = () => {
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreFile, setRestoreFile] = useState<File | null>(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [restoreSuccessInfo, setRestoreSuccessInfo] = useState<string | null>(null);

  const { showToast } = useToast();

  const handleSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    if (!file.name.toLowerCase().endsWith('.zip')) {
      showToast('Please select a valid .zip portfolio backup package');
      return;
    }
    setRestoreFile(file);
    setConfirmModalOpen(true);
    e.target.value = '';
  };

  const handleConfirmRestore = async () => {
    if (!restoreFile) return;
    setConfirmModalOpen(false);
    setIsRestoring(true);
    setRestoreSuccessInfo(null);

    try {
      const res = await adminApi.restoreBackup(restoreFile);
      setRestoreSuccessInfo(res.message);
      showToast('Portfolio restored successfully!');
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (err: any) {
      showToast(err.message || 'Restore failed');
    } finally {
      setIsRestoring(false);
      setRestoreFile(null);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl animate-fade-in">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" />
          Backup, Export &amp; Disaster Recovery
        </h2>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Complete self-contained offline snapshots &bull; 100% portable SQLite database &bull; Media archive.
        </p>
      </div>

      {restoreSuccessInfo && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <div className="font-bold">Restore Completed!</div>
            <div>{restoreSuccessInfo} Reloading admin state...</div>
          </div>
        </div>
      )}

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Export Backup Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col justify-between space-y-6 shadow-xl">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">
              Export System Snapshot (.zip)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Downloads a compressed ZIP archive containing the exact SQLite database (<code className="text-blue-300">portfolio.db</code>), all project screenshots and diagrams from <code className="text-blue-300">data/uploads/</code>, and a cryptographic verification manifest.
            </p>
          </div>

          <div className="pt-4 border-t border-white/5">
            <a
              href={adminApi.getBackupDownloadUrl()}
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Backup Package</span>
            </a>
          </div>
        </div>

        {/* Restore Backup Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col justify-between space-y-6 shadow-xl">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-sans">
              Restore from Backup Package
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Upload a previously exported <code className="text-amber-300">.zip</code> package to restore all projects, skills, and assets. The server automatically makes a safety copy of the current database before unpacking.
            </p>
          </div>

          <div className="pt-4 border-t border-white/5">
            <label className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-600/25 transition-all cursor-pointer">
              {isRestoring ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Restoring Database...</span>
                </>
              ) : (
                <>
                  <FileArchive className="w-4 h-4" />
                  <span>Select Backup ZIP to Restore</span>
                </>
              )}
              <input
                type="file"
                accept=".zip"
                onChange={handleSelectFile}
                disabled={isRestoring}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Documented Disaster Recovery Protocol */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-white/10 space-y-4">
        <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Documented Local Restore Procedure</span>
        </div>
        <h4 className="text-base font-bold text-white font-sans">
          Manual Offline Recovery Without Web Admin
        </h4>
        <div className="text-xs text-slate-300 space-y-2 font-mono leading-relaxed bg-slate-950 p-4 rounded-xl border border-white/5">
          <p className="text-slate-400"># In case you ever need to restore directly from the terminal:</p>
          <p className="text-blue-300">1. Stop any running backend or frontend instances.</p>
          <p className="text-blue-300">2. Extract your exported <code className="text-white">portfolio_backup_*.zip</code> archive.</p>
          <p className="text-blue-300">3. Copy <code className="text-white">portfolio.db</code> into the <code className="text-white">data/</code> directory.</p>
          <p className="text-blue-300">4. Copy all media files from <code className="text-white">uploads/</code> into <code className="text-white">data/uploads/</code>.</p>
          <p className="text-emerald-400">5. Run start-local.bat &mdash; All portfolio records will immediately be live.</p>
        </div>
      </div>

      {/* Restore Confirmation Dialog */}
      <ConfirmModal
        isOpen={confirmModalOpen}
        title="Confirm Portfolio Restore"
        message={`Are you sure you want to restore from "${restoreFile?.name}"? Existing SQLite records will be replaced. A pre-restore safety copy of the current database will be automatically created in the data/ folder.`}
        confirmLabel="Proceed with Restore"
        isDestructive={true}
        onConfirm={handleConfirmRestore}
        onCancel={() => {
          setConfirmModalOpen(false);
          setRestoreFile(null);
        }}
      />
    </div>
  );
};
