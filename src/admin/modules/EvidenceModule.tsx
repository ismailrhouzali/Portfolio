import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  HardDrive, 
  Upload, 
  Trash2, 
  Copy, 
  ExternalLink, 
  FileText, 
  Image as ImageIcon
} from 'lucide-react';

export const EvidenceModule: React.FC = () => {
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedFilename, setSelectedFilename] = useState<string | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getMedia();
      setMediaList(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load media files');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setIsUploading(true);

    try {
      const res = await adminApi.uploadMedia(file);
      showToast(`Media uploaded: ${res.filename}`);
      loadMedia();
    } catch (err: any) {
      showToast(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleCopyUrl = (filename: string) => {
    const url = `/api/uploads/${filename}`;
    navigator.clipboard.writeText(url);
    showToast(`URL copied: ${url}`);
  };

  const handleDeleteClick = (filename: string) => {
    setSelectedFilename(filename);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedFilename) return;
    try {
      await adminApi.deleteMedia(selectedFilename);
      showToast(`Media file '${selectedFilename}' deleted safely`);
      setDeleteModalOpen(false);
      setSelectedFilename(null);
      loadMedia();
    } catch (err: any) {
      showToast(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-purple-400" />
            Media &amp; Evidence Storage Registry
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Local storage in data/uploads/ &bull; Validated MIME types &bull; Strict path traversal defense.
          </p>
        </div>

        <label className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>{isUploading ? 'Uploading...' : 'Upload Media Asset'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading media assets...</div>
      ) : mediaList.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
          No files uploaded yet. Upload architecture schematics, screenshots, or documentation assets.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mediaList.map((m) => {
            const isImage = m.mime_type.startsWith('image/');
            const isPdf = m.mime_type === 'application/pdf';
            const url = `/api/uploads/${m.filename}`;

            return (
              <div
                key={m.id}
                className="rounded-2xl border border-white/10 bg-slate-900/70 overflow-hidden flex flex-col justify-between hover:border-blue-500/30 transition-all group"
              >
                {/* Visual Area */}
                <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center border-b border-white/5 overflow-hidden">
                  {isImage ? (
                    <img
                      src={url}
                      alt={m.original_filename}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : isPdf ? (
                    <div className="flex flex-col items-center gap-1 text-red-400">
                      <FileText className="w-8 h-8" />
                      <span className="text-[10px] font-mono text-slate-400 uppercase">PDF Document</span>
                    </div>
                  ) : (
                    <ImageIcon className="w-8 h-8 text-slate-500" />
                  )}

                  <div className="absolute top-2 right-2 text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-white/10">
                    {Math.round(m.file_size / 1024)} KB
                  </div>
                </div>

                {/* Metadata & Actions */}
                <div className="p-4 space-y-2">
                  <div className="text-xs font-bold text-white truncate" title={m.original_filename}>
                    {m.original_filename}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 truncate">
                    {m.filename}
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(m.filename)}
                      className="text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                      title="Copy local API URL"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy URL</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-white"
                        title="Open file in new tab"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(m.filename)}
                        className="text-red-400 hover:text-red-300 cursor-pointer"
                        title="Delete file safely"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Media File"
        message={`Are you sure you want to permanently delete "${selectedFilename}"? The server will verify that no active project references this file before deletion.`}
        confirmLabel="Delete File"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setSelectedFilename(null);
        }}
      />
    </div>
  );
};
