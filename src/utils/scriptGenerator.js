/**
 * Generates the image filter script based on the provided configuration
 * @param {Object} config - Configuration object with all filter settings
 * @returns {string} - Generated JavaScript code as a string
 */
export function generateScript(config) {
  return `(async function () {
  /* ================= CONFIG ================= */
  const CONFIG = {
    // Modesty levels (skin exposure thresholds %)
    modestThreshold: ${config.modestThreshold / 100},
    normalThreshold: ${config.normalThreshold / 100},
    immodestThreshold: ${config.immodestThreshold / 100},
    
    // Which modesty levels to blur
    blurModest: ${config.blurModest},
    blurNormal: ${config.blurNormal},
    blurImmodest: ${config.blurImmodest},
    
    // Technical settings
    blurAmount: ${config.blurAmount},
    minImageSize: ${config.minImageSize},
    scanDelay: ${config.scanDelay},
  };
  /* ========================================== */

  console.log("[Image Filter] Initializing...");

  const style = document.createElement("style");
  style.innerHTML = \`
    .haram-blur {
      filter: blur(\${CONFIG.blurAmount}px) !important;
      transition: filter 0.3s ease;
      pointer-events: none;
    }
  \`;
  document.head.appendChild(style);

  const processedImages = new WeakSet();

  function analyzeSkin(img) {
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      
      const maxDim = 300;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
      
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
          
          const isSkin = (
            r > 95 && g > 40 && b > 20 &&
            r > g && r > b &&
            Math.abs(r - g) > 15 &&
            r - Math.min(g, b) > 15 &&
            (r + g + b) > 220 &&
            Math.max(r, g, b) - Math.min(r, b) > 20
          );
          
          if (isSkin) {
            skinPixels++;
            if (bandIndex < 10) bandSkinCounts[bandIndex]++;
          }
        }
      }
      
      const skinRatio = skinPixels / totalPixels;
      const topThirdSkin = (bandSkinCounts[0] + bandSkinCounts[1] + bandSkinCounts[2]) / (totalPixels / 10 * 3);
      const middleSkin = (bandSkinCounts[3] + bandSkinCounts[4] + bandSkinCounts[5]) / (totalPixels / 10 * 3);
      const bottomSkin = (bandSkinCounts[6] + bandSkinCounts[7] + bandSkinCounts[8]) / (totalPixels / 10 * 3);
      const likelyFaceOnly = topThirdSkin > 0.3 && middleSkin < 0.15 && bottomSkin < 0.1;
      
      return { skinRatio, likelyFaceOnly, topThirdSkin, middleSkin, bottomSkin };
    } catch (e) {
      return null;
    }
  }

  function getModestyLevel(analysis) {
    if (!analysis) return null;
    const { skinRatio, likelyFaceOnly } = analysis;
    
    if (likelyFaceOnly && skinRatio < 0.25) return 'modest';
    if (skinRatio < CONFIG.modestThreshold) return 'modest';
    if (skinRatio < CONFIG.normalThreshold) return 'normal';
    if (skinRatio < CONFIG.immodestThreshold) return 'immodest';
    return 'very_immodest';
  }

  function shouldBlur(analysis) {
    if (!analysis) return false;
    const modestyLevel = getModestyLevel(analysis);
    const hasPerson = analysis.skinRatio > 0.10;
    if (!hasPerson) return false;
    
    switch(modestyLevel) {
      case 'modest': return CONFIG.blurModest;
      case 'normal': return CONFIG.blurNormal;
      case 'immodest':
      case 'very_immodest': return CONFIG.blurImmodest;
    }
    return false;
  }

  async function scanImage(img) {
    if (processedImages.has(img) || !img.complete || 
        img.naturalWidth < CONFIG.minImageSize || 
        img.naturalHeight < CONFIG.minImageSize ||
        img.classList.contains("haram-blur") ||
        img.closest("iframe")) {
      return;
    }

    processedImages.add(img);

    try {
      const analysis = analyzeSkin(img);
      if (shouldBlur(analysis)) {
        const modestyLevel = getModestyLevel(analysis);
        const skinPercent = (analysis.skinRatio * 100).toFixed(1);
        img.classList.add("haram-blur");
        img.title = \`Blurred: \${modestyLevel} (\${skinPercent}% skin)\`;
        console.log(\`[Image Filter] Blurred - \${modestyLevel}, \${skinPercent}%\`, img.src.substring(0, 60));
      }
    } catch (e) {}
  }

  async function scanBatch(images) {
    for (let i = 0; i < images.length; i++) {
      await scanImage(images[i]);
      if (i % 5 === 0 && i > 0) {
        await new Promise(r => setTimeout(r, CONFIG.scanDelay));
      }
    }
  }

  const existingImages = Array.from(document.querySelectorAll("img"));
  await scanBatch(existingImages);
  console.log(\`[Image Filter] Scanned \${existingImages.length} images\`);

  const observer = new MutationObserver(mutations => {
    const newImages = [];
    mutations.forEach(m => {
      m.addedNodes.forEach(n => {
        if (n.tagName === "IMG") newImages.push(n);
        else if (n.querySelectorAll) newImages.push(...n.querySelectorAll("img"));
      });
    });
    if (newImages.length > 0) scanBatch(newImages);
  });

  observer.observe(document.body, { childList: true, subtree: true });
  document.addEventListener("load", (e) => {
    if (e.target.tagName === "IMG") scanImage(e.target);
  }, true);

  console.log("[Image Filter] Active and monitoring");
  window.imageFilterConfig = CONFIG;
})();`;
}