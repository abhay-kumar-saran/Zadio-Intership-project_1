import React from 'react';
import { BarChart3, Upload, History, User, LogOut } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: 'dashboard' | 'upload' | 'charts' | 'history') => void;
  isAuthenticated: boolean;
  onAuthClick: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentView, 
  onNavigate, 
  isAuthenticated, 
  onAuthClick, 
  onLogout 
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-bold text-slate-900">Excel Analytics</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === 'dashboard' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate('upload')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === 'upload' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Upload
            </button>
            <button
              onClick={() => onNavigate('charts')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === 'charts' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Charts
            </button>
            <button
              onClick={() => onNavigate('history')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === 'history' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              History
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-600">Welcome, User</span>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;