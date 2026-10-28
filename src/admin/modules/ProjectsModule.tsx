import React, { useEffect, useState } from 'react';
import { adminApi } from '../api';
import { useToast } from '../../components/useToast';
import { ConfirmModal } from '../../components/ConfirmModal';
import { 
  FolderGit2, 
  PlusCircle, 
  Search, 
  Edit3, 
  Trash2, 
  Eye, 
  EyeOff, 
  ExternalLink, 
  X, 
  Save, 
  Upload
} from 'lucide-react';

export const ProjectsModule: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  // Edit/Create Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [activeFormTab, setActiveFormTab] = useState<'basic' | 'casestudy' | 'metrics' | 'retrospective'>('basic');
  const [isSaving, setIsSaving] = useState(false);

  // Delete Confirm State
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<any | null>(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getProjects();
      setProjects(res);
      setFilteredProjects(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  };

  // Filter effect
  useEffect(() => {
    let list = projects;
    if (categoryFilter !== 'All') {
      list = list.filter(p => p.category === categoryFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || p.technologies.some((t: string) => t.toLowerCase().includes(q)));
    }
    setFilteredProjects(list);
  }, [searchQuery, categoryFilter, projects]);

  const handleOpenCreate = () => {
    setEditingProject({
      slug: '',
      title: '',
      tagline: '',
      category: 'Multi-Agent & LLMs',
      project_type: 'personal',
      status: 'Completed',
      featured: false,
      start_date: '2026',
      completion_date: '2026',
      organization: '',
      span: 'col-span-12 lg:col-span-6',
      summary: '',
      description: '',
      problem_statement: '',
      proposed_solution: '',
      objectives: [''],
      key_features: [{ title: '', description: '' }],
      technologies: ['Python'],
      architecture: { title: 'System Architecture', diagramKey: 'default', layers: [] },
      methodology: [{ step: 'Phase 1', phase: 'Design', description: '', deliverables: [''] }],
      evaluation_metrics: [{ label: 'Accuracy', value: '95%', status: 'measured', benchmarkDetail: '' }],
      challenges: [{ challenge: '', mitigation: '' }],
      limitations: [''],
      lessons_learned: [''],
      evidence: { mainImageAlt: '', mainImageCaption: '', gallery: [] },
      metrics: [{ label: 'Throughput', value: 'High' }],
      architecture_highlights: ['Modular architecture'],
      cover_image: '',
      cover_placeholder_color: '',
      github_url: '',
      live_url: '',
      documentation_url: '',
      video_url: '',
      sort_order: projects.length,
      is_published: true
    });
    setActiveFormTab('basic');
    setModalOpen(true);
  };

  const handleOpenEdit = (project: any) => {
    setEditingProject(JSON.parse(JSON.stringify(project)));
    setActiveFormTab('basic');
    setModalOpen(true);
  };

  const handleTogglePublish = async (project: any) => {
    try {
      const res = await adminApi.togglePublishProject(project.id);
      showToast(`Project '${project.title}' is now ${res.is_published ? 'Published' : 'Unpublished'}`);
      loadProjects();
    } catch (err: any) {
      showToast(err.message || 'Failed to toggle project status');
    }
  };

  const handleDeleteClick = (project: any) => {
    setProjectToDelete(project);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;
    try {
      await adminApi.deleteProject(projectToDelete.id);
      showToast(`Project '${projectToDelete.title}' deleted successfully`);
      setDeleteConfirmOpen(false);
      setProjectToDelete(null);
      loadProjects();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete project');
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    // Filter empty string items
    const cleaned = {
      ...editingProject,
      objectives: (editingProject.objectives || []).filter((o: string) => o.trim()),
      limitations: (editingProject.limitations || []).filter((l: string) => l.trim()),
      lessons_learned: (editingProject.lessons_learned || []).filter((l: string) => l.trim()),
      architecture_highlights: (editingProject.architecture_highlights || []).filter((a: string) => a.trim())
    };

    setIsSaving(true);
    try {
      if (cleaned.id) {
        await adminApi.updateProject(cleaned.id, cleaned);
        showToast(`Project '${cleaned.title}' updated successfully`);
      } else {
        await adminApi.createProject(cleaned);
        showToast(`New project '${cleaned.title}' created successfully`);
      }
      setModalOpen(false);
      setEditingProject(null);
      loadProjects();
    } catch (err: any) {
      showToast(err.message || 'Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !editingProject) return;
    const file = e.target.files[0];
    try {
      const res = await adminApi.uploadMedia(file);
      setEditingProject({ ...editingProject, cover_image: res.url });
      showToast(`Cover image uploaded: ${res.filename}`);
    } catch (err: any) {
      showToast(err.message || 'Cover upload failed');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-blue-400" />
            Projects &amp; Case Studies Manager
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Complete CRUD, publish toggles, case study metrics, and evidence management.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenCreate}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title, slug, or tech stack..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 text-xs font-mono focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-blue-500"
        >
          <option value="All">All Categories</option>
          <option value="Multi-Agent & LLMs">Multi-Agent &amp; LLMs</option>
          <option value="Big Data & ML">Big Data &amp; ML</option>
          <option value="NLP & Knowledge Graphs">NLP &amp; Knowledge Graphs</option>
          <option value="Full-Stack & DevOps">Full-Stack &amp; DevOps</option>
        </select>
      </div>

      {/* Projects Table */}
      {isLoading ? (
        <div className="p-8 text-center text-slate-400 font-mono text-xs">Loading projects from SQLite...</div>
      ) : filteredProjects.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-white/10 text-slate-400 text-xs font-mono">
          No projects match your search criteria.
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-950/80 border-b border-white/10 text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status &amp; Kind</th>
                  <th className="py-3 px-4 text-center">Visibility</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-sans">
                      <div className="font-bold text-white text-sm line-clamp-1">{p.title}</div>
                      <div className="font-mono text-[11px] text-blue-400">#{p.slug}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px]">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 space-y-1">
                      <div className="text-[11px] text-slate-300 font-semibold">{p.status}</div>
                      <div className="text-[10px] text-slate-500">{p.project_type || p.projectType}</div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(p)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all ${
                          p.is_published
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 border border-white/10'
                        }`}
                      >
                        {p.is_published ? (
                          <>
                            <Eye className="w-3 h-3 text-emerald-400" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3 text-slate-500" />
                            <span>Draft</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={`#/project/${p.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                          title="Preview Case Study Page"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 transition-colors"
                          title="Edit Project"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick(p)}
                          className="p-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-400 transition-colors"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {modalOpen && editingProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl border border-white/10 bg-slate-900 text-slate-100 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Topbar */}
            <div className="px-6 py-4 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-blue-400" />
                  {editingProject.id ? `Edit: ${editingProject.title}` : 'Create New Portfolio Project'}
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  SQLite Schema v1.0 &bull; Phase 3 Case Study Conformance
                </span>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs Bar */}
            <div className="px-6 border-b border-white/10 bg-slate-950/40 flex space-x-2 py-2 overflow-x-auto text-xs font-mono">
              {[
                { id: 'basic', label: '1. Basic Meta & Stack' },
                { id: 'casestudy', label: '2. Problem & Solution' },
                { id: 'metrics', label: '3. Empirical Metrics' },
                { id: 'retrospective', label: '4. Challenges & Lessons' }
              ].map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveFormTab(t.id as any)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    activeFormTab === t.id
                      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Form Body */}
            <form onSubmit={handleSaveProject} className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* TAB 1: BASIC METADATA */}
              {activeFormTab === 'basic' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Project Title</label>
                      <input
                        type="text"
                        value={editingProject.title}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                        required
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">URL Slug (e.g. smagcjm-multi-agent)</label>
                      <input
                        type="text"
                        value={editingProject.slug}
                        onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                        required
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase">Tagline / Subtitle</label>
                    <input
                      type="text"
                      value={editingProject.tagline}
                      onChange={(e) => setEditingProject({ ...editingProject, tagline: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Category</label>
                      <select
                        value={editingProject.category}
                        onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                      >
                        <option value="Multi-Agent & LLMs">Multi-Agent &amp; LLMs</option>
                        <option value="Big Data & ML">Big Data &amp; ML</option>
                        <option value="NLP & Knowledge Graphs">NLP &amp; Knowledge Graphs</option>
                        <option value="Full-Stack & DevOps">Full-Stack &amp; DevOps</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Project Kind</label>
                      <select
                        value={editingProject.project_type || editingProject.projectType}
                        onChange={(e) => setEditingProject({ ...editingProject, project_type: e.target.value, projectType: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                      >
                        <option value="pfe-internship">PFE Internship (SNRT)</option>
                        <option value="academic">Academic / Master Project</option>
                        <option value="personal">Personal Engineering Project</option>
                        <option value="demonstration">Demonstration Prototype</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Status</label>
                      <select
                        value={editingProject.status}
                        onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                      >
                        <option value="Production">Production</option>
                        <option value="Completed">Completed</option>
                        <option value="Research">Research</option>
                        <option value="In Progress">In Progress</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Start Date</label>
                      <input
                        type="text"
                        value={editingProject.start_date || editingProject.startDate}
                        onChange={(e) => setEditingProject({ ...editingProject, start_date: e.target.value, startDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Completion Date</label>
                      <input
                        type="text"
                        value={editingProject.completion_date || editingProject.completionDate}
                        onChange={(e) => setEditingProject({ ...editingProject, completion_date: e.target.value, completionDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300 uppercase">Organization / Host</label>
                      <input
                        type="text"
                        value={editingProject.organization || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, organization: e.target.value })}
                        placeholder="e.g. SNRT DISI"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                      />
                    </div>
                  </div>

                  {/* Summary & Description */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase">Card Summary (2-3 sentences)</label>
                    <textarea
                      rows={2}
                      value={editingProject.summary}
                      onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase">Full Description</label>
                    <textarea
                      rows={4}
                      value={editingProject.description}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs"
                    />
                  </div>

                  {/* Technologies Comma-separated */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase">Technologies (comma-separated)</label>
                    <input
                      type="text"
                      value={Array.isArray(editingProject.technologies) ? editingProject.technologies.join(', ') : ''}
                      onChange={(e) => setEditingProject({ ...editingProject, technologies: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean) })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs font-mono"
                    />
                  </div>

                  {/* Cover Image Uploader */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase block">Cover Image</label>
                    <div className="flex items-center gap-3">
                      {editingProject.cover_image && (
                        <img src={editingProject.cover_image} alt="Cover" className="w-16 h-10 object-cover rounded border border-white/10" />
                      )}
                      <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image File</span>
                        <input type="file" accept="image/*" onChange={handleUploadCover} className="hidden" />
                      </label>
                      <input
                        type="text"
                        value={editingProject.cover_image || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, cover_image: e.target.value })}
                        placeholder="or paste local /api/uploads/ filename"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PROBLEM & SOLUTION */}
              {activeFormTab === 'casestudy' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase">Problem Statement</label>
                    <textarea
                      rows={4}
                      value={editingProject.problem_statement || editingProject.problemStatement}
                      onChange={(e) => setEditingProject({ ...editingProject, problem_statement: e.target.value, problemStatement: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs leading-relaxed"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 uppercase">Proposed Engineering Solution</label>
                    <textarea
                      rows={4}
                      value={editingProject.proposed_solution || editingProject.proposedSolution}
                      onChange={(e) => setEditingProject({ ...editingProject, proposed_solution: e.target.value, proposedSolution: e.target.value })}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs leading-relaxed"
                    />
                  </div>

                  {/* Objectives */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase flex items-center justify-between">
                      <span>Project Target Objectives</span>
                      <button
                        type="button"
                        onClick={() => setEditingProject({ ...editingProject, objectives: [...(editingProject.objectives || []), ''] })}
                        className="text-[11px] text-blue-400 hover:underline"
                      >
                        + Add Objective
                      </button>
                    </label>
                    {(editingProject.objectives || []).map((obj: string, i: number) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          value={obj}
                          onChange={(e) => {
                            const copy = [...editingProject.objectives];
                            copy[i] = e.target.value;
                            setEditingProject({ ...editingProject, objectives: copy });
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const copy = editingProject.objectives.filter((_: any, idx: number) => idx !== i);
                            setEditingProject({ ...editingProject, objectives: copy });
                          }}
                          className="px-2 text-slate-500 hover:text-red-400"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: EMPIRICAL METRICS */}
              {activeFormTab === 'metrics' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-300 uppercase">Quantitative Benchmark Metrics</span>
                    <button
                      type="button"
                      onClick={() => setEditingProject({
                        ...editingProject,
                        evaluation_metrics: [
                          ...(editingProject.evaluation_metrics || editingProject.evaluationMetrics || []),
                          { label: 'New Metric', value: '100%', status: 'measured', benchmarkDetail: '' }
                        ]
                      })}
                      className="text-xs font-mono text-blue-400 hover:underline"
                    >
                      + Add Metric
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(editingProject.evaluation_metrics || editingProject.evaluationMetrics || []).map((m: any, i: number) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950 border border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <div className="sm:col-span-4">
                          <input
                            type="text"
                            placeholder="Metric Label"
                            value={m.label}
                            onChange={(e) => {
                              const list = [...(editingProject.evaluation_metrics || editingProject.evaluationMetrics)];
                              list[i].label = e.target.value;
                              setEditingProject({ ...editingProject, evaluation_metrics: list, evaluationMetrics: list });
                            }}
                            className="w-full px-2.5 py-1.5 rounded bg-slate-900 border border-white/10 text-xs text-white"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <input
                            type="text"
                            placeholder="Value"
                            value={m.value}
                            onChange={(e) => {
                              const list = [...(editingProject.evaluation_metrics || editingProject.evaluationMetrics)];
                              list[i].value = e.target.value;
                              setEditingProject({ ...editingProject, evaluation_metrics: list, evaluationMetrics: list });
                            }}
                            className="w-full px-2.5 py-1.5 rounded bg-slate-900 border border-white/10 text-xs font-mono text-white"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <select
                            value={m.status}
                            onChange={(e) => {
                              const list = [...(editingProject.evaluation_metrics || editingProject.evaluationMetrics)];
                              list[i].status = e.target.value;
                              setEditingProject({ ...editingProject, evaluation_metrics: list, evaluationMetrics: list });
                            }}
                            className="w-full px-2.5 py-1.5 rounded bg-slate-900 border border-white/10 text-xs text-white"
                          >
                            <option value="measured">Measured (Verified CV)</option>
                            <option value="not-measured">Not Measured</option>
                          </select>
                        </div>
                        <div className="sm:col-span-1 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              const list = (editingProject.evaluation_metrics || editingProject.evaluationMetrics).filter((_: any, idx: number) => idx !== i);
                              setEditingProject({ ...editingProject, evaluation_metrics: list, evaluationMetrics: list });
                            }}
                            className="text-slate-500 hover:text-red-400"
                          >
                            &times;
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: CHALLENGES & LESSONS */}
              {activeFormTab === 'retrospective' && (
                <div className="space-y-4">
                  {/* Limitations */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase flex items-center justify-between">
                      <span>Recognized System Limitations</span>
                      <button
                        type="button"
                        onClick={() => setEditingProject({ ...editingProject, limitations: [...(editingProject.limitations || []), ''] })}
                        className="text-[11px] text-blue-400 hover:underline"
                      >
                        + Add Limitation
                      </button>
                    </label>
                    {(editingProject.limitations || []).map((lim: string, i: number) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          value={lim}
                          onChange={(e) => {
                            const copy = [...editingProject.limitations];
                            copy[i] = e.target.value;
                            setEditingProject({ ...editingProject, limitations: copy });
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const copy = editingProject.limitations.filter((_: any, idx: number) => idx !== i);
                            setEditingProject({ ...editingProject, limitations: copy });
                          }}
                          className="px-2 text-slate-500 hover:text-red-400"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Lessons Learned */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <label className="text-xs font-mono text-slate-300 uppercase flex items-center justify-between">
                      <span>Lessons Learned &amp; Architectural Takeaways</span>
                      <button
                        type="button"
                        onClick={() => setEditingProject({ ...editingProject, lessons_learned: [...(editingProject.lessons_learned || []), ''] })}
                        className="text-[11px] text-blue-400 hover:underline"
                      >
                        + Add Lesson
                      </button>
                    </label>
                    {(editingProject.lessons_learned || []).map((les: string, i: number) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          value={les}
                          onChange={(e) => {
                            const copy = [...editingProject.lessons_learned];
                            copy[i] = e.target.value;
                            setEditingProject({ ...editingProject, lessons_learned: copy });
                          }}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const copy = editingProject.lessons_learned.filter((_: any, idx: number) => idx !== i);
                            setEditingProject({ ...editingProject, lessons_learned: copy });
                          }}
                          className="px-2 text-slate-500 hover:text-red-400"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit Buttons Footbar */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3 sticky bottom-0 bg-slate-900 py-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white hover:bg-white/5 border border-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-mono text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? 'Persisting to SQLite...' : 'Save Project Record'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Portfolio Project"
        message={`Are you sure you want to permanently delete "${projectToDelete?.title}" from SQLite? This action cannot be undone.`}
        confirmLabel="Delete Project"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteConfirmOpen(false);
          setProjectToDelete(null);
        }}
      />
    </div>
  );
};
