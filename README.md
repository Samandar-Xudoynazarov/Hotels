# 🏨 Hotel AI Pro — Next.js

Vanilla JS loyihasidan Next.js 14 App Router'ga to'liq o'girilgan Hilton Hotels Uzbekistan sayti.

## ✨ Nima o'zgartirildi

| Avvalgi (Vanilla JS) | Yangi (Next.js) |
|---|---|
| `index.html` | `src/app/page.tsx` |
| `script.js` | `src/hooks/useChat.ts` + `src/context/HotelContext.tsx` |
| `style.css` | `src/app/globals.css` + Tailwind CSS |
| `import.meta.env.backend_api` | `process.env.NEXT_PUBLIC_BACKEND_API` |
| DOM manipulation | React state & components |

## 📁 Struktura

```
src/
├── app/
│   ├── layout.tsx          # Root layout, Provider wrapper
│   ├── page.tsx            # Bosh sahifa
│   └── globals.css         # Global CSS (style.css o'girildi)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Theme, Language, Logo
│   │   └── Footer.tsx
│   ├── hotel/
│   │   ├── HeroSection.tsx     # Hero + location cards
│   │   └── LocationSections.tsx # Xonalar va ma'lumotlar
│   └── chat/
│       ├── AIChatModal.tsx     # AI chat modal (script.js logikasi)
│       └── FloatingAIButton.tsx
├── context/
│   └── HotelContext.tsx    # activeCity, theme, language holati
├── hooks/
│   └── useChat.ts          # sendMessage logikasi (script.js dan)
├── lib/
│   ├── api.ts              # Backend API chaqiruvi
│   ├── config.ts           # LOCATION_CONFIG
│   └── session.ts          # sessionId boshqaruvi
└── types/
    └── index.ts            # TypeScript turlari
```

## 🚀 Ishga tushirish

```bash
# 1. O'rnatish
npm install

# 2. .env.local ni sozlash
cp .env.example .env.local
# NEXT_PUBLIC_BACKEND_API=http://localhost:3001 ni o'zgartiring

# 3. Ishga tushirish
npm run dev
# http://localhost:3000

# 4. Build
npm run build && npm start
```

## 🌐 Environment Variables

**`.env.local`**
```env
# Backend server manzili
NEXT_PUBLIC_BACKEND_API=http://localhost:3001
```

> ⚠️ `NEXT_PUBLIC_` prefiksi browser'da ko'rinadigan qiladi.
> Backend faqat server-side ishlatadigan bo'lsa `BACKEND_API` ishlating.

## 🖼️ Rasmlar

`public/images/` papkasiga quyidagilarni joylashtiring:
- `tashkent.avif` — Toshkent foni
- `samarkand.jpg` — Samarqand foni  
- `bukhara.jpg` — Buxoro foni

> Eski loyihadagi `Imgs/` papkasidagi rasmlarni `public/images/` ga ko'chiring va
> nomlarini `tashkent.avif`, `samarkand.jpg`, `bukhara.jpg` ga o'zgartiring.

## 🔌 Backend API

AI chat `/api/chat` endpointga quyidagi format bilan POST so'rov jo'natadi:

```json
{
  "message": "Xonalar narxi qancha?",
  "city": "tashkent",
  "sessionId": "abc123",
  "language": "uz"
}
```

Backend `text` yoki `{ reply: "..." }` JSON qaytarishi mumkin — ikkalasi ham ishlaydi.
