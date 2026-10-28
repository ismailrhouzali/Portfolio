import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  Globe, 
  Mail, 
  PlusCircle, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  Clock, 
  X 
} from 'lucide-react';

export const SocialContactModule: React.FC = () => {
  const [socialLinks, setSocialLinks] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modal for social link
  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [editingSocial, setEditingSocial] = useState<any | null>(null);

  // Delete modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ type: 'social' | 'inquiry'; id: string; name: string } | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [socRes, inqRes] = await Promise.all([
        adminApi.getSocialLinks(),
        adminApi.getInquiries()
      ]);
      setSocialLinks(socRes);
      setInquiries(inqRes);
    } catch (err: any) {
      showToast(err.message || 'Failed to load social and contact data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCreateSocial = () => {
    setEditingSocial({
      platform: 'github',
      url: 'https://github.com/',
      username: '',
      is_active: true,
      sort_order: socialLinks.length
    });
    setSocialModalOpen(true);
  };

  const handleOpenEditSocial = (item: any) => {
    setEditingSocial(JSON.parse(JSON.stringify(item)));
    setSocialModalOpen(true);
  };

  const handleSaveSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSocial) return;

    try {
      if (editingSocial.id) {
        await adminApi.updateSocialLink(editingSocial.id, editingSocial);
        showToast('Social link updated');
      } else {
        await adminApi.createSocialLink(editingSocial);
        showToast('Social link created');
      }
      setSocialModalOpen(false);
      setEditingSocial(null);
      loadData();
    } catch (err: any) {
      showToast(err.message || 'Failed to save social link');
    }
  };

  const handleToggleReadInquiry = async (inquiryId: string) => {
    try {
      const res = await adminApi.toggleInquiryRead(inquiryId);
      showToast(`Inquiry marked as ${res.is_read ? 'Read' : 'Unread'}`);
      loadData();
    } catch (err: any) {
      showToast(err.message || 'Failed to update inquiry');
    }
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      if (itemToDelete.type === 'social') {
        await adminApi.deleteSocialLink(itemToDelete.id);
        showToast(`Social link '${itemToDelete.name}' deleted`);
      } else {
        await adminApi.deleteInquiry(itemToDelete.id);
        showToast('Contact inquiry deleted');
      }
      setDeleteModalOpen(false);
      setItemToDelete(null);
      loadData();
    } catch (err: any) {
      showToast(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. SOCIAL LINKS SECTION */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-400" />
              Social Profiles &amp; Digital Channels
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-1">
              GitHub, LinkedIn, Kaggle, email, and direct communication channels.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenCreateSocial}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Social Link</span>
          </button>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading social links...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {socialLinks.map((s) => (
              <div
                key={s.id}
                className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-blue-500/30 transition-all flex items-center justify-between gap-3 shadow-md"
              >
                <div className="space-y-0.5 truncate">
                  <div className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                    {s.platform}
                  </div>
                  <div className="text-xs text-slate-300 truncate" title={s.username}>
                    {s.username}
                  </div>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-mono text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <span>Visit Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenEditSocial(s)}
                    className="p-1.5 rounded-lg bg-blue-600/20 text-blue-300 hover:bg-blue-600/40"
                    title="Edit"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setItemToDelete({ type: 'social', id: s.id, name: s.platform });
                      setDeleteModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/40"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. INBOX SECTION */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-400" />
              Contact Inquiries Inbox ({inquiries.length})
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Messages submitted by visitors through the public portfolio contact form.
            </p>
          </div>
        </div>

        {inquiries.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
            No inquiries received yet.
          </div>
        ) : (
          <div className="space-y-3">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className={`p-5 rounded-2xl border transition-all space-y-3 shadow-md ${
                  inq.is_read ? 'bg-slate-900/40 border-white/5 opacity-80' : 'bg-slate-900/90 border-amber-500/30'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white font-sans">{inq.name}</span>
                      <span className="text-xs font-mono text-slate-400">&lt;{inq.email}&gt;</span>
                      {!inq.is_read && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold">
                          NEW
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-blue-300 font-sans">{inq.subject}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {inq.created_at.slice(0, 16).replace('T', ' ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleReadInquiry(inq.id)}
                      className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-mono transition-colors"
                    >
                      {inq.is_read ? 'Mark Unread' : 'Mark Read'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setItemToDelete({ type: 'inquiry', id: inq.id, name: inq.subject });
                        setDeleteModalOpen(true);
                      }}
                      className="p-1 rounded text-slate-500 hover:text-red-400 transition-colors"
                      title="Delete Inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/5 text-xs text-slate-300 leading-relaxed font-sans">
                  {inq.message}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CREATE / EDIT SOCIAL MODAL */}
      {socialModalOpen && editingSocial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleSaveSocial}
            className="w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingSocial.id ? 'Edit Social Profile' : 'Add Social Profile'}
              </h3>
              <button type="button" onClick={() => setSocialModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Platform</label>
              <select
                value={editingSocial.platform}
                onChange={(e) => setEditingSocial({ ...editingSocial, platform: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              >
                <option value="github">GitHub</option>
                <option value="linkedin">LinkedIn</option>
                <option value="kaggle">Kaggle</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="location">Location</option>
                <option value="website">Personal Website</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Target URL</label>
              <input
                type="text"
                value={editingSocial.url}
                onChange={(e) => setEditingSocial({ ...editingSocial, url: e.target.value })}
                placeholder="https://..."
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Display Username / Handle</label>
              <input
                type="text"
                value={editingSocial.username}
                onChange={(e) => setEditingSocial({ ...editingSocial, username: e.target.value })}
                placeholder="e.g. ismailrhouzali"
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setSocialModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold">
                Save Channel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title={`Delete ${itemToDelete?.type === 'social' ? 'Social Link' : 'Inquiry'}`}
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
