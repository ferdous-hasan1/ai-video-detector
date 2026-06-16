import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';

export default function UploadSection({ onUpload }) {
  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) {
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi']
    },
    maxFiles: 1
  });

  return (
    <div 
      {...getRootProps()} 
      className={`relative overflow-hidden p-12 mt-8 rounded-3xl border-2 border-dashed transition-all cursor-pointer backdrop-blur-xl
        ${isDragActive ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-white/5 hover:bg-white/10 hover:border-slate-500'}
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center space-y-4 text-center z-10 relative">
        <div className="p-4 bg-slate-800/50 rounded-full ring-1 ring-white/10">
          <UploadCloud className="w-10 h-10 text-blue-400" />
        </div>
        <div>
          <p className="text-xl font-medium text-white mb-1">
            {isDragActive ? "Drop the file to scan" : "Drag & drop your file here"}
          </p>
          <p className="text-sm text-slate-400">
            Supports MP4, MOV, JPG, PNG (Max 100MB)
          </p>
        </div>
        <button className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(37,99,235,0.5)]">
          Browse Files
        </button>
      </div>
    </div>
  );
}