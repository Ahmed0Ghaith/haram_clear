import { useState } from 'react';

/**
 * Custom hook to handle copying text to clipboard
 * @returns {Object} Copy state and copy function
 */
export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  return {
    copied,
    copyToClipboard,
  };
}