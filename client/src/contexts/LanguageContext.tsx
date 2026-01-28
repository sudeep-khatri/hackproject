import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ne';

interface Translations {
  [key: string]: {
    en: string;
    ne: string;
  };
}

const translations: Translations = {
  // Dashboard
  'dashboard.title': {
    en: 'Air Quality Dashboard',
    ne: 'वायु गुणस्तर ड्यासबोर्ड',
  },
  'dashboard.currentAQI': {
    en: 'Current AQI',
    ne: 'हालको AQI',
  },
  'dashboard.selectCity': {
    en: 'Select City',
    ne: 'शहर छान्नुहोस्',
  },
  
  // AQI Levels
  'aqi.good': {
    en: 'Good',
    ne: 'राम्रो',
  },
  'aqi.moderate': {
    en: 'Moderate',
    ne: 'मध्यम',
  },
  'aqi.unhealthySensitive': {
    en: 'Unhealthy for Sensitive Groups',
    ne: 'संवेदनशील समूहका लागि अस्वास्थ्यकर',
  },
  'aqi.unhealthy': {
    en: 'Unhealthy',
    ne: 'अस्वास्थ्यकर',
  },
  'aqi.veryUnhealthy': {
    en: 'Very Unhealthy',
    ne: 'अत्यन्त अस्वास्थ्यकर',
  },
  'aqi.hazardous': {
    en: 'Hazardous',
    ne: 'खतरनाक',
  },
  
  // Weather
  'weather.temperature': {
    en: 'Temperature',
    ne: 'तापक्रम',
  },
  'weather.humidity': {
    en: 'Humidity',
    ne: 'आर्द्रता',
  },
  'weather.windSpeed': {
    en: 'Wind Speed',
    ne: 'हावाको गति',
  },
  'weather.pressure': {
    en: 'Pressure',
    ne: 'दबाब',
  },
  
  // Health
  'health.advice': {
    en: 'Health Advice',
    ne: 'स्वास्थ्य सल्लाह',
  },
  'health.recommendations': {
    en: 'Recommendations',
    ne: 'सिफारिसहरू',
  },
  
  // Community
  'community.reports': {
    en: 'Community Reports',
    ne: 'सामुदायिक रिपोर्टहरू',
  },
  'community.submit': {
    en: 'Submit Report',
    ne: 'रिपोर्ट पेश गर्नुहोस्',
  },
  
  // Predictions
  'predictions.title': {
    en: '24-Hour Predictions',
    ne: '24-घण्टा भविष्यवाणी',
  },
  
  // Buttons
  'button.viewMore': {
    en: 'View More',
    ne: 'थप हेर्नुहोस्',
  },
  'button.save': {
    en: 'Save',
    ne: 'सुरक्षित गर्नुहोस्',
  },
  'button.cancel': {
    en: 'Cancel',
    ne: 'रद्द गर्नुहोस्',
  },
  'button.export': {
    en: 'Export',
    ne: 'निर्यात गर्नुहोस्',
  },
  'button.share': {
    en: 'Share',
    ne: 'साझा गर्नुहोस्',
  },
  
  // Cities
  'city.kathmandu': {
    en: 'Kathmandu',
    ne: 'काठमाडौं',
  },
  'city.pokhara': {
    en: 'Pokhara',
    ne: 'पोखरा',
  },
  'city.lalitpur': {
    en: 'Lalitpur',
    ne: 'ललितपुर',
  },
  'city.bhaktapur': {
    en: 'Bhaktapur',
    ne: 'भक्तपुर',
  },
  'city.biratnagar': {
    en: 'Biratnagar',
    ne: 'विराटनगर',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved && (saved === 'en' || saved === 'ne')) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
