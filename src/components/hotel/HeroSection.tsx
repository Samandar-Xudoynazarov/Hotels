'use client';

import { useRef } from 'react';
import { useHotel } from '@/context/HotelContext';
import { LOCATION_CONFIG } from '@/lib/config';
import { CityKey } from '@/types';
import { clsx } from 'clsx';
import { MapPin, Phone } from 'lucide-react';

interface Props {
  onOpenAI: () => void;
}

export default function HeroSection({ onOpenAI }: Props) {
  const { activeCity, setActiveCity, currentHotelName, currentHeroBg } = useHotel();
  const heroRef = useRef<HTMLElement>(null);

  const cities: CityKey[] = ['tashkent', 'samarkand', 'bukhara'];
  const cityLabels: Record<CityKey, string> = {
    tashkent: 'Toshkent',
    samarkand: 'Samarqand',
    bukhara: 'Buxoro',
  };

  const currentConfig = LOCATION_CONFIG[activeCity];

  return (
    <section
      ref={heroRef}
      id="heroSection"
      className="hero-section relative min-h-screen flex flex-col justify-end bg-cover bg-center bg-no-repeat"
      style={{ background: currentHeroBg }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-32 w-full">
        <div className="mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur-sm rounded-full border border-white/25 text-white text-xs font-semibold mb-4 uppercase tracking-widest">
            <span style={{ color: 'var(--hilton-gold)' }}>★</span>
            Premium Hotel
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight drop-shadow-2xl">
            {currentHotelName}
          </h1>

          <p className="text-white/80 text-lg mt-3 max-w-xl">
            {currentConfig.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-4 text-white/70 text-sm">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" style={{ color: 'var(--hilton-gold)' }} />
              {currentConfig.address}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4" style={{ color: 'var(--hilton-gold)' }} />
              {currentConfig.phone}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setActiveCity(city)}
              className={clsx('location-card px-5 py-3 text-sm font-semibold', {
                active: activeCity === city,
              })}
            >
              <span style={{ color: activeCity === city ? 'var(--hilton-gold)' : 'var(--hilton-blue)' }}>
                {activeCity === city ? '● ' : '○ '}
              </span>
              {cityLabels[city]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            className="btn-gold px-6 py-3 text-sm flex items-center gap-2"
            onClick={() => {
              document.getElementById('rooms-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            🏨 Xona band qilish
          </button>

          <button
            onClick={onOpenAI}
            className="btn-blue px-6 py-3 text-sm flex items-center gap-2"
          >
            🤖 AI Yordamchi
          </button>
        </div>
      </div>
    </section>
  );
}