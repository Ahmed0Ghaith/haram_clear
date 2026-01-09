import { Header } from './components/Header';
import { ConfigPanel } from './components/ConfigPanel';
import { CodePreview } from './components/CodePreview';
import { useImageFilterConfig } from './hooks/useImageFilterConfig';
import { useCopyToClipboard } from './hooks/useCopyToClipboard';
import { generateScript } from './utils/scriptGenerator';
import { useI18n } from './contexts/I18nContext';

/**
 * Main App component
 */
function App() {
  const { config, updateConfig } = useImageFilterConfig();
  const { copied, copyToClipboard } = useCopyToClipboard();
  const { t } = useI18n();

  const handleCopyScript = () => {
    const script = generateScript(config);
    copyToClipboard(script);
  };

  const script = generateScript(config);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          <Header />

          <div className="grid md:grid-cols-2 gap-6 p-6">
            <ConfigPanel config={config} updateConfig={updateConfig} />

            <CodePreview
              script={script}
              copied={copied}
              onCopy={handleCopyScript}
            />
          </div>
        </div>

        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>{t('footer.tip')}</p>
        </div>
      </div>
    </div>
  );
}

export default App;