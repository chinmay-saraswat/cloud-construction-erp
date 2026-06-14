import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectService, documentService } from '../services/api';
import { Folder, Trash2, Calendar, FileText, Image, File, Plus, ArrowLeft, ExternalLink, Download } from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = () => {
    setLoading(true);
    projectService.getProjectById(id)
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch project details. The project might not exist or the backend is offline.');
        setLoading(false);
      });
  };

  const handleDeleteProject = () => {
    if (window.confirm(`Are you sure you want to delete project "${project.name}" and all its documents? This action cannot be undone.`)) {
      projectService.deleteProject(id)
        .then(() => {
          navigate('/projects');
        })
        .catch((err) => {
          console.error(err);
          alert('Failed to delete project.');
        });
    }
  };

  const handleDeleteDocument = (docId, fileName) => {
    if (window.confirm(`Are you sure you want to delete the document "${fileName}"?`)) {
      documentService.deleteDocument(docId)
        .then(() => {
          setProject(prev => ({
            ...prev,
            documents: prev.documents.filter(d => d.id !== docId)
          }));
        })
        .catch((err) => {
          console.error(err);
          alert('Failed to delete document.');
        });
    }
  };

  const getFileIcon = (mimeType) => {
    if (mimeType.includes('image')) return <Image className="h-8 w-8 text-blue-500" />;
    if (mimeType.includes('pdf')) return <FileText className="h-8 w-8 text-red-500" />;
    return <File className="h-8 w-8 text-slate-500" />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/projects" className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header breadcrumbs */}
      <div className="flex items-center justify-between mb-6">
        <Link to="/projects" className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
        
        <button
          onClick={handleDeleteProject}
          className="inline-flex items-center space-x-1 px-3 py-1.5 border border-red-200 text-xs font-semibold rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Delete Project</span>
        </button>
      </div>

      {/* Project Overview Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-8">
        <div className="p-6 md:p-8 bg-slate-900 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-amber-500 p-3.5 rounded-xl text-slate-950 shadow-md">
                <Folder className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">{project.name}</h1>
                <p className="flex items-center space-x-1.5 text-xs text-slate-400 mt-1.5">
                  <Calendar className="h-3.5 w-3.5 text-amber-500" />
                  <span>Created on {formatDate(project.createdAt)}</span>
                </p>
              </div>
            </div>
            <Link
              to={`/upload?projectId=${project.id}`}
              className="hidden sm:inline-flex items-center space-x-1.5 bg-amber-500 text-slate-950 font-semibold px-4 py-2 rounded-lg shadow hover:bg-amber-400 transition-all text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Add Document</span>
            </Link>
          </div>
        </div>
        <div className="p-6 md:p-8 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Project Description</h3>
          <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
            {project.description || 'No description provided for this project.'}
          </p>
        </div>
      </div>

      {/* Project Documents Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-950">Project Documents ({project.documents?.length || 0})</h2>
          <Link
            to={`/upload?projectId=${project.id}`}
            className="sm:hidden inline-flex items-center space-x-1 bg-amber-500 text-slate-950 font-semibold px-2.5 py-1.5 rounded-lg hover:bg-amber-400 transition-all text-xs"
          >
            <Plus className="h-3 w-3" />
            <span>Add Document</span>
          </Link>
        </div>

        {(!project.documents || project.documents.length === 0) ? (
          <div className="p-12 text-center text-slate-500">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-base font-bold text-slate-900 mb-1">No Documents Uploaded</h3>
            <p className="text-sm mb-6">There are no files associated with this project yet.</p>
            <Link
              to={`/upload?projectId=${project.id}`}
              className="inline-flex items-center space-x-2 bg-slate-900 text-white font-semibold px-4 py-2 rounded-lg hover:bg-slate-800 transition-all text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Upload Document</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {project.documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between group"
              >
                {/* File Thumbnail Preview */}
                <div className="aspect-[16/10] bg-slate-100 border-b border-slate-200 flex items-center justify-center relative overflow-hidden">
                  {doc.fileType.includes('image') ? (
                    <img
                      src={documentService.getFileDownloadUrl(doc.fileName)}
                      alt={doc.fileName}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <FileText className="h-16 w-16 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-500 mt-2">PDF DOCUMENT</span>
                    </div>
                  )}
                </div>

                {/* File Details */}
                <div className="p-4 flex-1">
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-bold text-slate-400 tracking-wider block uppercase">
                      {doc.fileType.split('/')[1]?.toUpperCase() || 'FILE'}
                    </span>
                    <button
                      onClick={() => handleDeleteDocument(doc.id, doc.fileName)}
                      className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Document"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 truncate mt-1.5" title={doc.fileName}>
                    {doc.fileName}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Uploaded: {formatDateTime(doc.uploadedAt)}
                  </p>
                </div>

                {/* File Actions */}
                <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={documentService.getFileDownloadUrl(doc.fileName)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-sky-600 hover:text-sky-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Inline</span>
                  </a>
                  <a
                    href={documentService.getFileDownloadUrl(doc.fileName)}
                    download
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
