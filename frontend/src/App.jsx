import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import CreateProject from './pages/CreateProject';
import ProjectDetails from './pages/ProjectDetails';
import UploadDocument from './pages/UploadDocument';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/create-project" element={<CreateProject />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/upload" element={<UploadDocument />} />
          </Routes>
        </main>
        <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-slate-500 text-xs mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p>&copy; {new Date().getFullYear()} BuildERP Construction Document Center. All rights reserved.</p>
            <p className="mt-1 text-slate-600">Designed for local storage and easy cloud S3 scalability.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
