import React, { useState } from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { Code, Download, FileText, Folder, Check, Copy } from 'lucide-react';
import { downloadProjectZip } from '../../utils/zipGenerator';

export const CodeViewer: React.FC = () => {
  const { currentArchitecture } = useArchitectureStore();
  const [selectedStack, setSelectedStack] = useState<string>('Spring Boot');
  const [selectedFileIdx, setSelectedFileIdx] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  if (!currentArchitecture || !currentArchitecture.boilerplates.length) {
    return <div className="p-8 text-center text-slate-400">No source code boilerplates available.</div>;
  }

  const activeBoilerplate =
    currentArchitecture.boilerplates.find((b) => b.stack === selectedStack) || currentArchitecture.boilerplates[0];

  const activeFile = activeBoilerplate.files[selectedFileIdx] || activeBoilerplate.files[0];

  const handleCopyCode = () => {
    if (activeFile) {
      navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar - Stack Selector & Files Tree */}
      <div className="lg:col-span-1 p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-4">
        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2 font-bold">
            Select Tech Stack
          </label>
          <div className="space-y-1.5">
            {['Spring Boot', 'Node.js Express', 'NestJS', 'Python FastAPI', 'Next.js'].map((stack) => (
              <button
                key={stack}
                onClick={() => {
                  setSelectedStack(stack);
                  setSelectedFileIdx(0);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedStack === stack
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {stack}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-white/10">
          <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2 font-bold flex items-center gap-1.5">
            <Folder className="w-3.5 h-3.5 text-indigo-400" /> Project Files
          </label>
          <div className="space-y-1">
            {activeBoilerplate.files.map((file, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedFileIdx(idx)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-mono truncate transition-all flex items-center gap-2 ${
                  selectedFileIdx === idx
                    ? 'bg-indigo-950/80 border border-indigo-500/40 text-indigo-300'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                <span className="truncate">{file.path}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => downloadProjectZip(currentArchitecture, selectedStack)}
          className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all"
        >
          <Download className="w-4 h-4" /> Download ZIP
        </button>
      </div>

      {/* Main Code Editor Window */}
      <div className="lg:col-span-3 p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-4 flex flex-col">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-indigo-300 bg-slate-950 px-3 py-1 rounded-lg border border-white/10">
            <Code className="w-4 h-4 text-indigo-400" />
            <span>{activeFile.path}</span>
          </div>

          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-white/10 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied File!' : 'Copy Code'}
          </button>
        </div>

        <div className="flex-1 rounded-xl bg-[#090a10] border border-white/10 p-4 font-mono text-xs text-slate-200 overflow-x-auto min-h-[400px]">
          <pre>{activeFile.content}</pre>
        </div>
      </div>
    </div>
  );
};
