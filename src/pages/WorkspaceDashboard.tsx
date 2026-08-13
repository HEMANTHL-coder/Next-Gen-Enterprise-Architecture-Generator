import React, { useEffect, useState } from 'react';
import { useArchitectureStore } from '../store/useArchitectureStore';
import { useAuthStore } from '../store/useAuthStore';
import { ArchitectureCanvas } from '../components/canvas/ArchitectureCanvas';
import { HighLowLevelDesign } from '../components/views/HighLowLevelDesign';
import { ErDiagramView } from '../components/views/ErDiagramView';
import { ApiFlowView } from '../components/views/ApiFlowView';
import { DeploymentView } from '../components/views/DeploymentView';
import { CodeViewer } from '../components/views/CodeViewer';
import { CostSecurityAnalyzer } from '../components/views/CostSecurityAnalyzer';
import { AIChatDrawer } from '../components/views/AIChatDrawer';
import { 
  Sparkles, 
  Layers, 
  Database, 
  Network, 
  Container, 
  Code, 
  ShieldCheck, 
  FolderGit2, 
  Search,
  Trash2,
  Download,
  Loader2
} from 'lucide-react';
import { downloadProjectZip } from '../utils/zipGenerator';

export const WorkspaceDashboard: React.FC = () => {
  const {
    currentArchitecture,
    savedProjects,
    isGenerating,
    activeView,
    generate,
    setCurrentArchitecture,
    setActiveView,
    deleteProject,
    loadInitialTemplate
  } = useArchitectureStore();

  const { geminiApiKey } = useAuthStore();
  const [promptText, setPromptText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadInitialTemplate();
  }, []);

  const handleGenerateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    await generate(promptText, geminiApiKey);
  };

  const filteredProjects = savedProjects.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.prompt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-12 pt-4 px-4 sm:px-6 max-w-[1600px] mx-auto space-y-6">
      {/* Top Prompt Input Section */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-2xl space-y-4">
        <form onSubmit={handleGenerateSubmit} className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Enter Natural Language System Requirements</span>
            </div>
            {isGenerating && (
              <span className="flex items-center gap-2 text-xs font-semibold text-indigo-400 animate-pulse">
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing Prompt & Generating Architecture...
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Example: Create an e-commerce application with microservices, payment gateway, inventory service, user auth, Redis, Kafka, Docker & Kubernetes..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate AI Arch
            </button>
          </div>
        </form>

        {/* View Tabs Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveView('canvas')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'canvas'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" /> 2D Canvas
            </button>

            <button
              onClick={() => setActiveView('high-level')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'high-level'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <FolderGit2 className="w-4 h-4" /> High/Low Design
            </button>

            <button
              onClick={() => setActiveView('er-diagram')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'er-diagram'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <Database className="w-4 h-4" /> DB & ER Diagram
            </button>

            <button
              onClick={() => setActiveView('apis')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'apis'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <Network className="w-4 h-4" /> REST APIs
            </button>

            <button
              onClick={() => setActiveView('deployment')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'deployment'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <Container className="w-4 h-4" /> Deployment
            </button>

            <button
              onClick={() => setActiveView('code')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'code'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-4 h-4" /> Boilerplate Code
            </button>

            <button
              onClick={() => setActiveView('cost-security')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeView === 'cost-security'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Cost & Audit
            </button>
          </div>

          {currentArchitecture && (
            <button
              onClick={() => downloadProjectZip(currentArchitecture, 'Spring Boot')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/25 transition-all"
            >
              <Download className="w-4 h-4" /> Export ZIP
            </button>
          )}
        </div>
      </div>

      {/* Main View Display Area & Saved Projects Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left / Saved Projects Sidebar */}
        <div className="lg:col-span-1 p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-4 max-h-[calc(100vh-220px)] flex flex-col overflow-hidden">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Saved Architectures</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300">
              {savedProjects.length} Projects
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setCurrentArchitecture(project)}
                className={`p-3 rounded-xl border transition-all cursor-pointer group ${
                  currentArchitecture?.id === project.id
                    ? 'bg-indigo-950/60 border-indigo-500/60 shadow-lg'
                    : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-white truncate max-w-[170px] group-hover:text-indigo-300">
                    {project.title}
                  </h4>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteProject(project.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition-opacity p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{project.prompt}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Active View Content Area */}
        <div className="lg:col-span-3">
          {activeView === 'canvas' && <ArchitectureCanvas />}
          {activeView === 'high-level' && <HighLowLevelDesign />}
          {activeView === 'er-diagram' && <ErDiagramView />}
          {activeView === 'apis' && <ApiFlowView />}
          {activeView === 'deployment' && <DeploymentView />}
          {activeView === 'code' && <CodeViewer />}
          {activeView === 'cost-security' && <CostSecurityAnalyzer />}
        </div>
      </div>

      <AIChatDrawer />
    </div>
  );
};
