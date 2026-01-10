import { BLUR_OPTIONS } from '../constants/config';
import { useI18n } from '../contexts/I18nContext';

/**
 * Panel component for blur options configuration
 * @param {Object} config - Current configuration state
 * @param {Function} updateConfig - Function to update configuration
 */
export function BlurOptionsPanel({ config, updateConfig }) {
  const { t } = useI18n();

  const translatedOptions = [
    {
      key: 'blurModest',
      label: t('blurOptions.blurModest'),
      desc: t('blurOptions.blurModestDesc'),
    },
    {
      key: 'blurNormal',
      label: t('blurOptions.blurNormal'),
      desc: t('blurOptions.blurNormalDesc'),
    },
    {
      key: 'blurImmodest',
      label: t('blurOptions.blurImmodest'),
      desc: t('blurOptions.blurImmodestDesc'),
    },
  ];

  const genderOptions = [
    {
      key: 'blurImmodestWomen',
      label: t('blurOptions.blurImmodestWomen'),
      desc: t('blurOptions.blurImmodestWomenDesc'),
    },
    {
      key: 'blurImmodestMen',
      label: t('blurOptions.blurImmodestMen'),
      desc: t('blurOptions.blurImmodestMenDesc'),
    },
  ];

  return (
    <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-5 border border-green-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {t('blurOptions.title')}
      </h2>

      <div className="space-y-3">
        {translatedOptions.map((item) => (
          <label
            key={item.key}
            className="flex items-start gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              checked={config[item.key]}
              onChange={(e) => updateConfig(item.key, e.target.checked)}
              className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500 mt-0.5"
            />
            <div className="flex-1">
              <span className="text-gray-700 font-medium group-hover:text-green-600 transition block">
                {item.label}
              </span>
              <span className="text-xs text-gray-500">{item.desc}</span>
            </div>
          </label>
        ))}
      </div>

      {config.blurImmodest && (
        <div className="mt-4 pt-4 border-t border-green-200">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            {t('blurOptions.genderSpecificTitle')}
          </h3>
          <div className="space-y-3 pl-2">
            {genderOptions.map((item) => (
              <label
                key={item.key}
                className="flex items-start gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={config[item.key]}
                  onChange={(e) => updateConfig(item.key, e.target.checked)}
                  className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500 mt-0.5"
                />
                <div className="flex-1">
                  <span className="text-gray-700 font-medium group-hover:text-green-600 transition block">
                    {item.label}
                  </span>
                  <span className="text-xs text-gray-500">{item.desc}</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}