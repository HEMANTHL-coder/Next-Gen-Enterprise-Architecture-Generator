import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PROMPT_TEMPLATES } from '../services/templates';
import { useArchitectureStore } from '../store/useArchitectureStore';
import { ArrowRight, Grid } from 'lucide-react';

export const TemplatesPage: React.FC = () => {
  const navigate = useNavigate();
  const { generate } = useArchitectureStore();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
          <Grid className="w-3.5 h-3.5" /> Architecture Templates Gallery
        </div>
        <h1 className="text-3xl font-extrabold text-white">Pre-Designed Enterprise Blueprint Templates</h1>
        <p className="text-xs text-slate-400 max-w-xl mx-auto">
          Explore curated reference architectures built following Cloud Native Computing Foundation (CNCF) standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROMPT_TEMPLATES.map((tmpl) => (
          <div
            key={tmpl.id}
            onClick={async () => {
              await generate(tmpl.promptText);
              navigate('/dashboard');
            }}
            className="glass-card p-6 rounded-2xl cursor-pointer space-y-4 hover:border-indigo-500/60 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                {tmpl.category}
              </span>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>

            <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
              {tmpl.title}
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{tmpl.description}</p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {tmpl.tags.map((tag, i) => (
                <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
