import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const projectService = {
  createProject: (data) => apiClient.post('/api/projects', data).then(r => r.data),
  getAllProjects: () => apiClient.get('/api/projects').then(r => r.data),
  getProjectById: (id) => apiClient.get(`/api/projects/${id}`).then(r => r.data),
  deleteProject: (id) => apiClient.delete(`/api/projects/${id}`).then(r => r.data),
};

export const documentService = {
  uploadDocument: (file, projectId) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', projectId);
    return apiClient.post('/api/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }).then(r => r.data);
  },
  getAllDocuments: () => apiClient.get('/api/documents').then(r => r.data),
  getDocumentsByProjectId: (projectId) => apiClient.get(`/api/documents/project/${projectId}`).then(r => r.data),
  deleteDocument: (id) => apiClient.delete(`/api/documents/${id}`).then(r => r.data),
  getFileDownloadUrl: (fileName) => `${API_BASE_URL}/api/documents/download/${fileName}`,
};

export default apiClient;
