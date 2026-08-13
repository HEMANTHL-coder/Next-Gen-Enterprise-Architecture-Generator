import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Database, 
  Download
} from 'lucide-react';
import { PROMPT_TEMPLATES } from '../services/templates';
import { useArchitectureStore } from '../store/useArchitectureStore';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { generate } = useArchitectureStore();
  const [promptInput, setPromptInput] = useState(
    'Create an e-commerce application with microservices, payment gateway, inventory service, user authentication, Redis caching, Kafka messaging, Docker deployment, and Kubernetes.'
  );

  const handleLaunchGenerator = async () => {
    if (promptInput.trim()) {
      await generate(promptInput);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen text-slate-100 space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 px-6 max-w-6xl mx-auto text-center space-y-8">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-cyan-500/20 blur-[120px] rounded-full -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Next-Gen Enterprise Architecture Generator</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl mx-auto">
          Turn English Prompts into <br />
          <span className="gradient-text">Production System Architectures</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Instantly generate interactive 2D diagrams, microservice relations, database schemas, REST APIs, 
          cloud infrastructure manifests, and downloadable full-stack ZIP boilerplate code.
        </p>

        {/* Hero Interactive Prompt Box */}
        <div className="max-w-3xl mx-auto p-3 rounded-2xl bg-[#0f121d]/90 backdrop-blur-xl border border-white/15 shadow-2xl space-y-3">
          <textarea
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            rows={3}
            className="w-full p-4 rounded-xl bg-slate-950/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none font-sans"
            placeholder="Describe your system requirements in natural language..."
          />

          <div className="flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Spring Boot • Node.js • React Flow • K8s</span>
            </div>

            <button
              onClick={handleLaunchGenerator}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              Generate Architecture
            </button>
          </div>
        </div>
      </section>

      {/* Architecture Showcase Gallery */}
      <section className="max-w-6xl mx-auto px-6 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Pre-Built Enterprise System Templates</h2>
          <p className="text-xs text-slate-400">Click any architecture template to load directly into the workspace</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROMPT_TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.id}
              onClick={async () => {
                await generate(tmpl.promptText);
                navigate('/dashboard');
              }}
              className="glass-card p-6 rounded-2xl cursor-pointer space-y-4 group hover:border-indigo-500/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                  {tmpl.category}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                {tmpl.title}
              </h3>

              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                {tmpl.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {tmpl.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Feature Cards */}
      <section className="max-w-6xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white">Everything You Need for Enterprise Design</h2>
          <p className="text-sm text-slate-400">From microservices topology to ready-to-deploy docker files</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-3">
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Interactive React Flow Canvas</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Draggable 2D nodes, custom handles, color-coded protocol links (REST, gRPC, Kafka, Redis), and zoom mini-map.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-3">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Automated DB & ER Design</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Generates table schemas, primary keys, foreign keys, relationships, and copyable DDL SQL statements.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-3">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Downloadable ZIP Codebases</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Export complete ready-to-run multi-file project archives with Dockerfile, docker-compose, and GitHub Actions.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 pt-12 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="font-bold text-slate-300">AutoArch AI</span> © 2026 Enterprise Systems.
        </div>
        <div className="flex items-center gap-6">
          <span>Spring Boot 3</span>
          <span>Java 21</span>
          <span>React Flow</span>
          <span>Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
};
