import React, { useState } from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { Network, Lock, Send } from 'lucide-react';

export const ApiFlowView: React.FC = () => {
  const { currentArchitecture } = useArchitectureStore();
  const [selectedApiId, setSelectedApiId] = useState<string | null>(
    currentArchitecture?.apiEndpoints[0]?.id || null
  );
  const [testResult, setTestResult] = useState<string | null>(null);

  if (!currentArchitecture || !currentArchitecture.apiEndpoints.length) {
    return <div className="p-8 text-center text-slate-400">No REST API specifications generated yet.</div>;
  }

  const selectedApi = currentArchitecture.apiEndpoints.find((a) => a.id === selectedApiId) || currentArchitecture.apiEndpoints[0];

  const handleTestApi = () => {
    setTestResult('Sending mock HTTP request...');
    setTimeout(() => {
      setTestResult(selectedApi.responsePayload || '{\n  "status": "200 OK",\n  "data": { "success": true }\n}');
    }, 400);
  };

  const getMethodBadgeClass = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-emerald-950 text-emerald-400 border-emerald-500/40';
      case 'POST': return 'bg-indigo-950 text-indigo-400 border-indigo-500/40';
      case 'PUT': return 'bg-amber-950 text-amber-400 border-amber-500/40';
      case 'DELETE': return 'bg-rose-950 text-rose-400 border-rose-500/40';
      default: return 'bg-slate-800 text-slate-300';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Endpoints List */}
      <div className="lg:col-span-1 p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
          <Network className="w-5 h-5 text-indigo-400" />
          Generated REST Endpoints ({currentArchitecture.apiEndpoints.length})
        </h3>

        <div className="space-y-2">
          {currentArchitecture.apiEndpoints.map((api) => (
            <div
              key={api.id}
              onClick={() => {
                setSelectedApiId(api.id);
                setTestResult(null);
              }}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                selectedApiId === api.id
                  ? 'bg-indigo-950/60 border-indigo-500/60 shadow-lg'
                  : 'bg-slate-900/60 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border font-mono ${getMethodBadgeClass(api.method)}`}>
                  {api.method}
                </span>
                <span className="text-xs font-mono text-white truncate font-semibold">{api.path}</span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">{api.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected API Spec & Testing Playground */}
      <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold px-3 py-1 rounded-lg border font-mono ${getMethodBadgeClass(selectedApi.method)}`}>
              {selectedApi.method}
            </span>
            <span className="text-lg font-mono font-bold text-white">{selectedApi.path}</span>
          </div>

          <div className="flex items-center gap-2">
            {selectedApi.authRequired && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-500/30">
                <Lock className="w-3 h-3" /> JWT Bearer Required
              </span>
            )}
            <button
              onClick={handleTestApi}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Test API Endpoint
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Summary Rationale</label>
          <p className="text-sm text-slate-200">{selectedApi.summary}</p>
        </div>

        {selectedApi.requestPayload && (
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Request Payload (JSON)</label>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-sky-300 overflow-x-auto">
              {selectedApi.requestPayload}
            </pre>
          </div>
        )}

        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Response Payload (200 OK)</label>
          <pre className="p-3.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-emerald-300 overflow-x-auto min-h-[120px]">
            {testResult || selectedApi.responsePayload || '{\n  "status": "SUCCESS"\n}'}
          </pre>
        </div>
      </div>
    </div>
  );
};
