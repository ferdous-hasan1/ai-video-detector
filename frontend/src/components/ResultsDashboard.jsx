import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Info, RefreshCw, FileVideo } from 'lucide-react';

export default function ResultsDashboard({ results, file, onReset }) {
  const isLikelyAI = results.ai_probability > 75;
  const isAuthentic = results.ai_probability < 25;
  
  let verdictColor = "text-yellow-400";
  let verdictBg = "bg-yellow-400/10 border-yellow-400/20";
  let Icon = Info;

  if (isLikelyAI) {
    verdictColor = "text-red-400";
    verdictBg = "bg-red-400/10 border-red-400/20";
    Icon = AlertTriangle;
  } else if (isAuthentic) {
    verdictColor = "text-green-400";
    verdictBg = "bg-green-400/10 border-green-400/20";
    Icon = CheckCircle;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-6"
    >
      <div className="flex justify-between items-center pb-4 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold">Analysis Complete</h2>
          <p className="text-slate-400 flex items-center gap-2 mt-1 text-sm">
            <FileVideo className="w-4 h-4" /> {file?.name || 'video_sample.mp4'}
          </p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-sm font-medium border border-white/10"
        >
          <RefreshCw className="w-4 h-4" /> Analyze Another
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg flex flex-col items-center justify-center space-y-4">
          <h3 className="text-slate-400 text-sm font-medium">AI Probability Score</h3>
          <div className="relative flex items-center justify-center w-40 h-40">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`${isLikelyAI ? 'text-red-500' : isAuthentic ? 'text-green-500' : 'text-yellow-500'}`}
                strokeDasharray={`${results.ai_probability}, 100`}
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute text-3xl font-bold">
              {results.ai_probability.toFixed(1)}<span className="text-lg text-slate-400">%</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-6">
          <div className={`p-6 rounded-2xl border backdrop-blur-lg flex items-center gap-4 ${verdictBg}`}>
            <Icon className={`w-8 h-8 ${verdictColor}`} />
            <div>
              <p className="text-sm text-slate-300">Final Verdict</p>
              <h3 className={`text-2xl font-bold ${verdictColor}`}>{results.verdict}</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 flex-grow">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Frames Analyzed</p>
              <p className="text-2xl font-mono">{results.frames_analyzed}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Duration</p>
              <p className="text-2xl font-mono">{results.metadata?.duration || 0}s</p>
            </div>
            <div className="col-span-2 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Technical Metadata</p>
              <div className="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg font-mono text-sm">
                <span className="text-slate-400">FPS / Total Frames</span>
                <span>{results.metadata?.fps || 0} fps / {results.metadata?.frames || 0} frames</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}