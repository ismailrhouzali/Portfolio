/**
 * Typed Local Admin API Client
 * Binds to local FastAPI backend at http://localhost:8000 (or relative /api via Vite proxy)
 */

const API_BASE = 'http://127.0.0.1:8000';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('portfolio_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    let errorDetail = 'API Request Failed';
    try {
      const errorJson = await response.json();
      errorDetail = errorJson.detail || errorDetail;
    } catch {
      errorDetail = response.statusText;
    }
    throw new Error(errorDetail);
  }

  // Handle empty or attachment responses
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return response as unknown as T;
}

export const adminApi = {
  // Auth
  login: (credentials: { username: string; password: string }) =>
    request<{ access_token: string; token_type: string; username: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
  getMe: () => request<{ id: number; username: string }>('/api/auth/me'),
  changePassword: (data: { current_password: string; new_password: string }) =>
    request<{ message: string }>('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  // Public Hydration
  getPublicPortfolio: () => request<any>('/api/portfolio'),
  submitContact: (data: { name: string; email: string; subject: string; message: string }) =>
    request<{ success: boolean; message: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  // Dashboard
  getDashboardStats: () => request<any>('/api/admin/dashboard/stats'),

  // Profile
  getProfile: () => request<any>('/api/admin/profile'),
  updateProfile: (data: any) =>
    request<{ message: string }>('/api/admin/profile', {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  // Projects CRUD
  getProjects: () => request<any[]>('/api/admin/projects'),
  createProject: (data: any) =>
    request<{ message: string; id: string }>('/api/admin/projects', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateProject: (id: string, data: any) =>
    request<{ message: string }>('/api/admin/projects/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  deleteProject: (id: string) =>
    request<{ message: string }>('/api/admin/projects/' + id, {
      method: 'DELETE'
    }),
  togglePublishProject: (id: string) =>
    request<{ message: string; is_published: boolean }>('/api/admin/projects/' + id + '/publish', {
      method: 'PUT'
    }),

  // Skills
  getSkills: () => request<any[]>('/api/admin/skills'),
  createSkillGroup: (data: { title: string; description: string; sort_order?: number }) =>
    request<{ message: string; id: string }>('/api/admin/skill-groups', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  deleteSkillGroup: (id: string) =>
    request<{ message: string }>('/api/admin/skill-groups/' + id, {
      method: 'DELETE'
    }),
  addSkill: (groupId: string, data: any) =>
    request<{ message: string; id: string }>('/api/admin/skills/' + groupId, {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  deleteSkill: (id: string) =>
    request<{ message: string }>('/api/admin/skills/' + id, {
      method: 'DELETE'
    }),

  // Experience
  getExperiences: () => request<any[]>('/api/admin/experiences'),
  createExperience: (data: any) =>
    request<{ message: string; id: string }>('/api/admin/experiences', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateExperience: (id: string, data: any) =>
    request<{ message: string }>('/api/admin/experiences/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  deleteExperience: (id: string) =>
    request<{ message: string }>('/api/admin/experiences/' + id, {
      method: 'DELETE'
    }),

  // Education
  getEducation: () => request<any[]>('/api/admin/education'),
  createEducation: (data: any) =>
    request<{ message: string; id: string }>('/api/admin/education', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateEducation: (id: string, data: any) =>
    request<{ message: string }>('/api/admin/education/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  deleteEducation: (id: string) =>
    request<{ message: string }>('/api/admin/education/' + id, {
      method: 'DELETE'
    }),

  // Certifications
  getCertifications: () => request<any[]>('/api/admin/certifications'),
  createCertification: (data: any) =>
    request<{ message: string; id: string }>('/api/admin/certifications', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateCertification: (id: string, data: any) =>
    request<{ message: string }>('/api/admin/certifications/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  deleteCertification: (id: string) =>
    request<{ message: string }>('/api/admin/certifications/' + id, {
      method: 'DELETE'
    }),

  // Social Links
  getSocialLinks: () => request<any[]>('/api/admin/social'),
  createSocialLink: (data: any) =>
    request<{ message: string; id: string }>('/api/admin/social', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateSocialLink: (id: string, data: any) =>
    request<{ message: string }>('/api/admin/social/' + id, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  deleteSocialLink: (id: string) =>
    request<{ message: string }>('/api/admin/social/' + id, {
      method: 'DELETE'
    }),

  // Sections & Theme
  getSections: () => request<any[]>('/api/admin/sections'),
  updateSections: (sections: any[]) =>
    request<{ message: string }>('/api/admin/sections', {
      method: 'PUT',
      body: JSON.stringify(sections)
    }),
  getTheme: () => request<any>('/api/admin/theme'),
  updateTheme: (theme: any) =>
    request<{ message: string }>('/api/admin/theme', {
      method: 'PUT',
      body: JSON.stringify(theme)
    }),

  // Contact Inquiries
  getInquiries: () => request<any[]>('/api/admin/inquiries'),
  toggleInquiryRead: (id: string) =>
    request<{ message: string; is_read: boolean }>('/api/admin/inquiries/' + id + '/read', {
      method: 'PUT'
    }),
  deleteInquiry: (id: string) =>
    request<{ message: string }>('/api/admin/inquiries/' + id, {
      method: 'DELETE'
    }),

  // Media & Uploads
  getMedia: () => request<any[]>('/api/admin/media'),
  uploadMedia: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('portfolio_admin_token');
    const response = await fetch(`${API_BASE}/api/admin/media/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    });
    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || 'Upload failed');
    }
    return response.json();
  },
  deleteMedia: (filename: string) =>
    request<{ message: string }>('/api/admin/media/' + filename, {
      method: 'DELETE'
    }),

  // CV Management
  getCvs: () => request<any[]>('/api/admin/cv'),
  uploadCv: async (file: File, makeActive: boolean = true) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('make_active', makeActive ? 'true' : 'false');
    const token = localStorage.getItem('portfolio_admin_token');
    const response = await fetch(`${API_BASE}/api/admin/cv/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    });
    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || 'CV upload failed');
    }
    return response.json();
  },
  activateCv: (id: string) =>
    request<{ message: string }>('/api/admin/cv/' + id + '/activate', {
      method: 'PUT'
    }),
  deleteCv: (id: string) =>
    request<{ message: string }>('/api/admin/cv/' + id, {
      method: 'DELETE'
    }),

  // Backup & Restore
  getBackupDownloadUrl: () => `${API_BASE}/api/admin/backup/download`,
  restoreBackup: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('portfolio_admin_token');
    const response = await fetch(`${API_BASE}/api/admin/backup/restore`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    });
    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || 'Restore failed');
    }
    return response.json();
  }
};
