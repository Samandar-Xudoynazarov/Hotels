import { ChatRequest } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_API || 'http://localhost:3001';

export async function sendChatMessage(payload: ChatRequest): Promise<string> {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Server error: ${res.status}`);
  }

  // Backend text yoki JSON qaytarishi mumkin
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const data = await res.json();
    return data.reply || data.message || JSON.stringify(data);
  }

  return res.text();
}
