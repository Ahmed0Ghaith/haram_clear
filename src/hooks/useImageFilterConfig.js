import { useState } from 'react';
import { DEFAULT_CONFIG } from '../constants/config';

/**
 * Custom hook to manage image filter configuration state
 * @returns {Object} Configuration state and update function
 */
export function useImageFilterConfig() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);

  const updateConfig = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return {
    config,
    updateConfig,
    resetConfig,
  };
}