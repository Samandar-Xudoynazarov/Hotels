'use client';

import { useState, useCallback, useRef } from 'react';
import { ChatMessage, CityKey, Language } from '@/types';
import { sendChatMessage } from '@/lib/api';
import { getOrCreateSessionId } from '@/lib/session';

export function useChat(activeCity: CityKey, language: Language) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const sessionId = useRef<string>('');

  // Initialize session
  if (typeof window !== 'undefined' && !sessionId.current) {
    sessionId.current = getOrCreateSessionId();
  }

  const addMessage = useCallback((text: string, type: ChatMessage['type']) => {
    const msg: ChatMessage = {
      id: Math.random().toString(36).substring(2),
      text,
      type,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, msg]);
    return msg;
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    addMessage(trimmed, 'user');
    setIsLoading(true);

    try {
      const reply = await sendChatMessage({
        message: trimmed,
        city: activeCity,
        sessionId: sessionId.current,
        language,
      });
      addMessage(reply, 'bot');
    } catch (error) {
      addMessage('Server xatosi yuz berdi. Iltimos qaytadan urinib ko\'ring.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [activeCity, language, isLoading, addMessage]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, isLoading, sendMessage, clearMessages };
}
