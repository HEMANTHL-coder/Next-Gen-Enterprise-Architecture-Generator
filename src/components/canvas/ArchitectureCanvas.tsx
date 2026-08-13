import React, { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant
} from '@xyflow/react';
import type { Connection, Edge, Node } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { CustomArchNode } from './CustomArchNode';
import type { NodeType } from '../../types/architecture';
import { 
  Download, 
  FileJson, 
  Image, 
  Layers, 
  Sparkles, 
  Cpu
} from 'lucide-react';
import { downloadProjectZip } from '../../utils/zipGenerator';
import html2canvas from 'html2canvas';

const nodeTypes = {
  customNode: CustomArchNode
};

export const ArchitectureCanvas: React.FC = () => {
  const { currentArchitecture, selectedNodeId, setSelectedNodeId, toggleChat } = useArchitectureStore();

  const initialNodes: Node[] = useMemo(() => {
    if (!currentArchitecture) return [];
    return currentArchitecture.services.map((service) => ({
      id: service.id,
      type: 'customNode',
      position: { x: service.x || 100, y: service.y || 100 },
      data: {
        name: service.name,
        type: service.type,
        technology: service.technology,
        description: service.description,
        port: service.port
      }
    }));
  }, [currentArchitecture]);

  const initialEdges: Edge[] = useMemo(() => {
    if (!currentArchitecture) return [];
    return currentArchitecture.connections.map((conn) => ({
      id: conn.id,
      source: conn.source,
      target: conn.target,
      animated: conn.animated !== false,
      label: conn.label || conn.protocol,
      type: 'smoothstep',
      style: { stroke: '#6366f1', strokeWidth: 2 },
      labelStyle: { fill: '#cbd5e1', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#0f172a', fillOpacity: 0.9, rx: 4 }
    }));
  }, [currentArchitecture]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true, type: 'smoothstep' }, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId]
  );

  const selectedService = useMemo(() => {
    if (!selectedNodeId || !currentArchitecture) return null;
    return currentArchitecture.services.find((s) => s.id === selectedNodeId) || null;
  }, [selectedNodeId, currentArchitecture]);

  const handleExportPNG = async () => {
    const canvasElement = document.querySelector('.react-flow__renderer') as HTMLElement;
    if (canvasElement) {
      const canvas = await html2canvas(canvasElement);
      const link = document.createElement('a');
      link.download = `${currentArchitecture?.title || 'architecture'}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const handleExportJSON = () => {
    if (!currentArchitecture) return;
    const blob = new Blob([JSON.stringify(currentArchitecture, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = `${currentArchitecture.title.toLowerCase().replace(/\s+/g, '-')}.json`;
    link.href = URL.createObjectURL(blob);
    link.click();
  };

  return (
    <div className="relative w-full h-[calc(100vh-120px)] flex flex-col bg-[#090a10] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      {/* Canvas Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-[#0f121d]/90 backdrop-blur-md border-b border-white/10 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              {currentArchitecture?.title || 'System Architecture Canvas'}
            </h2>
            <p className="text-xs text-slate-400">
              Interactive 2D Drag-and-Drop Diagram • {nodes.length} Nodes • {edges.length} Connections
            </p>
          </div>
        </div>

        {/* Action Controls & Exporters */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleChat}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Refine with AI
          </button>

          <div className="h-6 w-px bg-white/10" />

          <button
            onClick={handleExportPNG}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-white/10 transition-colors"
          >
            <Image className="w-3.5 h-3.5" />
            PNG
          </button>

          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-white/10 transition-colors"
          >
            <FileJson className="w-3.5 h-3.5" />
            JSON
          </button>

          <button
            onClick={() => currentArchitecture && downloadProjectZip(currentArchitecture, 'Spring Boot')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-600/25 transition-all"
          >
            <Download className="w-4 h-4" />
            Download ZIP Project
          </button>
        </div>
      </div>

      {/* Main Canvas Area & Inspector */}
      <div className="relative flex-1 w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#334155" />
          <Controls />
          <MiniMap
            nodeColor={(node) => {
              switch ((node.data?.type as NodeType) || 'microservice') {
                case 'frontend': return '#38bdf8';
                case 'database': return '#22d3ee';
                case 'redis': return '#f43f5e';
                case 'kafka': return '#fb923c';
                default: return '#818cf8';
              }
            }}
          />
        </ReactFlow>

        {/* Selected Node Inspector Drawer */}
        {selectedService && (
          <div className="absolute top-4 right-4 w-80 p-5 rounded-2xl bg-[#0f121d]/95 backdrop-blur-xl border border-white/15 shadow-2xl z-20 transition-all">
            <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-400" />
                Node Inspector
              </h3>
              <button
                onClick={() => setSelectedNodeId(null)}
                className="text-slate-400 hover:text-white text-xs bg-slate-800 px-2 py-0.5 rounded"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block text-[10px] uppercase tracking-wider">Service Name</label>
                <p className="font-semibold text-white text-sm">{selectedService.name}</p>
              </div>

              <div>
                <label className="text-slate-400 block text-[10px] uppercase tracking-wider">Technology Stack</label>
                <span className="inline-block mt-0.5 px-2.5 py-1 rounded bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 font-mono text-xs">
                  {selectedService.technology}
                </span>
              </div>

              <div>
                <label className="text-slate-400 block text-[10px] uppercase tracking-wider">Description</label>
                <p className="text-slate-300 mt-0.5 leading-relaxed">{selectedService.description}</p>
              </div>

              {selectedService.port && (
                <div>
                  <label className="text-slate-400 block text-[10px] uppercase tracking-wider">Listening Port</label>
                  <p className="font-mono text-emerald-400 font-bold">:{selectedService.port}</p>
                </div>
              )}

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-slate-400">
                <span>Node ID</span>
                <code className="text-indigo-400">{selectedService.id}</code>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
