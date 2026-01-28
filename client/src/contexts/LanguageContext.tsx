import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ne' | 'hi' | 'zh';

interface Translations {
  [key: string]: {
    en: string;
    ne: string;
    hi: string;
    zh: string;
  };
}

const translations: Translations = {
  // Dashboard
  'dashboard.title': {
    en: 'Air Quality Dashboard',
    ne: 'वायु गुणस्तर ड्यासबोर्ड',
    hi: 'वायु गुणवत्ता डैशबोर्ड',
    zh: '空气质量仪表板',
  },
  'dashboard.subtitle': {
    en: 'Real-time monitoring and health insights',
    ne: 'वास्तविक-समय अनुगमन र स्वास्थ्य जानकारी',
    hi: 'वास्तविक समय निगरानी और स्वास्थ्य जानकारी',
    zh: '实时监测和健康洞察',
  },
  'dashboard.currentAQI': {
    en: 'Current AQI',
    ne: 'हालको AQI',
    hi: 'वर्तमान AQI',
    zh: '当前空气质量指数',
  },
  'dashboard.currentAirQuality': {
    en: 'Current Air Quality',
    ne: 'हालको वायु गुणस्तर',
    hi: 'वर्तमान वायु गुणवत्ता',
    zh: '当前空气质量',
  },
  'dashboard.realtimeAQI': {
    en: 'Real-time AQI Index',
    ne: 'वास्तविक-समय AQI सूचकांक',
    hi: 'वास्तविक समय AQI सूचकांक',
    zh: '实时空气质量指数',
  },
  'dashboard.loading': {
    en: 'Loading air quality data...',
    ne: 'वायु गुणस्तर डेटा लोड गर्दै...',
    hi: 'वायु गुणवत्ता डेटा लोड हो रहा है...',
    zh: '正在加载空气质量数据...',
  },
  'dashboard.healthTips': {
    en: 'Health Tips',
    ne: 'स्वास्थ्य सुझावहरू',
    hi: 'स्वास्थ्य सुझाव',
    zh: '健康提示',
  },
  'dashboard.healthAdvice': {
    en: 'Get personalized health advice based on current air quality',
    ne: 'हालको वायु गुणस्तरमा आधारित व्यक्तिगत स्वास्थ्य सल्लाह प्राप्त गर्नुहोस्',
    hi: 'वर्तमान वायु गुणवत्ता के आधार पर व्यक्तिगत स्वास्थ्य सलाह प्राप्त करें',
    zh: '根据当前空气质量获取个性化健康建议',
  },
  'dashboard.learnMore': {
    en: 'Learn More',
    ne: 'थप जान्नुहोस्',
    hi: 'और जानें',
    zh: '了解更多',
  },
  'dashboard.quickStats': {
    en: 'Quick Stats',
    ne: 'द्रुत तथ्याङ्कहरू',
    hi: 'त्वरित आंकड़े',
    zh: '快速统计',
  },
  'dashboard.monitoredCities': {
    en: 'Monitored Cities',
    ne: 'अनुगमन गरिएका शहरहरू',
    hi: 'निगरानी किए गए शहर',
    zh: '监测城市',
  },
  'dashboard.modelAccuracy': {
    en: 'Model Accuracy',
    ne: 'मोडेल शुद्धता',
    hi: 'मॉडल सटीकता',
    zh: '模型准确性',
  },
  'dashboard.lastUpdated': {
    en: 'Last Updated',
    ne: 'अन्तिम अद्यावधिक',
    hi: 'अंतिम अपडेट',
    zh: '最后更新',
  },
  'dashboard.justNow': {
    en: 'Just now',
    ne: 'अहिले नै',
    hi: 'अभी',
    zh: '刚刚',
  },
  'dashboard.prediction24h': {
    en: '24-Hour Prediction',
    ne: '24-घण्टा भविष्यवाणी',
    hi: '24-घंटे की भविष्यवाणी',
    zh: '24小时预测',
  },
  'dashboard.mlForecast': {
    en: 'ML-powered AQI forecast',
    ne: 'ML-संचालित AQI पूर्वानुमान',
    hi: 'ML-संचालित AQI पूर्वानुमान',
    zh: 'ML驱动的空气质量预测',
  },
  'dashboard.communityReports': {
    en: 'Community Reports',
    ne: 'सामुदायिक रिपोर्टहरू',
    hi: 'सामुदायिक रिपोर्ट',
    zh: '社区报告',
  },
  'dashboard.latestPollution': {
    en: 'Latest pollution reports from the community',
    ne: 'समुदायबाट नवीनतम प्रदूषण रिपोर्टहरू',
    hi: 'समुदाय से नवीनतम प्रदूषण रिपोर्ट',
    zh: '来自社区的最新污染报告',
  },
  'dashboard.viewAllReports': {
    en: 'View All Reports',
    ne: 'सबै रिपोर्टहरू हेर्नुहोस्',
    hi: 'सभी रिपोर्ट देखें',
    zh: '查看所有报告',
  },
  'dashboard.selectCity': {
    en: 'Select City',
    ne: 'शहर छान्नुहोस्',
    hi: 'शहर चुनें',
    zh: '选择城市',
  },
  
  // AQI Levels
  'aqi.good': {
    en: 'Good',
    ne: 'राम्रो',
    hi: 'अच्छा',
    zh: '良好',
  },
  'aqi.moderate': {
    en: 'Moderate',
    ne: 'मध्यम',
    hi: 'मध्यम',
    zh: '中等',
  },
  'aqi.unhealthySensitive': {
    en: 'Unhealthy for Sensitive Groups',
    ne: 'संवेदनशील समूहका लागि अस्वास्थ्यकर',
    hi: 'संवेदनशील समूहों के लिए अस्वास्थ्यकर',
    zh: '对敏感人群不健康',
  },
  'aqi.unhealthy': {
    en: 'Unhealthy',
    ne: 'अस्वास्थ्यकर',
    hi: 'अस्वास्थ्यकर',
    zh: '不健康',
  },
  'aqi.veryUnhealthy': {
    en: 'Very Unhealthy',
    ne: 'अत्यन्त अस्वास्थ्यकर',
    hi: 'बहुत अस्वास्थ्यकर',
    zh: '非常不健康',
  },
  'aqi.hazardous': {
    en: 'Hazardous',
    ne: 'खतरनाक',
    hi: 'खतरनाक',
    zh: '危险',
  },
  
  // Weather
  'weather.temperature': {
    en: 'Temperature',
    ne: 'तापक्रम',
    hi: 'तापमान',
    zh: '温度',
  },
  'weather.humidity': {
    en: 'Humidity',
    ne: 'आर्द्रता',
    hi: 'आर्द्रता',
    zh: '湿度',
  },
  'weather.windSpeed': {
    en: 'Wind Speed',
    ne: 'हावाको गति',
    hi: 'हवा की गति',
    zh: '风速',
  },
  'weather.pressure': {
    en: 'Pressure',
    ne: 'दबाब',
    hi: 'दबाव',
    zh: '气压',
  },
  
  // Health
  'health.advice': {
    en: 'Health Advice',
    ne: 'स्वास्थ्य सल्लाह',
    hi: 'स्वास्थ्य सलाह',
    zh: '健康建议',
  },
  'health.recommendations': {
    en: 'Recommendations',
    ne: 'सिफारिसहरू',
    hi: 'सिफारिशें',
    zh: '建议',
  },
  
  // Community
  'community.reports': {
    en: 'Community Reports',
    ne: 'सामुदायिक रिपोर्टहरू',
    hi: 'सामुदायिक रिपोर्ट',
    zh: '社区报告',
  },
  'community.submit': {
    en: 'Submit Report',
    ne: 'रिपोर्ट पेश गर्नुहोस्',
    hi: 'रिपोर्ट जमा करें',
    zh: '提交报告',
  },
  
  // Predictions
  'predictions.title': {
    en: '24-Hour Predictions',
    ne: '24-घण्टा भविष्यवाणी',
    hi: '24-घंटे की भविष्यवाणी',
    zh: '24小时预测',
  },
  
  // Buttons
  'button.viewMore': {
    en: 'View More',
    ne: 'थप हेर्नुहोस्',
    hi: 'और देखें',
    zh: '查看更多',
  },
  'button.save': {
    en: 'Save',
    ne: 'सुरक्षित गर्नुहोस्',
    hi: 'सहेजें',
    zh: '保存',
  },
  'button.cancel': {
    en: 'Cancel',
    ne: 'रद्द गर्नुहोस्',
    hi: 'रद्द करें',
    zh: '取消',
  },
  'button.export': {
    en: 'Export',
    ne: 'निर्यात गर्नुहोस्',
    hi: 'निर्यात करें',
    zh: '导出',
  },
  'button.share': {
    en: 'Share',
    ne: 'साझा गर्नुहोस्',
    hi: 'साझा करें',
    zh: '分享',
  },
  
  // Cities
  'city.kathmandu': {
    en: 'Kathmandu',
    ne: 'काठमाडौं',
    hi: 'काठमांडू',
    zh: '加德满都',
  },
  'city.pokhara': {
    en: 'Pokhara',
    ne: 'पोखरा',
    hi: 'पोखरा',
    zh: '博卡拉',
  },
  'city.lalitpur': {
    en: 'Lalitpur',
    ne: 'ललितपुर',
    hi: 'ललितपुर',
    zh: '拉利特普尔',
  },
  'city.bhaktapur': {
    en: 'Bhaktapur',
    ne: 'भक्तपुर',
    hi: 'भक्तपुर',
    zh: '巴克塔普尔',
  },
  'city.biratnagar': {
    en: 'Biratnagar',
    ne: 'विराटनगर',
    hi: 'बिराटनगर',
    zh: '比拉特那加',
  },
  
  // Navigation Menu
  'nav.dashboard': {
    en: 'Dashboard',
    ne: 'ड्यासबोर्ड',
    hi: 'डैशबोर्ड',
    zh: '仪表板',
  },
  'nav.historicalTrends': {
    en: 'Historical Trends',
    ne: 'ऐतिहासिक रुझानहरू',
    hi: 'ऐतिहासिक रुझान',
    zh: '历史趋势',
  },
  'nav.cityComparison': {
    en: 'City Comparison',
    ne: 'शहर तुलना',
    hi: 'शहर तुलना',
    zh: '城市对比',
  },
  'nav.aqiMap': {
    en: 'AQI Map',
    ne: 'AQI नक्सा',
    hi: 'AQI मानचित्र',
    zh: '空气质量地图',
  },
  'nav.alerts': {
    en: 'Alerts',
    ne: 'सतर्कताहरू',
    hi: 'अलर्ट',
    zh: '警报',
  },
  'nav.personalScore': {
    en: 'Personal Score',
    ne: 'व्यक्तिगत स्कोर',
    hi: 'व्यक्तिगत स्कोर',
    zh: '个人评分',
  },
  'nav.smartRecommendations': {
    en: 'Smart Recommendations',
    ne: 'स्मार्ट सिफारिसहरू',
    hi: 'स्मार्ट सिफारिशें',
    zh: '智能推荐',
  },
  'nav.exportShare': {
    en: 'Export & Share',
    ne: 'निर्यात र साझेदारी',
    hi: 'निर्यात और साझा करें',
    zh: '导出和分享',
  },
  'nav.communityReports': {
    en: 'Community Reports',
    ne: 'सामुदायिक रिपोर्टहरू',
    hi: 'सामुदायिक रिपोर्ट',
    zh: '社区报告',
  },
  'nav.logout': {
    en: 'Logout',
    ne: 'लगआउट',
    hi: 'लॉगआउट',
    zh: '登出',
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
    if (saved && ['en', 'ne', 'hi', 'zh'].includes(saved)) {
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
