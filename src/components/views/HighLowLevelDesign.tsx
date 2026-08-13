import React from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { Layers, Server, Network } from 'lucide-react';

export const HighLowLevelDesign: React.FC = () => {
  const { currentArchitecture } = useArchitectureStore();

  if (!currentArchitecture) return null;

  return (
    <div className="space-y-6">
      {/* High-Level System Architecture Summary */}
      <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">{currentArchitecture.title}</h2>
              <p className="text-xs text-slate-400">High-Level Topology & Microservices Boundary Design</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
            <span className="text-slate-400 font-semibold uppercase tracking-wider block">Total Services</span>
            <p className="text-2xl font-black text-white">{currentArchitecture.services.length} Microservices</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
            <span className="text-slate-400 font-semibold uppercase tracking-wider block">Communication Links</span>
            <p className="text-2xl font-black text-indigo-400">{currentArchitecture.connections.length} Protocol Connections</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
            <span className="text-slate-400 font-semibold uppercase tracking-wider block">Est. Cloud Hosting</span>
            <p className="text-2xl font-black text-emerald-400">${currentArchitecture.metrics.estimatedCostUSD} USD / month</p>
          </div>
        </div>
      </div>

      {/* Low-Level Microservices Breakdown */}
      <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Server className="w-5 h-5 text-indigo-400" />
          Low-Level Component Specifications ({currentArchitecture.services.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentArchitecture.services.map((service) => (
            <div key={service.id} className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-2 hover:border-white/20 transition-all">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-400" />
                  {service.name}
                </h4>
                {service.port && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                    Port :{service.port}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">Tech Stack:</span>
                <span className="font-mono text-cyan-300 font-semibold">{service.technology}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{service.description}</p>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                <span className="capitalize">Type: {service.type}</span>
                <code className="text-indigo-400">ID: {service.id}</code>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inter-Service Protocol & Connection Matrix */}
      <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Network className="w-5 h-5 text-cyan-400" />
          Inter-Service Protocol & Network Routing Table
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="pb-3">Source Node</th>
                <th className="pb-3">Target Node</th>
                <th className="pb-3">Protocol / Transport</th>
                <th className="pb-3">Action Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {currentArchitecture.connections.map((conn) => (
                <tr key={conn.id} className="hover:bg-slate-900/40">
                  <td className="py-3 font-semibold text-white">{conn.source}</td>
                  <td className="py-3 font-semibold text-white">{conn.target}</td>
                  <td className="py-3 font-mono text-indigo-400">{conn.protocol}</td>
                  <td className="py-3 text-slate-400">{conn.label || 'Direct Call'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
