import { SLIDER_CONFIGS } from '../constants/config';
import { useI18n } from '../contexts/I18nContext';

/**
 * Panel component for advanced settings configuration
 * @param {Object} config - Current configuration state
 * @param {Function} updateConfig - Function to update configuration
 */
export function AdvancedSettingsPanel({ config, updateConfig }) {
  const { t } = useI18n();

  const settings = [
    {
      key: 'blurAmount',
      label: t('advancedSettings.blurAmount'),
      unit: t('advancedSettings.px'),
      ...SLIDER_CONFIGS.blurAmount,
    },
    {
      key: 'minImageSize',
      label: t('advancedSettings.minImageSize'),
      unit: t('advancedSettings.px'),
      ...SLIDER_CONFIGS.minImageSize,
    },
    {
      key: 'scanDelay',
      label: t('advancedSettings.scanDelay'),
      unit: t('advancedSettings.ms'),
      ...SLIDER_CONFIGS.scanDelay,
    },
  ];

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-5 border border-orange-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {t('advancedSettings.title')}
      </h2>

      <div className="space-y-4">
        {settings.map((setting) => (
          <div key={setting.key}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {setting.label}: {config[setting.key]}
              {setting.unit}
            </label>
            <input
              type="range"
              min={setting.min}
              max={setting.max}
              step={setting.step}
              value={config[setting.key]}
              onChange={(e) =>
                updateConfig(setting.key, parseInt(e.target.value))
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
}