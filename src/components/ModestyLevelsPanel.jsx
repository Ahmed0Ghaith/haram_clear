import { EyeOff } from 'lucide-react';
import { MODESTY_LEVELS } from '../constants/config';
import { useI18n } from '../contexts/I18nContext';

/**
 * Gets the appropriate color classes based on color name
 * @param {string} color - Color name (green, yellow, red)
 * @returns {string} - Tailwind CSS classes
 */
function getColorClasses(color) {
  const colorMap = {
    green: 'bg-green-100 text-green-700',
    yellow: 'bg-yellow-100 text-yellow-700',
    red: 'bg-red-100 text-red-700',
  };
  return colorMap[color] || 'bg-gray-100 text-gray-700';
}

/**
 * Panel component for modesty levels configuration
 * @param {Object} config - Current configuration state
 * @param {Function} updateConfig - Function to update configuration
 */
export function ModestyLevelsPanel({ config, updateConfig }) {
  const { t } = useI18n();

  const translatedLevels = [
    {
      key: 'modestThreshold',
      label: t('modestyLevels.modest'),
      desc: t('modestyLevels.modestDesc'),
      color: 'green',
    },
    {
      key: 'normalThreshold',
      label: t('modestyLevels.normal'),
      desc: t('modestyLevels.normalDesc'),
      color: 'yellow',
    },
    {
      key: 'immodestThreshold',
      label: t('modestyLevels.immodest'),
      desc: t('modestyLevels.immodestDesc'),
      color: 'red',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border border-purple-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <EyeOff className="w-5 h-5 text-purple-600" />
        {t('modestyLevels.title')}
      </h2>

      <div className="space-y-4">
        {translatedLevels.map((item) => (
          <div key={item.key} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">{item.label}</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-bold ${getColorClasses(item.color)}`}
              >
                {config[item.key]}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="80"
              step="5"
              value={config[item.key]}
              onChange={(e) =>
                updateConfig(item.key, parseInt(e.target.value))
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}