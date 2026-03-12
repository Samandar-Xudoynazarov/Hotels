"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { CityKey, Language, Theme } from "@/types";
import { LOCATION_CONFIG } from "@/lib/config";

const heroBackgrounds = {
  tashkent:
    "linear-gradient(120deg, rgba(255,255,255,0.23), rgba(200,240,255,0.24)), url('/images/Buhoro.jpg') center/cover no-repeat",
  samarkand: "url('/images/Samarqand.jpg') center/cover no-repeat",
  bukhara:
    "linear-gradient(120deg, rgba(255,255,255,0.34), rgba(240,230,200,0.28)), url('/images/Buhoro2.jpg') center/cover no-repeat",
};

interface HotelContextType {
  activeCity: CityKey;
  setActiveCity: (city: CityKey) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  currentHotelName: string;
  currentHeroBg: string;
}

const HotelContext = createContext<HotelContextType | undefined>(undefined);

export function HotelProvider({ children }: { children: ReactNode }) {
  const [activeCity, setActiveCityState] = useState<CityKey>("tashkent");
  const [language, setLanguageState] = useState<Language>("uz");
  const [theme, setTheme] = useState<Theme>("light");

  // Load from localStorage on mount
  useEffect(() => {
    const savedCity = localStorage.getItem("activeLocation") as CityKey | null;
    const savedLang = localStorage.getItem("language") as Language | null;
    const savedTheme = localStorage.getItem("theme") as Theme | null;

    if (savedCity && LOCATION_CONFIG[savedCity]) setActiveCityState(savedCity);
    if (savedLang) setLanguageState(savedLang);
    if (savedTheme) setTheme(savedTheme);
  }, []);

  // Apply dark/light class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const setActiveCity = useCallback((city: CityKey) => {
    setActiveCityState(city);
    localStorage.setItem("activeLocation", city);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", next);
      return next;
    });
  }, []);

  const currentConfig = LOCATION_CONFIG[activeCity];

  return (
    <HotelContext.Provider
      value={{
        activeCity,
        setActiveCity,
        language,
        setLanguage,
        theme,
        toggleTheme,
        currentHotelName: currentConfig.hotelName,
        currentHeroBg: heroBackgrounds[activeCity],
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const ctx = useContext(HotelContext);
  if (!ctx) throw new Error("useHotel must be used within HotelProvider");
  return ctx;
}
