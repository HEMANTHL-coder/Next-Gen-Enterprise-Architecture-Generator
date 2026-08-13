import { create } from 'zustand';
import type { GeneratedArchitecture, ChatMessage } from '../types/architecture';
import { generateArchitectureFromPrompt } from '../services/aiEngine';
import { PROMPT_TEMPLATES } from '../services/templates';

interface ArchitectureState {
  currentArchitecture: GeneratedArchitecture | null;
  savedProjects: GeneratedArchitecture[];
  isGenerating: boolean;
  activeView: 'canvas' | 'high-level' | 'low-level' | 'er-diagram' | 'apis' | 'deployment' | 'code' | 'cost-security';
  selectedNodeId: string | null;
  chatMessages: ChatMessage[];
  isChatOpen: boolean;

  // Actions
  generate: (prompt: string, apiKey?: string) => Promise<void>;
  setCurrentArchitecture: (arch: GeneratedArchitecture) => void;
  setActiveView: (view: ArchitectureState['activeView']) => void;
  setSelectedNodeId: (id: string | null) => void;
  saveProject: (arch: GeneratedArchitecture) => void;
  deleteProject: (id: string) => void;
  renameProject: (id: string, newTitle: string) => void;
  toggleChat: () => void;
  sendMessageToAI: (text: string) => Promise<void>;
  loadInitialTemplate: () => void;
}

export const useArchitectureStore = create<ArchitectureState>((set, get) => ({
  currentArchitecture: null,
  savedProjects: [],
  isGenerating: false,
  activeView: 'canvas',
  selectedNodeId: null,
  chatMessages: [
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Hello! I am AutoArch AI. Prompt me with your application requirements or ask me to modify the architecture!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  isChatOpen: false,

  generate: async (promptText: string, apiKey?: string) => {
    set({ isGenerating: true });
    try {
      const arch = await generateArchitectureFromPrompt(promptText, apiKey);
      const existing = get().savedProjects;
      set({
        currentArchitecture: arch,
        savedProjects: [arch, ...existing.filter(p => p.id !== arch.id)],
        isGenerating: false
      });
    } catch (err) {
      console.error('Error generating architecture:', err);
      set({ isGenerating: false });
    }
  },

  setCurrentArchitecture: (arch: GeneratedArchitecture) => {
    set({ currentArchitecture: arch });
  },

  setActiveView: (view) => {
    set({ activeView: view });
  },

  setSelectedNodeId: (id) => {
    set({ selectedNodeId: id });
  },

  saveProject: (arch) => {
    const existing = get().savedProjects;
    if (!existing.some(p => p.id === arch.id)) {
      set({ savedProjects: [arch, ...existing] });
    }
  },

  deleteProject: (id) => {
    set(state => ({
      savedProjects: state.savedProjects.filter(p => p.id !== id),
      currentArchitecture: state.currentArchitecture?.id === id ? state.savedProjects.find(p => p.id !== id) || null : state.currentArchitecture
    }));
  },

  renameProject: (id, newTitle) => {
    set(state => ({
      savedProjects: state.savedProjects.map(p => p.id === id ? { ...p, title: newTitle } : p),
      currentArchitecture: state.currentArchitecture?.id === id ? { ...state.currentArchitecture, title: newTitle } : state.currentArchitecture
    }));
  },

  toggleChat: () => {
    set(state => ({ isChatOpen: !state.isChatOpen }));
  },

  sendMessageToAI: async (text: string) => {
    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    set(state => ({ chatMessages: [...state.chatMessages, userMsg] }));

    setTimeout(() => {
      const aiReply: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'ai',
        text: `I have analyzed your request: "${text}". I recommend adding a Rate Limiting Proxy node and migrating session cache to Redis Cluster for 99.99% availability.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      set(state => ({ chatMessages: [...state.chatMessages, aiReply] }));
    }, 800);
  },

  loadInitialTemplate: async () => {
    if (!get().currentArchitecture) {
      const initialArch = await generateArchitectureFromPrompt(PROMPT_TEMPLATES[0].promptText);
      set({ currentArchitecture: initialArch, savedProjects: [initialArch] });
    }
  }
}));
