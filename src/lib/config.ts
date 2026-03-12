import { LocationConfig } from '@/types';

export const LOCATION_CONFIG: Record<string, LocationConfig> = {
  tashkent: {
    key: 'tashkent',
    hotelName: 'Hilton Tashkent City',
    heroBg: "linear-gradient(120deg, rgba(255,255,255,0.23), rgba(200,240,255,0.24)), url('/images/tashkent.avif') center/cover no-repeat",
    description: "Toshkent shahrining yuragida joylashgan, zamonaviy va hashamatli mehmonxona.",
    address: "1 Amir Temur ko'chasi, Toshkent",
    phone: "+998 71 200 00 00",
    email: "tashkent@hilton.com",
  },
  samarkand: {
    key: 'samarkand',
    hotelName: 'Hilton Samarkand Regency',
    heroBg: "url('/images/samarkand.jpg') center/cover no-repeat",
    description: "Tarix va zamonaviylik uyg'unligida, Samarqandning noyob mehmonxonasi.",
    address: "15 Registon ko'chasi, Samarqand",
    phone: "+998 66 200 00 00",
    email: "samarkand@hilton.com",
  },
  bukhara: {
    key: 'bukhara',
    hotelName: 'Hilton Bukhara Heritage',
    heroBg: "linear-gradient(120deg, rgba(255,255,255,0.34), rgba(240,230,200,0.28)), url('/images/bukhara.jpg') center/cover no-repeat",
    description: "Buxoroning qadimiy va go'zal shahrida, meros ruhida qurilgan mehmonxona.",
    address: "8 Ark ko'chasi, Buxoro",
    phone: "+998 65 200 00 00",
    email: "bukhara@hilton.com",
  },
};

export const LANGUAGES = [
  { value: 'uz', label: "O'zbekcha" },
  { value: 'ru', label: 'Русский' },
  { value: 'en', label: 'English' },
];
