import React from 'react';
import { Check, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
          <Zap className="w-3.5 h-3.5" /> Pricing Plans
        </div>
        <h1 className="text-4xl font-extrabold text-white">Simple, Transparent Pricing</h1>
        <p className="text-xs text-slate-400 max-w-xl mx-auto">
          Scale your enterprise system architecture workflow with unlimited diagrams, ZIP code generation, and AI assistant co-pilot.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Developer Free Tier */}
        <div className="glass-card p-8 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Developer</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-white">$0</span>
              <span className="text-xs text-slate-400">/ forever</span>
            </div>
            <p className="text-xs text-slate-400">Perfect for individual developers exploring architecture designs.</p>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-400" /> 10 Architectures / month
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-400" /> 2D React Flow Diagramming
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-400" /> Database & ER Diagrams
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-400" /> PNG & JSON Exports
              </li>
            </ul>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
          >
            Get Started Free
          </button>
        </div>

        {/* Architect Pro Tier */}
        <div className="glass-card p-8 rounded-2xl space-y-6 flex flex-col justify-between border-indigo-500/60 shadow-[0_0_30px_rgba(99,102,241,0.2)] relative">
          <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
            Most Popular
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Architect Pro</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-white">$29</span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>
            <p className="text-xs text-slate-400">For senior engineers & startup architects building production stacks.</p>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Unlimited AI Generations
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Downloadable Full-Stack ZIP Codebases
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> AI Co-Pilot Chat Assistant
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Security & Cloud Cost Estimator
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Custom Gemini API Key Support
              </li>
            </ul>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30"
          >
            Upgrade to Pro
          </button>
        </div>

        {/* Enterprise Tier */}
        <div className="glass-card p-8 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Enterprise</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-white">$99</span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>
            <p className="text-xs text-slate-400">For enterprise organization teams with custom SSO & team workspaces.</p>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-cyan-400" /> Everything in Pro Tier
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-cyan-400" /> Real-time Team Collaboration
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-cyan-400" /> Custom Spring Boot Corporate Templates
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-cyan-400" /> Dedicated SLA Support
              </li>
            </ul>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
          >
            Contact Enterprise
          </button>
        </div>
      </div>
    </div>
  );
};
