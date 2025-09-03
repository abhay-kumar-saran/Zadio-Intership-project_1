import React, { useState, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';
import { BarChart, LineChart, PieChart, Download, Settings, Palette } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

interface ChartBuilderProps {
  data: any[];
}

const ChartBuilder: React.FC<ChartBuilderProps> = ({ data }) => {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie' | 'doughnut'>('bar');
  const [xAxis, setXAxis] = useState('month');
  const [yAxis, setYAxis] = useState('sales');
  const [chartColor, setChartColor] = useState('blue');
  const chartRef = useRef<any>(null);

  const colorSchemes = {
    blue: ['rgba(59, 130, 246, 0.8)', 'rgba(147, 197, 253, 0.8)', 'rgba(191, 219, 254, 0.8)'],
    green: ['rgba(34, 197, 94, 0.8)', 'rgba(134, 239, 172, 0.8)', 'rgba(187, 247, 208, 0.8)'],
    purple: ['rgba(147, 51, 234, 0.8)', 'rgba(196, 181, 253, 0.8)', 'rgba(221, 214, 254, 0.8)'],
    orange: ['rgba(249, 115, 22, 0.8)', 'rgba(251, 191, 36, 0.8)', 'rgba(254, 215, 170, 0.8)']
  };

  const getChartData = () => {
    const labels = data.map(item => item[xAxis]);
    const values = data.map(item => item[yAxis]);

    if (chartType === 'pie' || chartType === 'doughnut') {
      return {
        labels,
        datasets: [{
          data: values,
          backgroundColor: colorSchemes[chartColor as keyof typeof colorSchemes],
          borderColor: colorSchemes[chartColor as keyof typeof colorSchemes].map(color => color.replace('0.8', '1')),
          borderWidth: 2
        }]
      };
    }

    return {
      labels,
      datasets: [{
        label: yAxis.charAt(0).toUpperCase() + yAxis.slice(1),
        data: values,
        backgroundColor: colorSchemes[chartColor as keyof typeof colorSchemes][0],
        borderColor: colorSchemes[chartColor as keyof typeof colorSchemes][0].replace('0.8', '1'),
        borderWidth: 2,
        fill: chartType === 'line' ? false : true
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: `${yAxis.charAt(0).toUpperCase() + yAxis.slice(1)} by ${xAxis.charAt(0).toUpperCase() + xAxis.slice(1)}`,
        font: { size: 16, weight: 'bold' }
      },
    },
    scales: chartType !== 'pie' && chartType !== 'doughnut' ? {
      y: {
        beginAtZero: true,
      },
    } : {},
  };

  const downloadChart = () => {
    if (chartRef.current) {
      const canvas = chartRef.current.canvas;
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `chart-${Date.now()}.png`;
      link.href = url;
      link.click();
    }
  };

  const chartTypes = [
    { type: 'bar', icon: BarChart, label: 'Bar Chart' },
    { type: 'line', icon: LineChart, label: 'Line Chart' },
    { type: 'pie', icon: PieChart, label: 'Pie Chart' },
    { type: 'doughnut', icon: PieChart, label: 'Doughnut Chart' }
  ];

  if (!data || data.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <BarChart className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">No Data Available</h2>
          <p className="text-slate-600">Please upload an Excel file to start creating charts.</p>
        </div>
      </div>
    );
  }

  const renderChart = () => {
    const chartData = getChartData();
    const props = { ref: chartRef, data: chartData, options: chartOptions };

    switch (chartType) {
      case 'line':
        return <Line {...props} />;
      case 'pie':
        return <Pie {...props} />;
      case 'doughnut':
        return <Doughnut {...props} />;
      default:
        return <Bar {...props} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Chart Builder</h1>
        <p className="text-slate-600">Create beautiful visualizations from your data</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Controls Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Chart Settings
            </h3>
            
            {/* Chart Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">Chart Type</label>
              <div className="grid grid-cols-2 gap-2">
                {chartTypes.map(({ type, icon: Icon, label }) => (
                  <button
                    key={type}
                    onClick={() => setChartType(type as any)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                      chartType === type
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 mx-auto mb-1" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Axis Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">X-Axis</label>
              <select
                value={xAxis}
                onChange={(e) => setXAxis(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {Object.keys(data[0] || {}).map(key => (
                  <option key={key} value={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">Y-Axis</label>
              <select
                value={yAxis}
                onChange={(e) => setYAxis(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {Object.keys(data[0] || {}).filter(key => typeof data[0][key] === 'number').map(key => (
                  <option key={key} value={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Color Scheme */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center">
                <Palette className="h-4 w-4 mr-1" />
                Color Scheme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(colorSchemes).map(([color, colors]) => (
                  <button
                    key={color}
                    onClick={() => setChartColor(color)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                      chartColor === color
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex space-x-1 mb-1">
                      {colors.map((c, i) => (
                        <div key={i} className="w-4 h-4 rounded" style={{ backgroundColor: c }}></div>
                      ))}
                    </div>
                    {color.charAt(0).toUpperCase() + color.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={downloadChart}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download Chart</span>
            </button>
          </div>
        </div>

        {/* Chart Display */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="h-96">
              {renderChart()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartBuilder;