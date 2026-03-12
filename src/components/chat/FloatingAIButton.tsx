'use client';

import { Bot } from 'lucide-react';

interface Props {
  onClick: () => void;
}

export default function FloatingAIButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-blue-500/40 group"
      style={{
        background: 'linear-gradient(135deg, var(--hilton-blue), #0050c8)',
        boxShadow: '0 8px 30px rgba(0,53,128,0.4)',
      }}
      aria-label="AI Yordamchi"
      title="AI Yordamchi"
    >
      <Bot className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      </span>
    </button>
  );
}
