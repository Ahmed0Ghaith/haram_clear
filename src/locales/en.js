export const en = {
  // Header
  header: {
    title: 'Haram Clear',
    subtitle: 'Configure and generate your custom image blur script',
  },

  // Modesty Levels Panel
  modestyLevels: {
    title: 'Modesty Levels',
    modest: 'Modest',
    modestDesc: 'Face & hands only',
    normal: 'Normal',
    normalDesc: 'Casual clothing',
    immodest: 'Immodest',
    immodestDesc: 'Revealing clothing',
  },

  // Blur Options Panel
  blurOptions: {
    title: 'What to Blur',
    blurModest: 'Blur modest images',
    blurModestDesc: 'Face and hands only',
    blurNormal: 'Blur normal images',
    blurNormalDesc: 'Casual clothing',
    blurImmodest: 'Blur immodest images',
    blurImmodestDesc: 'Revealing clothing',
  },

  // Advanced Settings Panel
  advancedSettings: {
    title: 'Advanced Settings',
    blurAmount: 'Blur Amount',
    minImageSize: 'Min Image Size',
    scanDelay: 'Scan Delay',
    px: 'px',
    ms: 'ms',
  },

  // Image Test Panel
  imageTest: {
    title: 'Test Image',
    clickToUpload: 'Click to upload an image',
    uploadHint: 'Test the filter on your image (PNG, JPG, GIF)',
    modestyLevel: 'Modesty Level:',
    skinRatio: 'Skin Ratio:',
    status: 'Status:',
    willBlur: 'Will Blur',
    notBlurred: 'Not Blurred',
    likelyFaceOnly: 'Likely face-only image detected',
    topThirdSkin: 'Top Third Skin:',
    middleSkin: 'Middle Skin:',
    bottomSkin: 'Bottom Skin:',
  },

  // Code Preview
  codePreview: {
    title: 'Generated Script',
    showPreview: 'Show Preview',
    hidePreview: 'Hide Preview',
    copyScript: 'Copy Script',
    copied: 'Copied!',
    howToUse: 'How to Use:',
    howToUseSteps: [
      'Click "Copy Script" above',
      'Add it before closing </body> tag on your website',
      'Or paste in browser console to test',
      'Images will be automatically blurred based on your settings',
    ],
    importantNotes: '⚠️ Important Notes:',
    notes: [
      'Gender detection requires ML models (not included)',
      'Current version uses skin tone detection only',
      'May have false positives (beaches, portraits, etc.)',
      'CORS restrictions may prevent scanning some images',
    ],
  },

  // Modesty Levels
  modestyLevel: {
    modest: 'MODEST',
    normal: 'NORMAL',
    immodest: 'IMMODEST',
    very_immodest: 'VERY IMMODEST',
  },

  // Footer
  footer: {
    tip: '💡 Tip: Test the script in your browser console first before adding to your website',
  },

  // Language Switcher
  language: {
    english: 'English',
    arabic: 'العربية',
  },
};