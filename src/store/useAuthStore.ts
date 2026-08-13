import { create } from 'zustand';
import type { UserProfile } from '../types/architecture';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  geminiApiKey: string;
  login: (email: string, pass: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  setGeminiApiKey: (key: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: 'usr-101',
    name: 'Alex Vance',
    email: 'alex.vance@autoarch.ai',
    role: 'Architect',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  isAuthenticated: true,
  geminiApiKey: '',

  login: (email: string) => {
    set({
      isAuthenticated: true,
      user: {
        id: 'usr-' + Date.now(),
        name: email.split('@')[0].toUpperCase(),
        email: email,
        role: 'Architect'
      }
    });
  },

  signup: (name: string, email: string) => {
    set({
      isAuthenticated: true,
      user: {
        id: 'usr-' + Date.now(),
        name,
        email,
        role: 'Architect'
      }
    });
  },

  logout: () => {
    set({ isAuthenticated: false, user: null });
  },

  setGeminiApiKey: (key: string) => {
    set({ geminiApiKey: key });
  }
}));
