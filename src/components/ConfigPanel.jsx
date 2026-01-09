import { ModestyLevelsPanel } from './ModestyLevelsPanel';
import { BlurOptionsPanel } from './BlurOptionsPanel';
import { AdvancedSettingsPanel } from './AdvancedSettingsPanel';
import { ImageTestPanel } from './ImageTestPanel';

/**
 * Main configuration panel that contains all configuration sections
 * @param {Object} config - Current configuration state
 * @param {Function} updateConfig - Function to update configuration
 */
export function ConfigPanel({ config, updateConfig }) {
  return (
    <div className="space-y-6">
      <ImageTestPanel config={config} />
      <ModestyLevelsPanel config={config} updateConfig={updateConfig} />
      <BlurOptionsPanel config={config} updateConfig={updateConfig} />
      <AdvancedSettingsPanel config={config} updateConfig={updateConfig} />
    </div>
  );
}