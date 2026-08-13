import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Layers, 
  Grid, 
  BookOpen, 
  DollarSign, 
  Settings, 
  LogOut,
  BarChart3
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

interface NavbarProps {
  onOpenSettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSettings }) => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#08090e]/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 p-[1px] shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <div className="bg-[#090a10] p-1.5 rounded-[11px]">
              <Sparkles className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <span className="font-extrabold text-lg text-white tracking-tight">
            AutoArch <span className="gradient-text font-black">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          <Link
            to="/dashboard"
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              isActive('/dashboard') ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-white hover:bg-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" /> Workspace
          </Link>

          <Link
            to="/templates"
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              isActive('/templates') ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-white hover:bg-slate-900'
            }`}
          >
            <Grid className="w-4 h-4" /> Templates
          </Link>

          <Link
            to="/pricing"
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              isActive('/pricing') ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-white hover:bg-slate-900'
            }`}
          >
            <DollarSign className="w-4 h-4" /> Pricing
          </Link>

          <Link
            to="/docs"
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              isActive('/docs') ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-white hover:bg-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Docs
          </Link>

          <Link
            to="/admin"
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              isActive('/admin') ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'hover:text-white hover:bg-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-purple-400" /> Admin
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10 transition-colors"
            title="Settings & Gemini API Key"
          >
            <Settings className="w-4 h-4" />
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-200">
                <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-[10px]">
                  {user?.name?.[0] || 'A'}
                </div>
                <span className="font-semibold hidden sm:inline">{user?.name}</span>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-white/10 transition-colors"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/dashboard"
              className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
