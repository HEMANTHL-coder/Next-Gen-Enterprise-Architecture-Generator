import React from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { ShieldCheck, Zap, CheckCircle, AlertTriangle } from 'lucide-react';

export const CostSecurityAnalyzer: React.FC = () => {
  const { currentArchitecture } = useArchitectureStore();

  if (!currentArchitecture) return null;

  const { metrics, techRecommendations } = currentArchitecture;

  return (
    <div className="space-y-6">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0f121d] border border-indigo-500/30 shadow-xl space-y-2">
          <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider block">Security Score</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{metrics.securityScore}</span>
            <span className="text-sm text-slate-400">/ 100</span>
          </div>
          <p className="text-[11px] text-emerald-400 font-medium">✔ Enterprise JWT & TLS Enabled</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0f121d] border border-cyan-500/30 shadow-xl space-y-2">
          <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider block">Scalability Score</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{metrics.scalabilityScore}</span>
            <span className="text-sm text-slate-400">/ 100</span>
          </div>
          <p className="text-[11px] text-cyan-400 font-medium">✔ K8s Horizontal Pod Autoscaler</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0f121d] border border-purple-500/30 shadow-xl space-y-2">
          <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider block">Complexity Rating</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{metrics.complexityScore}</span>
            <span className="text-sm text-slate-400">/ 100</span>
          </div>
          <p className="text-[11px] text-purple-300 font-medium">Moderate Microservice Overhead</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0f121d] border border-emerald-500/30 shadow-xl space-y-2">
          <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider block">Est. Cloud Cost</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white">${metrics.estimatedCostUSD}</span>
            <span className="text-xs text-slate-400">/ mo</span>
          </div>
          <p className="text-[11px] text-slate-400">AWS / GCP Cluster infra estimation</p>
        </div>
      </div>

      {/* Security Audit Recommendations */}
      <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          Architectural Security Audit & Best Practices
        </h3>

        <div className="space-y-2.5">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-white">Centralized OAuth2 / JWT Auth Service</h4>
              <p className="text-xs text-slate-300">Spring Security handles stateless token validation at API Gateway level before routing requests.</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-white">Rate Limiting & DDoS Prevention</h4>
              <p className="text-xs text-slate-300">Redis sliding-window rate limiter configured at gateway to stop brute-force & API abuse.</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-200">Secrets Management Rationale</h4>
              <p className="text-xs text-slate-300">Store database credentials and Stripe private API keys in HashiCorp Vault or AWS Secrets Manager rather than plaintext environment variables.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Rationale Table */}
      <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          Technology Rationale & Trade-off Analysis
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="pb-3">Category</th>
                <th className="pb-3">Chosen Tech</th>
                <th className="pb-3">Architectural Rationale</th>
                <th className="pb-3">Alternative Stack</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {techRecommendations.map((rec, i) => (
                <tr key={i} className="hover:bg-slate-900/40">
                  <td className="py-3 font-semibold text-white">{rec.category}</td>
                  <td className="py-3 text-indigo-400 font-semibold">{rec.name}</td>
                  <td className="py-3 pr-4 leading-relaxed text-slate-300">{rec.reason}</td>
                  <td className="py-3 text-slate-400 italic">{rec.alternative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
