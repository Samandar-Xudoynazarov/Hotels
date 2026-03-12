import { Mail, Phone, MapPin } from 'lucide-react';
import { LOCATION_CONFIG } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-blue-100 dark:border-blue-900/30"
      style={{ background: 'var(--hilton-blue)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">H</span>
              </div>
              <span className="text-white font-bold text-lg">Hilton Uzbekistan</span>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              O'zbekistonning eng yaxshi mehmonxona zanjiri. Premium xizmat va unutilmas tajriba.
            </p>
          </div>

          {/* Locations */}
          {(['tashkent', 'samarkand', 'bukhara'] as const).map(city => (
            <div key={city}>
              <h4 className="text-white font-semibold mb-3">{LOCATION_CONFIG[city].hotelName}</h4>
              <div className="space-y-2 text-blue-200 text-sm">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--hilton-gold)' }} />
                  {LOCATION_CONFIG[city].address}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--hilton-gold)' }} />
                  {LOCATION_CONFIG[city].phone}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--hilton-gold)' }} />
                  {LOCATION_CONFIG[city].email}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-sm">© 2024 Hilton Hotels Uzbekistan. Barcha huquqlar himoyalangan.</p>
          <p className="text-blue-400 text-xs">Powered by Next.js & AI</p>
        </div>
      </div>
    </footer>
  );
}
