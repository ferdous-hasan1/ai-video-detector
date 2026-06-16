import { motion } from 'framer-motion';
import { ScanFace } from 'lucide-react';

export default function AnalysisState({ file }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center py-20 space-y-8"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
        <div className="w-32 h-32 border-4 border-slate-800 border-t-blue-500 rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <ScanFace className="w-10 h-10 text-blue-400 animate-pulse" />
        </div>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-white">Analyzing Media...</h2>
        <p className="text-slate-400 text-sm">
          Running deep neural networks on <span className="font-mono text-slate-300">{file?.name || 'media_file'}</span>
        </p>
      </div>

      <div className="w-full max-w-md h-2 bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>
    </motion.div>
  );
}