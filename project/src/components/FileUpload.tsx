import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (data: any[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [fileName, setFileName] = useState<string>('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setFileName(file.name);
      setUploadStatus('uploading');
      
      // Simulate file processing
      setTimeout(() => {
        // Mock data for demonstration
        const mockData = [
          { month: 'Jan', sales: 1200, profit: 300, expenses: 900 },
          { month: 'Feb', sales: 1900, profit: 500, expenses: 1400 },
          { month: 'Mar', sales: 3000, profit: 800, expenses: 2200 },
          { month: 'Apr', sales: 2500, profit: 700, expenses: 1800 },
          { month: 'May', sales: 3200, profit: 900, expenses: 2300 },
          { month: 'Jun', sales: 2800, profit: 750, expenses: 2050 }
        ];
        
        setUploadStatus('success');
        onFileUpload(mockData);
      }, 2000);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    multiple: false
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Upload Excel File</h1>
        <p className="text-slate-600 text-lg">
          Upload your Excel file to start creating beautiful visualizations
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
            isDragActive
              ? 'border-blue-500 bg-blue-50'
              : uploadStatus === 'success'
              ? 'border-green-500 bg-green-50'
              : uploadStatus === 'error'
              ? 'border-red-500 bg-red-50'
              : 'border-slate-300 hover:border-slate-400'
          }`}
        >
          <input {...getInputProps()} />
          
          {uploadStatus === 'idle' && (
            <>
              <Upload className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <p className="text-xl font-semibold text-slate-900 mb-2">
                {isDragActive ? 'Drop your file here' : 'Drag & drop your Excel file'}
              </p>
              <p className="text-slate-600 mb-4">or click to browse</p>
              <p className="text-sm text-slate-500">Supports .xlsx and .xls files</p>
            </>
          )}
          
          {uploadStatus === 'uploading' && (
            <>
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Processing file...</p>
              <p className="text-slate-600">{fileName}</p>
            </>
          )}
          
          {uploadStatus === 'success' && (
            <>
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <p className="text-xl font-semibold text-slate-900 mb-2">File uploaded successfully!</p>
              <p className="text-slate-600">{fileName}</p>
            </>
          )}
          
          {uploadStatus === 'error' && (
            <>
              <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <p className="text-xl font-semibold text-slate-900 mb-2">Upload failed</p>
              <p className="text-slate-600">Please try again</p>
            </>
          )}
        </div>

        {uploadStatus === 'success' && (
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
            <h3 className="text-lg font-semibold text-green-900 mb-2">File Details</h3>
            <div className="space-y-2 text-sm text-green-800">
              <p><strong>File:</strong> {fileName}</p>
              <p><strong>Rows:</strong> 6</p>
              <p><strong>Columns:</strong> 4</p>
              <p><strong>Status:</strong> Ready for visualization</p>
            </div>
          </div>
        )}

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-xl">
            <FileSpreadsheet className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">Excel Files</h3>
            <p className="text-sm text-slate-600">Support for .xlsx and .xls formats</p>
          </div>
          
          <div className="text-center p-6 bg-green-50 rounded-xl">
            <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">Auto Processing</h3>
            <p className="text-sm text-slate-600">Automatic data extraction and validation</p>
          </div>
          
          <div className="text-center p-6 bg-purple-50 rounded-xl">
            <Upload className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">Secure Upload</h3>
            <p className="text-sm text-slate-600">Your data is encrypted and secure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;