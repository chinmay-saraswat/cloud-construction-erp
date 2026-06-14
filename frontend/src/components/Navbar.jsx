import React from 'react';
import { NavLink } from 'react-router-dom';
import { HardHat, LayoutDashboard, FolderOpen, FolderPlus, UploadCloud } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/projects', label: 'Projects', icon: FolderOpen },
    { to: '/create-project', label: 'New Project', icon: FolderPlus },
    { to: '/upload', label: 'Upload Document', icon: UploadCloud },
  ];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-500 p-2 rounded-lg text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <HardHat className="h-6 w-6" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-wider block leading-tight text-amber-400">BUILDERP</span>
              <span className="text-xs text-slate-400 tracking-wide -mt-1 block">DOCUMENT CENTER</span>
            </div>
          </div>
          
          <div className="flex space-x-1 sm:space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
