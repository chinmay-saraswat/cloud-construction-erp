import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { projectService, documentService } from '../services/api';
import { UploadCloud, Folder, File, ArrowLeft, Send, CheckCircle2, Image, FileText } from 'lucide-react';

export default function UploadDocument() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    projectService.getAllProjects()
      .then((data) => {
        setProjects(data);
        // Pre-select project from query param if available
        const urlProjId = searchParams.get('projectId');
        if (urlProjId && data.some(p => p.id.toString() === urlProjId)) {
          setSelectedProjectId(urlProjId);
        } else if (data.length > 0) {
          setSelectedProjectId(data[0].id.toString());
        }
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load projects list. Please ensure the API is active.');
      });
  }, [searchParams]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file) => {
    setError(null);
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Only JPEG, PNG, GIF images and PDF documents are supported.');
      setSelectedFile(null);
      return;
    }
    // Max file size: 10MB
    if (file.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10MB limit.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (!selectedProjectId) {
      setError('Please select a project.');
      return;
    }
    if (!selectedFile) {
      setError('Please select a file to upload.');
      return;
    }

    setUploading(true);
    documentService.uploadDocument(selectedFile, selectedProjectId)
      .then(() => {
        setUploading(false);
        setSuccess(true);
        // Clear file input
        setSelectedFile(null);
        // Redirect to details after 1.5 seconds
        setTimeout(() => {
          navigate(`/projects/${selectedProjectId}`);
        }, 1500);
      })
      .catch((err) => {
        setUploading(false);
        console.error(err);
        setError('Failed to upload file. Please check file constraints and api connectivity.');
      });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to={selectedProjectId ? `/projects/${selectedProjectId}` : '/projects'}
        className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Cancel</span>
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center space-x-3 bg-slate-50">
          <div className="bg-amber-500 p-2 rounded-lg text-slate-950">
            <UploadCloud className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-950">Upload Project Document</h1>
            <p className="text-xs text-slate-500">Associate blueprints, PDFs, or photos with a construction project.</p>
          </div>
        </div>

        {success ? (
          <div className="p-12 text-center flex flex-col items-center">
            <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">Upload Successful</h3>
            <p className="text-sm text-slate-500">Your document was associated and stored. Redirecting you to project details...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="projectId" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Associate with Project <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="projectId"
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500 transition-all bg-white appearance-none"
                >
                  <option value="" disabled>Select a project...</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Folder className="h-4.5 w-4.5 text-slate-400" />
                </div>
                {/* Custom select arrow */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {projects.length === 0 && (
                <p className="text-xs text-slate-500 mt-2">
                  No projects available. <Link to="/create-project" className="text-sky-600 hover:underline">Create a project first</Link>
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                File Attachment <span className="text-red-500">*</span>
              </label>
              
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  dragActive
                    ? 'border-amber-500 bg-amber-50/20'
                    : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
                }`}
                onClick={() => document.getElementById('file-upload').click()}
              >
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".jpg,.jpeg,.png,.gif,.pdf"
                />

                <UploadCloud className="h-12 w-12 text-slate-400 mb-4" />
                
                {selectedFile ? (
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-800">{selectedFile.name}</p>
                    <p className="text-xs text-slate-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Drag & drop your file here, or <span className="text-sky-600">browse</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Supports JPEG, PNG, GIF, and PDF (Max 10MB)</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
              <button
                type="submit"
                disabled={uploading || !selectedFile}
                className="inline-flex items-center space-x-2 bg-amber-500 text-slate-950 font-semibold px-5 py-2.5 rounded-lg shadow-md hover:bg-amber-400 disabled:opacity-50 transition-all"
              >
                {uploading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-slate-950"></div>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Upload & Associate</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
