import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import FileUpload from './components/FileUpload';
import ChartBuilder from './components/ChartBuilder';
import History from './components/History';
import AuthModal from './components/AuthModal';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'upload' | 'charts' | 'history'>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [uploadedData, setUploadedData] = useState<any[]>([]);

  const handleNavigation = (view: 'dashboard' | 'upload' | 'charts' | 'history') => {
    if (!isAuthenticated && view !== 'dashboard') {
      setShowAuthModal(true);
      return;
    }
    setCurrentView(view);
  };

  const handleFileUpload = (data: any[]) => {
    setUploadedData(data);
    setCurrentView('charts');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'upload':
        return isAuthenticated ? <FileUpload onFileUpload={handleFileUpload} /> : <Dashboard onNavigate={handleNavigation} />;
      case 'charts':
        return isAuthenticated ? <ChartBuilder data={uploadedData} /> : <Dashboard onNavigate={handleNavigation} />;
      case 'history':
        return isAuthenticated ? <History /> : <Dashboard onNavigate={handleNavigation} />;
      default:
        return <Dashboard onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header 
        currentView={currentView} 
        onNavigate={handleNavigation}
        isAuthenticated={isAuthenticated}
        onAuthClick={() => setShowAuthModal(true)}
        onLogout={() => setIsAuthenticated(false)}
      />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onLogin={() => {
            setIsAuthenticated(true);
            setShowAuthModal(false);
          }}
        />
      )}
    </div>
  );
}

export default App;