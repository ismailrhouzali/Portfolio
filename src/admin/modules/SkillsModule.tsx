import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  Layers, 
  PlusCircle, 
  Trash2, 
  FolderPlus, 
  X 
} from 'lucide-react';
import { TechIcon } from '../../components/TechIcons';

export const SkillsModule: React.FC = () => {
  const [skillGroups, setSkillGroups] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Group modal
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [newGroupTitle, setNewGroupTitle] = useState('');
  const [newGroupDesc, setNewGroupDesc] = useState('');

  // Skill modal
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [targetGroupId, setTargetGroupId] = useState<string | null>(null);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState('Advanced');
  const [newSkillFeatured, setNewSkillFeatured] = useState(false);

  // Delete confirm
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'group' | 'skill'; id: string; name: string } | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getSkills();
      setSkillGroups(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load skills');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupTitle.trim()) return;
    try {
      await adminApi.createSkillGroup({ title: newGroupTitle, description: newGroupDesc, sort_order: skillGroups.length });
      showToast(`Skill group '${newGroupTitle}' created`);
      setGroupModalOpen(false);
      setNewGroupTitle('');
      setNewGroupDesc('');
      loadSkills();
    } catch (err: any) {
      showToast(err.message || 'Failed to create skill group');
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetGroupId || !newSkillName.trim()) return;
    try {
      await adminApi.addSkill(targetGroupId, {
        name: newSkillName,
        category: 'Technical',
        level: newSkillLevel,
        featured: newSkillFeatured
      });
      showToast(`Skill '${newSkillName}' added`);
      setSkillModalOpen(false);
      setNewSkillName('');
      loadSkills();
    } catch (err: any) {
      showToast(err.message || 'Failed to add skill');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === 'group') {
        await adminApi.deleteSkillGroup(deleteTarget.id);
        showToast(`Skill group '${deleteTarget.name}' deleted`);
      } else {
        await adminApi.deleteSkill(deleteTarget.id);
        showToast(`Skill '${deleteTarget.name}' deleted`);
      }
      setDeleteModalOpen(false);
      setDeleteTarget(null);
      loadSkills();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            Skills &amp; Technology Categories
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Group technologies by specialized domain &bull; Manage proficiency levels and featured flags.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setGroupModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <FolderPlus className="w-4 h-4" />
          <span>New Category Group</span>
        </button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading skills matrix...</div>
      ) : skillGroups.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
          No skill groups created yet.
        </div>
      ) : (
        <div className="space-y-5">
          {skillGroups.map((g) => (
            <div
              key={g.id}
              className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{g.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTargetGroupId(g.id);
                      setSkillModalOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Skill</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteTarget({ type: 'group', id: g.id, name: g.title });
                      setDeleteModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-400 transition-colors cursor-pointer"
                    title="Delete Group"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Skills Pills Wall */}
              <div className="flex flex-wrap gap-2 pt-1">
                {(g.skills || []).map((s: any) => (
                  <div
                    key={s.id || s.name}
                    className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-200 hover:border-blue-500/40 transition-colors"
                  >
                    <TechIcon name={s.name} className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-semibold">{s.name}</span>
                    <span className="text-[10px] text-slate-400 font-normal">({s.level || 'Advanced'})</span>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteTarget({ type: 'skill', id: s.id, name: s.name });
                        setDeleteModalOpen(true);
                      }}
                      className="text-slate-500 hover:text-red-400 ml-1 transition-colors"
                      title="Remove skill"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE GROUP MODAL */}
      {groupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleCreateGroup}
            className="w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Create Skill Category Group</h3>
              <button type="button" onClick={() => setGroupModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Group Title</label>
              <input
                type="text"
                value={newGroupTitle}
                onChange={(e) => setNewGroupTitle(e.target.value)}
                placeholder="e.g. Multi-Agent Systems & LLMs"
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Group Description</label>
              <input
                type="text"
                value={newGroupDesc}
                onChange={(e) => setNewGroupDesc(e.target.value)}
                placeholder="Brief summary of domain expertise"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setGroupModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold">
                Save Group
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD SKILL MODAL */}
      {skillModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <form 
            onSubmit={handleAddSkill}
            className="w-full max-w-md rounded-2xl bg-slate-900 border border-white/10 p-6 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Add Technology Skill</h3>
              <button type="button" onClick={() => setSkillModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 uppercase">Skill Name</label>
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g. LangGraph, Kafka, Neo4j"
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-300 uppercase">Proficiency Level</label>
                <select
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                >
                  <option value="Advanced">Advanced</option>
                  <option value="Proficient">Proficient</option>
                  <option value="Familiar">Familiar</option>
                </select>
              </div>
              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-slate-300">
                  <input
                    type="checkbox"
                    checked={newSkillFeatured}
                    onChange={(e) => setNewSkillFeatured(e.target.checked)}
                    className="rounded border-white/20 bg-slate-950 text-blue-600 focus:ring-0"
                  />
                  <span>Featured Pill</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setSkillModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold">
                Add Skill
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title={`Delete ${deleteTarget?.type === 'group' ? 'Skill Group' : 'Skill'}`}
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        confirmLabel="Confirm Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
