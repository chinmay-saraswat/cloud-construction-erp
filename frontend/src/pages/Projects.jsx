import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectService } from '../services/api';
import { Folder, Trash2, Eye, Plus, Calendar, FileText } from 'lucide-react';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    setLoading(true);
    projectService.getAllProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch projects. Please ensure the backend is running.');
        setLoading(false);
      });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete project "${name}" and all its uploaded documents? This action cannot be undone.`)) {
      projectService.deleteProject(id)
        .then(() => {
          setProjects(projects.filter(p => p.id !== id));
        })
        .catch((err) => {
          console.error(err);
          alert('Failed to delete project.');
        });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Projects</h1>
          <p className="text-slate-500 mt-1">Manage active construction sites, projects, and documents.</p>
        </div>
        <Link
          to="/create-project"
          className="inline-flex items-center space-x-2 bg-amber-500 text-slate-950 font-semibold px-4 py-2.5 rounded-lg shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all duration-200 mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </Link>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center text-slate-500">
          <Folder className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-1">No Projects Found</h3>
          <p className="mb-6">Start by creating your first construction project portfolio.</p>
          <Link
            to="/create-project"
            className="inline-flex items-center space-x-2 bg-slate-900 text-white font-semibold px-4 py-2 rounded-lg hover:bg-slate-800 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>Create Project</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="bg-slate-100 p-3 rounded-lg text-slate-700">
                    <Folder className="h-6 w-6 text-amber-500" />
                  </div>
                  <span className="flex items-center space-x-1 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatDate(project.createdAt)}</span>
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-950 mt-4 truncate">{project.name}</h3>
                <p className="text-slate-600 text-sm mt-2 line-clamp-3 min-h-[4.5rem]">{project.description || 'No description provided.'}</p>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-slate-600">
                  <FileText className="h-4 w-4 text-slate-400" />
                  <span className="text-xs font-semibold">
                    {project.documents ? project.documents.length : 0} {project.documents?.length === 1 ? 'document' : 'documents'}
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <Link
                    to={`/projects/${project.id}`}
                    className="p-2 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye className="h-4.5 w-4.5" />
                  </Link>
                  <button
                    onClick={() => handleDelete(project.id, project.name)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
