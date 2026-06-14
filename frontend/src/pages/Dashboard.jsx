import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectService, documentService } from '../services/api';
import { Folder, File, FileText, Image, Clock, Plus, Upload, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalDocuments: 0,
    recentUploads: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    Promise.all([projectService.getAllProjects(), documentService.getAllDocuments()])
      .then(([projects, documents]) => {
        // Sort documents by upload date descending
        const sortedDocs = [...documents].sort(
          (a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)
        );

        setStats({
          totalProjects: projects.length,
          totalDocuments: documents.length,
          recentUploads: sortedDocs.slice(0, 5),
          loading: false,
          error: null,
        });
      })
      .catch((err) => {
        console.error('Failed to load dashboard statistics', err);
        setStats((prev) => ({
          ...prev,
          loading: false,
          error: 'Could not connect to the API. Make sure the backend server is running.',
        }));
      });
  }, []);

  const getFileIcon = (mimeType) => {
    if (mimeType.includes('image')) return <Image className="h-5 w-5 text-blue-500" />;
    if (mimeType.includes('pdf')) return <FileText className="h-5 w-5 text-red-500" />;
    return <File className="h-5 w-5 text-slate-500" />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (stats.loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {stats.error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{stats.error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-6 scale-150">
          <Folder className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            Welcome to <span className="text-amber-400">BuildERP</span> Document Center
          </h1>
          <p className="text-slate-300 text-base mb-6">
            Easily manage your construction projects and critical project files like site blueprints, equipment manuals, permits, and inspection reports in one centralized repository.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/create-project"
              className="inline-flex items-center space-x-2 bg-amber-500 text-slate-950 font-semibold px-4 py-2.5 rounded-lg shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all duration-200"
            >
              <Plus className="h-4 w-4" />
              <span>Create Project</span>
            </Link>
            <Link
              to="/upload"
              className="inline-flex items-center space-x-2 bg-slate-800 text-white border border-slate-700 font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-700 transition-all duration-200"
            >
              <Upload className="h-4 w-4" />
              <span>Upload Document</span>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider block">Total Active Projects</span>
            <span className="text-4xl font-extrabold text-slate-900 mt-1 block">{stats.totalProjects}</span>
            <Link to="/projects" className="inline-flex items-center space-x-1 text-sm text-sky-600 hover:text-sky-700 font-semibold mt-4">
              <span>View all projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="bg-sky-50 text-sky-600 p-4 rounded-xl">
            <Folder className="h-8 w-8" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider block">Total Documents</span>
            <span className="text-4xl font-extrabold text-slate-900 mt-1 block">{stats.totalDocuments}</span>
            <Link to="/upload" className="inline-flex items-center space-x-1 text-sm text-amber-600 hover:text-amber-700 font-semibold mt-4">
              <span>Upload new file</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="bg-amber-50 text-amber-600 p-4 rounded-xl">
            <File className="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Recent Uploads Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-950">Recent Uploads</h2>
          </div>
        </div>

        {stats.recentUploads.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <p className="mb-2">No documents uploaded yet.</p>
            <Link to="/upload" className="text-amber-600 hover:text-amber-700 font-semibold text-sm">
              Upload your first document
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">File Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Uploaded At</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {stats.recentUploads.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-55 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        {getFileIcon(doc.fileType)}
                        <span className="text-sm font-semibold text-slate-900 truncate max-w-xs">{doc.fileName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                        {doc.fileType.split('/')[1]?.toUpperCase() || doc.fileType}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {formatDate(doc.uploadedAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <a
                        href={documentService.getFileDownloadUrl(doc.fileName)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-600 hover:text-sky-900 font-semibold"
                      >
                        View/Download
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
