import { Settings } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';
import { LanguageSwitcher } from './LanguageSwitcher';

/**
 * Header component for the application
 */
export function Header() {
  const { t } = useI18n();

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Settings className="w-8 h-8" />
          <div>
            <h1 className="text-3xl font-bold">{t('header.title')}</h1>
            <p className="text-indigo-100 mt-1">{t('header.subtitle')}</p>
          </div>
        </div>
        <LanguageSwitcher />
      </div>
    </div>
  );
}