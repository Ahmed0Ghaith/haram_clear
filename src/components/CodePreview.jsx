import React, { useState } from 'react';
import { Copy, Check, Code, Eye, EyeOff } from 'lucide-react';
import { useI18n } from '../contexts/I18nContext';

/**
 * Component for displaying and copying the generated script
 * @param {string} script - Generated script code
 * @param {boolean} copied - Whether the script was recently copied
 * @param {Function} onCopy - Function to handle copying
 */
export function CodePreview({ script, copied, onCopy }) {
  const { t } = useI18n();
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="bg-gray-900 rounded-lg p-5 text-white sticky top-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Code className="w-5 h-5" />
          {t('codePreview.title')}
        </h2>
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="text-sm px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded transition flex items-center gap-2"
        >
          {showPreview ? (
            <>
              <EyeOff className="w-4 h-4" />
              {t('codePreview.hidePreview')}
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" />
              {t('codePreview.showPreview')}
            </>
          )}
        </button>
      </div>

      {showPreview && (
        <div className="bg-gray-800 rounded p-4 mb-4 max-h-96 overflow-auto text-xs font-mono">
          <pre className="whitespace-pre-wrap break-words">{script}</pre>
        </div>
      )}

      <div className="space-y-3">
        <button
          onClick={onCopy}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2 shadow-lg"
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              {t('codePreview.copied')}
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              {t('codePreview.copyScript')}
            </>
          )}
        </button>

        <div className="bg-blue-900 rounded-lg p-4">
          <h3 className="font-bold mb-2 text-blue-100">
            {t('codePreview.howToUse')}
          </h3>
          <ol className="text-sm text-blue-200 space-y-2 list-decimal list-inside">
            {t('codePreview.howToUseSteps').map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="bg-yellow-900 rounded-lg p-4">
          <h3 className="font-bold mb-2 text-yellow-100">
            {t('codePreview.importantNotes')}
          </h3>
          <ul className="text-sm text-yellow-200 space-y-1 list-disc list-inside">
            {t('codePreview.notes').map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}