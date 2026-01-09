import { useState, useRef, useEffect } from 'react';
import { Upload, X, Eye, EyeOff, Image as ImageIcon } from 'lucide-react';
import { analyzeSkin, getModestyLevel, shouldBlur, fileToDataURL } from '../utils/imageAnalyzer';
import { useI18n } from '../contexts/I18nContext';

/**
 * Panel component for testing the image filter on uploaded images
 * @param {Object} config - Current configuration state
 */
export function ImageTestPanel({ config }) {
  const { t } = useI18n();
  const [imageSrc, setImageSrc] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [modestyLevel, setModestyLevel] = useState(null);
  const [shouldBlurImage, setShouldBlurImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const imgElementRef = useRef(null);

  // Re-analyze when config changes
  useEffect(() => {
    if (analysis && imgElementRef.current) {
      const level = getModestyLevel(analysis, config);
      setModestyLevel(level);
      const blur = shouldBlur(analysis, config);
      setShouldBlurImage(blur);
    }
  }, [config, analysis]);

  /**
   * Handles file selection and image analysis
   * @param {Event} e - File input change event
   */
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      alert(t('imageTest.uploadHint'));
      return;
    }

    setLoading(true);
    try {
      const dataURL = await fileToDataURL(file);
      setImageSrc(dataURL);
      setImageFile(file);

      // Create image element for analysis
      const img = new Image();
      img.onload = () => {
        imgElementRef.current = img;
        const result = analyzeSkin(img);
        setAnalysis(result);

        if (result) {
          const level = getModestyLevel(result, config);
          setModestyLevel(level);
          const blur = shouldBlur(result, config);
          setShouldBlurImage(blur);
        }
        setLoading(false);
      };
      img.onerror = () => {
        alert(t('imageTest.uploadHint')); // Using same translation as placeholder
        setLoading(false);
      };
      img.src = dataURL;
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Error processing image');
      setLoading(false);
    }
  };

  /**
   * Removes the current test image
   */
  const handleRemoveImage = () => {
    setImageSrc(null);
    setImageFile(null);
    setAnalysis(null);
    setModestyLevel(null);
    setShouldBlurImage(false);
    imgElementRef.current = null;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Triggers file input click
   */
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  /**
   * Gets the color class for modesty level badge
   * @param {string} level - Modesty level
   * @returns {string} Tailwind CSS classes
   */
  const getModestyLevelColor = (level) => {
    const colorMap = {
      modest: 'bg-green-100 text-green-700 border-green-300',
      normal: 'bg-yellow-100 text-yellow-700 border-yellow-300',
      immodest: 'bg-orange-100 text-orange-700 border-orange-300',
      very_immodest: 'bg-red-100 text-red-700 border-red-300',
    };
    return colorMap[level] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  /**
   * Gets translated modesty level text
   * @param {string} level - Modesty level key
   * @returns {string} Translated modesty level
   */
  const getModestyLevelText = (level) => {
    if (!level) return '';
    const levelKey = `modestyLevel.${level}`;
    return t(levelKey);
  };

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-5 border border-cyan-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <ImageIcon className="w-5 h-5 text-cyan-600" />
        {t('imageTest.title')}
      </h2>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {!imageSrc ? (
        <div
          onClick={handleUploadClick}
          className="border-2 border-dashed border-cyan-300 rounded-lg p-8 text-center cursor-pointer hover:border-cyan-400 hover:bg-cyan-50 transition-colors"
        >
          <Upload className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
          <p className="text-gray-600 font-medium mb-1">
            {t('imageTest.clickToUpload')}
          </p>
          <p className="text-sm text-gray-500">{t('imageTest.uploadHint')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm font-medium text-gray-700">
                {imageFile?.name}
              </span>
              <button
                onClick={handleRemoveImage}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Remove image"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-100">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
                </div>
              ) : (
                <img
                  src={imageSrc}
                  alt="Test preview"
                  className="w-full h-auto max-h-96 object-contain"
                  style={{
                    filter: shouldBlurImage
                      ? `blur(${config.blurAmount}px)`
                      : 'none',
                    transition: 'filter 0.3s ease',
                  }}
                />
              )}
            </div>
          </div>

          {analysis && (
            <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">
                  {t('imageTest.modestyLevel')}
                </span>
                {modestyLevel && (
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold border ${getModestyLevelColor(
                      modestyLevel
                    )}`}
                  >
                    {getModestyLevelText(modestyLevel)}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-600">{t('imageTest.skinRatio')}</span>
                  <span className="ml-2 font-semibold text-gray-800">
                    {(analysis.skinRatio * 100).toFixed(1)}%
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">{t('imageTest.status')}</span>
                  <span
                    className={`ml-2 font-semibold flex items-center gap-1 ${
                      shouldBlurImage
                        ? 'text-red-600'
                        : 'text-green-600'
                    }`}
                  >
                    {shouldBlurImage ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        {t('imageTest.willBlur')}
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        {t('imageTest.notBlurred')}
                      </>
                    )}
                  </span>
                </div>
              </div>

              {analysis.likelyFaceOnly && (
                <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs text-blue-700">
                  ℹ️ {t('imageTest.likelyFaceOnly')}
                </div>
              )}

              <div className="pt-2 border-t border-gray-200 text-xs text-gray-500 space-y-1">
                <div>
                  {t('imageTest.topThirdSkin')} {(analysis.topThirdSkin * 100).toFixed(1)}%
                </div>
                <div>
                  {t('imageTest.middleSkin')} {(analysis.middleSkin * 100).toFixed(1)}%
                </div>
                <div>
                  {t('imageTest.bottomSkin')} {(analysis.bottomSkin * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}