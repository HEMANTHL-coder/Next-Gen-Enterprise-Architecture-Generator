import React, { useState } from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { Sparkles, Send, X, Bot, User } from 'lucide-react';

export const AIChatDrawer: React.FC = () => {
  const { isChatOpen, toggleChat, chatMessages, sendMessageToAI } = useArchitectureStore();
  const [input, setInput] = useState('');

  if (!isChatOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessageToAI(input);
    setInput('');
  };

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-[#0f121d]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl z-50 flex flex-col transition-all duration-300">
      {/* Drawer Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-950/60">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">AutoArch AI Co-Pilot</h3>
            <p className="text-[10px] text-emerald-400 font-medium">Real-time Architecture Assistant</p>
          </div>
        </div>

        <button onClick={toggleChat} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`p-1.5 rounded-lg shrink-0 ${
                msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-purple-400'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div
              className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-900 border border-white/10 text-slate-200 rounded-tl-none'
              }`}
            >
              <p>{msg.text}</p>
              <span className="text-[9px] text-slate-400 mt-1 block text-right">{msg.timestamp}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="p-2 bg-slate-950/40 border-t border-white/5 flex gap-1.5 overflow-x-auto text-[10px]">
        {['Add Rate Limiter', 'Switch to Kafka', 'Add MongoDB', 'Optimize Cost'].map((prompt) => (
          <button
            key={prompt}
            onClick={() => sendMessageToAI(prompt)}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-300 font-medium whitespace-nowrap border border-white/5 transition-colors"
          >
            + {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-slate-950/80 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI to modify architecture..."
          className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
