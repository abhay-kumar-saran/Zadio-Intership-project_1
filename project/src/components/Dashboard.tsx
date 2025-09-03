import React from 'react';
import { Upload, BarChart3, TrendingUp, Users, Download, Sparkles } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: 'dashboard' | 'upload' | 'charts' | 'history') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const features = [
    {
      icon: Upload,
      title: 'Excel File Upload',
      description: 'Upload and parse Excel files (.xlsx) with automatic data extraction',
      color: 'bg-blue-500'
    },
    {
      icon: BarChart3,
      title: 'Dynamic Charts',
      description: 'Create interactive 2D/3D charts with customizable axes selection',
      color: 'bg-green-500'
    },
    {
      icon: Download,
      title: 'Export Charts',
      description: 'Download your visualizations as PNG or PDF files',
      color: 'bg-purple-500'
    },
    {
      icon: Sparkles,
      title: 'AI Insights',
      description: 'Get intelligent summaries and insights from your data',
      color: 'bg-orange-500'
    }
  ];

  const stats = [
    { label: 'Files Processed', value: '1,234', icon: Upload },
    { label: 'Charts Created', value: '5,678', icon: BarChart3 },
    { label: 'Downloads', value: '2,345', icon: Download },
    { label: 'Active Users', value: '890', icon: Users }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
          Excel Analytics
          <span className="text-blue-600"> Platform</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
          Transform your Excel data into beautiful, interactive visualizations. 
          Upload, analyze, and create stunning charts with our powerful analytics platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('upload')}
            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get Started
          </button>
          <button className="px-8 py-4 bg-white text-slate-600 rounded-xl font-semibold text-lg border-2 border-slate-300 hover:border-slate-400 transition-colors">
            View Demo
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm border border-slate-200">
            <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
            <div className="text-sm text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
          Powerful Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition-shadow group">
              <div className={`${feature.color} rounded-lg p-3 w-fit mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Data?</h2>
        <p className="text-blue-100 mb-8 text-lg">
          Join thousands of users who trust our platform for their data analytics needs.
        </p>
        <button
          onClick={() => onNavigate('upload')}
          className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg"
        >
          Start Analyzing Now
        </button>
      </div>
    </div>
  );
};

export default Dashboard;