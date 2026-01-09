import { createContext, useContext, useState, useEffect } from 'react';
import { en } from '../locales/en';
import { ar } from '../locales/ar';

const I18nContext = createContext();

/**
 * Available languages
 */
export const LANGUAGES = {
  en: { code: 'en', name: 'English', translations: en, dir: 'ltr' },
  ar: { code: 'ar', name: 'العربية', translations: ar, dir: 'rtl' },
};

/**
 * I18n Provider component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Get language from localStorage or default to English
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage && LANGUAGES[savedLanguage]
      ? savedLanguage
      : 'en';
  });

  // Update document direction and language attribute
  useEffect(() => {
    const currentLanguage = LANGUAGES[language];
    document.documentElement.setAttribute('dir', currentLanguage.dir);
    document.documentElement.setAttribute('lang', currentLanguage.code);
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => {
    const keys = key.split('.');
    let value = LANGUAGES[language].translations;

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
    }

    return value;
  };

  const changeLanguage = (langCode) => {
    if (LANGUAGES[langCode]) {
      setLanguage(langCode);
    }
  };

  const value = {
    language,
    changeLanguage,
    t,
    dir: LANGUAGES[language].dir,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/**
 * Hook to use i18n context
 * @returns {Object} i18n context value
 */
export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}