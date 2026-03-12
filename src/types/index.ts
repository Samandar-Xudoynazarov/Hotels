export type CityKey = 'tashkent' | 'samarkand' | 'bukhara';
export type Language = 'uz' | 'ru' | 'en';
export type Theme = 'light' | 'dark';

export interface LocationConfig {
  key: CityKey;
  hotelName: string;
  heroBg: string;
  description: string;
  address: string;
  phone: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  type: 'user' | 'bot' | 'error';
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  city: CityKey;
  sessionId: string;
  language?: Language;
}
