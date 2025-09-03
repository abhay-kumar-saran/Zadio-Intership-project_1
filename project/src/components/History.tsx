import React from 'react';
import { Calendar, Download, BarChart, LineChart, PieChart, Eye } from 'lucide-react';

const History: React.FC = () => {
  const historyData = [
    {
      id: 1,
      fileName: 'Sales_Data_Q1.xlsx',
      chartType: 'bar',
      createdAt: '2024-06-20',
      downloads: 5,
      preview: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=300&h=200'
    },
    {
      id: 2,
      fileName: 'Marketing_Analytics.xlsx',
      chartType: 'line',
      createdAt: '2024-06-18',
      downloads: 3,
      preview: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=300&h=200'
    },
    {
      id: 3,
      fileName: 'Budget_Overview.xlsx',
      chartType: 'pie',
      createdAt: '2024-06-15',
      downloads: 8,
      preview: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=300&h=200'
    },
    {
      id: 4,
      fileName: 'Employee_Performance.xlsx',
      chartType: 'bar',
      createdAt: '2024-06-12',
      downloads: 2,
      preview: 'https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=300&h=200'
    }
  ];

  const getChartIcon = (type: string) => {
    switch (type) {
      case 'line':
        return <LineChart className="h-4 w-4" />;
      case 'pie':
        return <PieChart className="h-4 w-4" />;
      default:
        return <BarChart className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Analysis History</h1>
        <p className="text-slate-600">View and manage your previous data analyses and visualizations</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Recent Analyses</h2>
        </div>

        <div className="divide-y divide-slate-200">
          {historyData.map((item) => (
            <div key={item.id} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <img
                      src={item.preview}
                      alt="Chart preview"
                      className="w-16 h-16 rounded-lg object-cover border border-slate-200"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">{item.fileName}</h3>
                    <div className="flex items-center space-x-4 text-sm text-slate-600">
                      <span className="flex items-center space-x-1">
                        {getChartIcon(item.chartType)}
                        <span>{item.chartType.charAt(0).toUpperCase() + item.chartType.slice(1)} Chart</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Download className="h-4 w-4" />
                        <span>{item.downloads} downloads</span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                    <Eye className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">12</div>
          <div className="text-slate-600">Total Analyses</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">18</div>
          <div className="text-slate-600">Charts Created</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">25</div>
          <div className="text-slate-600">Downloads</div>
        </div>
      </div>
    </div>
  );
};

export default History;