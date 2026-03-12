'use client';

import { useHotel } from '@/context/HotelContext';
import { LOCATION_CONFIG } from '@/lib/config';
import { CityKey } from '@/types';
import { MapPin, Phone, Mail, Star, Wifi, Car, Utensils, Dumbbell } from 'lucide-react';

const AMENITIES = [
  { icon: Wifi, label: 'Bepul Wi-Fi' },
  { icon: Car, label: 'Parking' },
  { icon: Utensils, label: 'Restaurant' },
  { icon: Dumbbell, label: 'Gym' },
];

const ROOMS: Record<CityKey, { name: string; price: string; features: string[] }[]> = {
  tashkent: [
    { name: 'Deluxe Xona', price: '$120/kecha', features: ['Shahar manzarasi', 'King bed', 'Mini-bar'] },
    { name: 'Executive Suite', price: '$240/kecha', features: ['Premium manzara', 'Lounge kirishiga haq', '24/7 Konsyerj'] },
    { name: 'Presidential Suite', price: '$500/kecha', features: ['2 xonalik', 'VIP xizmat', 'Airport transfer'] },
  ],
  samarkand: [
    { name: 'Heritage Xona', price: '$110/kecha', features: ['Registon manzarasi', 'Queen bed', 'Eski shahar ko\'rinishi'] },
    { name: 'Silk Road Suite', price: '$220/kecha', features: ['Mozaik bezak', 'Terassa', 'Premium xizmat'] },
    { name: 'Royal Suite', price: '$450/kecha', features: ['2 xonalik', 'Shaxsiy hovuz', 'Butler xizmati'] },
  ],
  bukhara: [
    { name: 'Heritage Xona', price: '$100/kecha', features: ['Ark ko\'rinishi', 'Tarixiy bezak', 'King bed'] },
    { name: 'Emir Suite', price: '$200/kecha', features: ['Andijonga uslub', 'Markaziy joylashuv', 'Terassa'] },
    { name: 'Bukhara Royal', price: '$400/kecha', features: ['2 xonalik', 'Shaxsiy bog\'', 'Premium xizmat'] },
  ],
};

export default function LocationSections() {
  const { activeCity } = useHotel();

  return (
    <div id="rooms-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {(['tashkent', 'samarkand', 'bukhara'] as CityKey[]).map(city => (
        <section
          key={city}
          data-location={city}
          className={`location-section ${city !== activeCity ? 'hidden' : ''}`}
        >
          {/* Hotel info */}
          <div className="glass-card p-6 sm:p-8 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black mb-2"
                  style={{ color: 'var(--hilton-blue)' }}>
                  {LOCATION_CONFIG[city].hotelName}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {LOCATION_CONFIG[city].description}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" style={{ color: 'var(--hilton-gold)' }} />
                    {LOCATION_CONFIG[city].address}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4" style={{ color: 'var(--hilton-gold)' }} />
                    {LOCATION_CONFIG[city].phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4" style={{ color: 'var(--hilton-gold)' }} />
                    {LOCATION_CONFIG[city].email}
                  </span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 rounded-xl border border-yellow-200 dark:border-yellow-700 flex-shrink-0">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-1 font-bold text-yellow-700 dark:text-yellow-300">5.0</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {AMENITIES.map(({ icon: Icon, label }) => (
                <div key={label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-blue-100 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/30">
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--hilton-blue)' }} />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Room cards */}
          <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--hilton-blue)' }}>
            Mavjud xonalar
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROOMS[city].map(room => (
              <div key={room.name} className="glass-card p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-bold text-lg" style={{ color: 'var(--hilton-blue)' }}>
                    {room.name}
                  </h4>
                  <span className="font-black text-sm px-2 py-1 rounded-lg"
                    style={{ background: 'rgba(197,160,40,0.12)', color: 'var(--hilton-gold)' }}>
                    {room.price}
                  </span>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {room.features.map(f => (
                    <li key={f} className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
                      <span style={{ color: 'var(--hilton-gold)' }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className="btn-blue w-full py-2.5 text-sm">
                  Band qilish
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
