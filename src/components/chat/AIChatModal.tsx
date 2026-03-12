'use client';

import { useEffect, useRef, useState } from 'react';
import { useHotel } from '@/context/HotelContext';
import { useChat } from '@/hooks/useChat';
import { X, Send, Bot, Trash2 } from 'lucide-react';
import { clsx } from 'clsx';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChatModal({ isOpen, onClose }: Props) {
  const { activeCity, language, currentHotelName } = useHotel();
  const { messages, isLoading, sendMessage, clearMessages } = useChat(activeCity, language);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // ESC close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;
    setInputValue('');
    await sendMessage(text);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        id="aiModalBackdrop"
        className="ai-modal-overlay fixed inset-0 z-50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        id="aiModal"
        role="dialog"
        aria-modal="true"
        aria-label="AI Yordamchi"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[80vh] flex flex-col animate-slide-up"
      >
        <div className="glass-card flex flex-col overflow-hidden" style={{ maxHeight: '80vh' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-blue-100 dark:border-blue-900/50 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, var(--hilton-blue), #0050c8)' }}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">AI Yordamchi</p>
                <p className="text-blue-200 text-xs">{currentHotelName}</p>
              </div>
              <span className="flex items-center gap-1 ml-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-300 text-xs">Online</span>
              </span>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  onClick={clearMessages}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  title="Tozalash"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                id="aiModalClose"
                onClick={onClose}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Yopish"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            id="messages"
            className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0"
            style={{ maxHeight: '350px' }}
          >
            {/* Welcome message */}
            {messages.length === 0 && (
              <div className="text-center py-6 animate-fade-in">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center mb-3">
                  <Bot className="w-7 h-7" style={{ color: 'var(--hilton-blue)' }} />
                </div>
                <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">
                  Salom! Men {currentHotelName} AI yordamchisiman.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Xonalar, xizmatlar yoki bron haqida savol bering!
                </p>

                {/* Quick suggestions */}
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {["Xonalar narxi?", "Restaurant bormi?", "Check-in vaqti?"].map(q => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="px-3 py-1.5 text-xs rounded-full border transition-all hover:scale-105"
                      style={{
                        borderColor: 'var(--hilton-blue)',
                        color: 'var(--hilton-blue)',
                        background: 'rgba(0,53,128,0.06)'
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message list */}
            {messages.map(msg => (
              <div
                key={msg.id}
                className={clsx(
                  'flex',
                  msg.type === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                <div className={clsx(
                  'px-4 py-2.5 text-sm leading-relaxed animate-fade-in',
                  msg.type === 'user' ? 'message-user' : '',
                  msg.type === 'bot' ? 'message-bot' : '',
                  msg.type === 'error' ? 'message-error' : '',
                )}>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                  <p className={clsx(
                    'text-[10px] mt-1',
                    msg.type === 'user' ? 'text-blue-200 text-right' : 'text-gray-400'
                  )}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="message-bot px-4 py-3 flex items-center gap-1.5">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-blue-100 dark:border-blue-900/50 flex-shrink-0">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                id="messageInput"
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Savol yozing..."
                disabled={isLoading}
                className="chat-input flex-1 px-4 py-2.5 text-sm disabled:opacity-60 dark:text-white"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className="btn-blue px-4 py-2.5 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                aria-label="Yuborish"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1.5 text-center">
              Powered by AI · {activeCity.charAt(0).toUpperCase() + activeCity.slice(1)}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
