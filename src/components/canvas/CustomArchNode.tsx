import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { 
  Globe, 
  Cpu, 
  Database, 
  Zap, 
  Radio, 
  HardDrive, 
  Cloud, 
  Key, 
  Activity, 
  Server, 
  Layers,
  ArrowRightLeft
} from 'lucide-react';
import type { NodeType } from '../../types/architecture';

const NODE_CONFIG: Record<NodeType, { icon: React.ElementType; color: string; bg: string; border: string }> = {
  'frontend': { icon: Globe, color: 'text-sky-400', bg: 'from-sky-950/60 to-blue-950/40', border: 'border-sky-500/40' },
  'api-gateway': { icon: ArrowRightLeft, color: 'text-indigo-400', bg: 'from-indigo-950/60 to-slate-950/40', border: 'border-indigo-500/40' },
  'auth': { icon: Key, color: 'text-amber-400', bg: 'from-amber-950/60 to-yellow-950/40', border: 'border-amber-500/40' },
  'microservice': { icon: Cpu, color: 'text-emerald-400', bg: 'from-emerald-950/60 to-teal-950/40', border: 'border-emerald-500/40' },
  'backend': { icon: Server, color: 'text-violet-400', bg: 'from-violet-950/60 to-purple-950/40', border: 'border-violet-500/40' },
  'database': { icon: Database, color: 'text-cyan-400', bg: 'from-cyan-950/60 to-blue-950/40', border: 'border-cyan-500/40' },
  'redis': { icon: Zap, color: 'text-rose-400', bg: 'from-rose-950/60 to-red-950/40', border: 'border-rose-500/40' },
  'kafka': { icon: Radio, color: 'text-orange-400', bg: 'from-orange-950/60 to-amber-950/40', border: 'border-orange-500/40' },
  'rabbitmq': { icon: Layers, color: 'text-orange-300', bg: 'from-orange-900/60 to-yellow-950/40', border: 'border-orange-400/40' },
  's3': { icon: HardDrive, color: 'text-lime-400', bg: 'from-lime-950/60 to-emerald-950/40', border: 'border-lime-500/40' },
  'cdn': { icon: Cloud, color: 'text-teal-400', bg: 'from-teal-950/60 to-cyan-950/40', border: 'border-teal-500/40' },
  'load-balancer': { icon: ArrowRightLeft, color: 'text-fuchsia-400', bg: 'from-fuchsia-950/60 to-purple-950/40', border: 'border-fuchsia-500/40' },
  'external-api': { icon: Globe, color: 'text-pink-400', bg: 'from-pink-950/60 to-rose-950/40', border: 'border-pink-500/40' },
  'monitoring': { icon: Activity, color: 'text-green-400', bg: 'from-green-950/60 to-emerald-950/40', border: 'border-green-500/40' }
};

export const CustomArchNode = memo(({ data, selected }: NodeProps) => {
  const nodeType = (data.type as NodeType) || 'microservice';
  const config = NODE_CONFIG[nodeType] || NODE_CONFIG['microservice'];
  const Icon = config.icon;

  return (
    <div
      className={`relative min-w-[210px] p-3.5 rounded-xl backdrop-blur-md bg-gradient-to-br ${config.bg} border ${
        selected ? 'border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.5)] scale-105' : config.border
      } transition-all duration-200 shadow-xl group`}
    >
      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-indigo-400 !border-2 !border-slate-900 shadow-md transition-all hover:scale-125"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-cyan-400 !border-2 !border-slate-900 shadow-md transition-all hover:scale-125"
      />
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!w-3 !h-3 !bg-purple-400 !border-2 !border-slate-900 shadow-md transition-all hover:scale-125"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!w-3 !h-3 !bg-emerald-400 !border-2 !border-slate-900 shadow-md transition-all hover:scale-125"
      />

      {/* Node Header */}
      <div className="flex items-center gap-2.5 mb-2">
        <div className={`p-2 rounded-lg bg-slate-900/80 border border-white/10 ${config.color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-white truncate group-hover:text-indigo-300 transition-colors">
            {String(data.name || 'Service Node')}
          </h4>
          <span className="text-[10px] font-mono tracking-wider uppercase text-slate-400">
            {nodeType} {data.port ? `:${data.port}` : ''}
          </span>
        </div>
      </div>

      {/* Technology Badge */}
      <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-300 bg-slate-900/60 px-2 py-0.5 rounded border border-white/5 truncate max-w-[150px]">
          {String(data.technology || 'Spring Boot / Node')}
        </span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
      </div>
    </div>
  );
});

CustomArchNode.displayName = 'CustomArchNode';
