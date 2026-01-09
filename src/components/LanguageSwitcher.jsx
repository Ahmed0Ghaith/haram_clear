import { Globe } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { LANGUAGES } from '../contexts/I18nContext';

/**
 * Language switcher component
 */
export function LanguageSwitcher() {
  const { language, changeLanguage, t } = useI18n();

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-white"
        onClick={() => {
          const nextLanguage = language === 'en' ? 'ar' : 'en';
          changeLanguage(nextLanguage);
        }}
        aria-label="Change language"
      >
        <Globe className="w-5 h-5" />
        <span className="font-medium">{LANGUAGES[language].name}</span>
      </button>
    </div>
  );
}