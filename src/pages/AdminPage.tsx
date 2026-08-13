import React from 'react';
import { BarChart3, Activity, Zap } from 'lucide-react';

export const AdminPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8 text-slate-200">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            Admin Platform Analytics & System Health
          </h1>
          <p className="text-xs text-slate-400">Real-time statistics for AI prompt engine, active sessions & infrastructure</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          All Services Operational
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-2">
          <span className="text-xs text-slate-400 uppercase tracking-wider block">Total AI Prompts</span>
          <p className="text-3xl font-extrabold text-white">14,289</p>
          <span className="text-[11px] text-emerald-400 font-medium">↑ +18.4% this week</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-2">
          <span className="text-xs text-slate-400 uppercase tracking-wider block">Active Architect Users</span>
          <p className="text-3xl font-extrabold text-white">3,892</p>
          <span className="text-[11px] text-emerald-400 font-medium">↑ +12% active sessions</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-2">
          <span className="text-xs text-slate-400 uppercase tracking-wider block">ZIP Downloads</span>
          <p className="text-3xl font-extrabold text-white">9,120</p>
          <span className="text-[11px] text-indigo-400 font-medium">Spring Boot #1 choice</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0f121d] border border-white/10 space-y-2">
          <span className="text-xs text-slate-400 uppercase tracking-wider block">AI Inference Latency</span>
          <p className="text-3xl font-extrabold text-white">184 ms</p>
          <span className="text-[11px] text-emerald-400 font-medium">Sub-second response</span>
        </div>
      </div>

      {/* Popular Technologies Chart Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            Popular Stack Distribution
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Spring Boot 3 (Java 21)</span>
                <span className="font-bold text-indigo-400">42%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: '42%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Node.js Express / NestJS</span>
                <span className="font-bold text-cyan-400">28%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: '28%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Python FastAPI / Django</span>
                <span className="font-bold text-purple-400">18%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-purple-400 rounded-full" style={{ width: '18%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Next.js Full-Stack</span>
                <span className="font-bold text-emerald-400">12%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: '12%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* System Infrastructure Health */}
        <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Infrastructure & Memory Health
          </h3>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
              <span className="text-slate-400">Memory Usage</span>
              <p className="text-lg font-bold text-white">1.4 GB / 8 GB</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
              <span className="text-slate-400">Active DB Connections</span>
              <p className="text-lg font-bold text-emerald-400">24 Pool Connections</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
              <span className="text-slate-400">Uptime Metric</span>
              <p className="text-lg font-bold text-white">99.99%</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
              <span className="text-slate-400">Cache Hit Ratio</span>
              <p className="text-lg font-bold text-cyan-400">96.8% Hit Rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
