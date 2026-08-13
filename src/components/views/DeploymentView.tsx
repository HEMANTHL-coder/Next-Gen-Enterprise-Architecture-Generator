import React, { useState } from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { Container, Cloud, GitBranch, Copy, Check } from 'lucide-react';

export const DeploymentView: React.FC = () => {
  const { currentArchitecture } = useArchitectureStore();
  const [tab, setTab] = useState<'docker' | 'k8s' | 'cicd'>('docker');
  const [copied, setCopied] = useState(false);

  if (!currentArchitecture) return null;

  const getActiveCode = () => {
    switch (tab) {
      case 'docker': return currentArchitecture.deployment.dockerCompose;
      case 'k8s': return currentArchitecture.deployment.k8sManifests;
      case 'cicd': return currentArchitecture.deployment.cicdPipeline;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-5">
      {/* Header Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('docker')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'docker'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            <Container className="w-4 h-4 text-sky-400" />
            Docker Compose
          </button>

          <button
            onClick={() => setTab('k8s')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'k8s'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            <Cloud className="w-4 h-4 text-blue-400" />
            Kubernetes Manifests
          </button>

          <button
            onClick={() => setTab('cicd')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'cicd'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            <GitBranch className="w-4 h-4 text-amber-400" />
            GitHub Actions CI/CD
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-white/10 transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied YAML!' : 'Copy Config'}
        </button>
      </div>

      {/* Code Editor Preview */}
      <div className="relative rounded-xl bg-[#090a10] border border-white/10 p-4 font-mono text-xs text-emerald-400 overflow-x-auto min-h-[350px]">
        <pre>{getActiveCode()}</pre>
      </div>
    </div>
  );
};
