/**
 * Analyzes an image to detect skin tone pixels and determine modesty level
 * @param {HTMLImageElement} img - The image element to analyze
 * @returns {Object|null} Analysis result with skinRatio and other metrics
 */
export function analyzeSkin(img) {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    const maxDim = 300;
    const scale = Math.min(
      1,
      maxDim / Math.max(img.naturalWidth, img.naturalHeight)
    );

    canvas.width = Math.floor(img.naturalWidth * scale);
    canvas.height = Math.floor(img.naturalHeight * scale);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    const totalPixels = data.length / 4;

    let skinPixels = 0;
    const bandHeight = Math.floor(canvas.height / 10);
    const bandSkinCounts = new Array(10).fill(0);

    for (let y = 0; y < canvas.height; y++) {
      const bandIndex = Math.floor(y / bandHeight);

      for (let x = 0; x < canvas.width; x++) {
        const i = (y * canvas.width + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const isSkin =
          r > 95 &&
          g > 40 &&
          b > 20 &&
          r > g &&
          r > b &&
          Math.abs(r - g) > 15 &&
          r - Math.min(g, b) > 15 &&
          r + g + b > 220 &&
          Math.max(r, g, b) - Math.min(r, b) > 20;

        if (isSkin) {
          skinPixels++;
          if (bandIndex < 10) bandSkinCounts[bandIndex]++;
        }
      }
    }

    const skinRatio = skinPixels / totalPixels;
    const pixelsPerBand = totalPixels / 10;
    const topThirdSkin =
      (bandSkinCounts[0] + bandSkinCounts[1] + bandSkinCounts[2]) /
      (pixelsPerBand * 3);
    const middleSkin =
      (bandSkinCounts[3] + bandSkinCounts[4] + bandSkinCounts[5]) /
      (pixelsPerBand * 3);
    const bottomSkin =
      (bandSkinCounts[6] + bandSkinCounts[7] + bandSkinCounts[8]) /
      (pixelsPerBand * 3);
    const likelyFaceOnly =
      topThirdSkin > 0.3 && middleSkin < 0.15 && bottomSkin < 0.1;

    return {
      skinRatio,
      likelyFaceOnly,
      topThirdSkin,
      middleSkin,
      bottomSkin,
    };
  } catch (e) {
    console.error('Error analyzing image:', e);
    return null;
  }
}

/**
 * Determines the modesty level based on analysis and configuration
 * @param {Object} analysis - Analysis result from analyzeSkin
 * @param {Object} config - Configuration object
 * @returns {string|null} Modesty level (modest, normal, immodest, very_immodest)
 */
export function getModestyLevel(analysis, config) {
  if (!analysis) return null;
  const { skinRatio, likelyFaceOnly } = analysis;

  const modestThreshold = config.modestThreshold / 100;
  const normalThreshold = config.normalThreshold / 100;
  const immodestThreshold = config.immodestThreshold / 100;

  if (likelyFaceOnly && skinRatio < 0.25) return 'modest';
  if (skinRatio < modestThreshold) return 'modest';
  if (skinRatio < normalThreshold) return 'normal';
  if (skinRatio < immodestThreshold) return 'immodest';
  return 'very_immodest';
}

/**
 * Determines if an image should be blurred based on analysis and configuration
 * @param {Object} analysis - Analysis result from analyzeSkin
 * @param {Object} config - Configuration object
 * @param {string|null} detectedGender - Optional detected gender ('female', 'male', or null)
 * @returns {boolean} Whether the image should be blurred
 */
export function shouldBlur(analysis, config, detectedGender = null) {
  if (!analysis) return false;
  const modestyLevel = getModestyLevel(analysis, config);
  const hasPerson = analysis.skinRatio > 0.1;
  if (!hasPerson) return false;

  switch (modestyLevel) {
    case 'modest':
      return config.blurModest;
    case 'normal':
      return config.blurNormal;
    case 'immodest':
    case 'very_immodest':
      // Check if immodest blurring is enabled
      if (!config.blurImmodest) return false;
      
      // For immodest images, check gender-specific options if gender is detected
      if (detectedGender === 'female' || detectedGender === 'woman') {
        return config.blurImmodestWomen === true;
      } else if (detectedGender === 'male' || detectedGender === 'man') {
        return config.blurImmodestMen === true;
      } else {
        // If gender is unknown, blur if either option is enabled (default behavior)
        const blurWomen = config.blurImmodestWomen === true;
        const blurMen = config.blurImmodestMen === true;
        return blurWomen || blurMen;
      }
    default:
      return false;
  }
}

/**
 * Creates a data URL from a file
 * @param {File} file - The file to convert
 * @returns {Promise<string>} Data URL of the image
 */
export function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}