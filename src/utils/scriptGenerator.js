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
    
    // Gender-specific blur options (for immodest images)
    blurImmodestWomen: ${config.blurImmodestWomen},
    blurImmodestMen: ${config.blurImmodestMen},
    
    // Technical settings
    blurAmount: ${config.blurAmount},
    minImageSize: ${config.minImageSize},
    scanDelay: ${config.scanDelay},
    
    // Gender detection settings
    useGenderDetection: ${config.blurImmodestWomen || config.blurImmodestMen ? 'true' : 'false'},
    genderDetectionEnabled: ${config.blurImmodestWomen || config.blurImmodestMen ? 'true' : 'false'},
  };
  /* ========================================== */

  console.log("[Image Filter] Initializing...");

  // Load face-api.js for gender detection (optional - only if gender-specific blur is enabled)
  let faceApiLoaded = false;
  let faceApiModelsLoaded = false;
  
  if (CONFIG.genderDetectionEnabled) {
    // Check if face-api.js is already loaded
    if (typeof faceapi !== 'undefined') {
      faceApiLoaded = true;
      console.log("[Image Filter] face-api.js detected, loading models...");
      
      // Load models from CDN (use jsdelivr for face-api.js)
      try {
        // Use the correct model path for face-api.js
        const modelUrl = 'https://cdn.jsdelivr.net/npm/face-api.js@latest/weights/';
        
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(modelUrl),
          faceapi.nets.faceLandmark68Net.loadFromUri(modelUrl),
          faceapi.nets.faceRecognitionNet.loadFromUri(modelUrl),
          faceapi.nets.ageGenderNet.loadFromUri(modelUrl)
        ]);
        faceApiModelsLoaded = true;
        console.log("[Image Filter] Gender detection models loaded successfully");
      } catch (e) {
        console.warn("[Image Filter] Failed to load gender detection models:", e);
        console.warn("[Image Filter] Gender detection disabled - will blur all immodest images");
        console.warn("[Image Filter] Note: Models are ~2-3MB and may take a few seconds to load");
      }
    } else {
      console.warn("[Image Filter] face-api.js not found. To enable gender detection:");
      console.warn("  1. Include face-api.js in your page BEFORE this script:");
      console.warn("     <script src='https://cdn.jsdelivr.net/npm/face-api.js@latest/dist/face-api.min.js'></script>");
      console.warn("  2. Models (~2-3MB) will be loaded automatically from CDN");
      console.warn("  3. If face-api.js is not available, gender detection is disabled");
      console.warn("[Image Filter] Continuing without gender detection - will blur based on settings");
    }
  }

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

  /**
   * Detects gender in an image using face-api.js (if available)
   * Falls back to null (unknown) if face-api.js is not loaded
   * @param {HTMLImageElement} img - Image element to analyze
   * @returns {Promise<string|null>} 'female', 'male', or null if unknown/not detected
   */
  async function detectGender(img) {
    // Only attempt detection if gender-specific blur is enabled and face-api is loaded
    if (!CONFIG.useGenderDetection || !faceApiLoaded || !faceApiModelsLoaded) {
      return null;
    }

    try {
      // Detect faces and predict gender using face-api.js
      // Using TinyFaceDetector for faster processing
      const detections = await faceapi
        .detectAllFaces(img, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.5 }))
        .withFaceLandmarks()
        .withAgeAndGender();

      if (!detections || detections.length === 0) {
        return null; // No faces detected
      }

      // Get the largest face (most prominent person in the image)
      const largestFace = detections.reduce((prev, current) => {
        const prevBox = prev.detection ? prev.detection.box : prev.box;
        const currentBox = current.detection ? current.detection.box : current.box;
        const prevSize = prevBox.width * prevBox.height;
        const currentSize = currentBox.width * currentBox.height;
        return currentSize > prevSize ? current : prev;
      });

      // face-api.js returns gender as 'male' or 'female' with genderProbability
      const gender = largestFace.gender;
      const confidence = largestFace.genderProbability || 0;

      // Only return gender if confidence is reasonable (threshold: 0.6 = 60%)
      // This helps reduce false positives
      if (confidence > 0.6 && (gender === 'male' || gender === 'female')) {
        return gender.toLowerCase(); // 'male' or 'female'
      }

      return null; // Low confidence or invalid gender
    } catch (e) {
      // Silent fail - return null if detection fails (CORS, invalid image, etc.)
      console.debug("[Image Filter] Gender detection failed for image:", e.message);
      return null;
    }
  }

  async function shouldBlur(analysis, img) {
    if (!analysis) return false;
    const modestyLevel = getModestyLevel(analysis);
    const hasPerson = analysis.skinRatio > 0.10;
    if (!hasPerson) return false;
    
    switch(modestyLevel) {
      case 'modest': return CONFIG.blurModest;
      case 'normal': return CONFIG.blurNormal;
      case 'immodest':
      case 'very_immodest': 
        // Check if immodest blurring is enabled
        if (!CONFIG.blurImmodest) return false;
        
        // For immodest images, check gender-specific options
        const gender = await detectGender(img);
        
        if (gender === 'female' || gender === 'woman') {
          return CONFIG.blurImmodestWomen === true;
        } else if (gender === 'male' || gender === 'man') {
          return CONFIG.blurImmodestMen === true;
        } else {
          // If gender is unknown, blur if either option is enabled
          // This ensures images are blurred when gender cannot be determined
          return CONFIG.blurImmodestWomen === true || CONFIG.blurImmodestMen === true;
        }
    }
    return false;
  }

  // Wait for image to load if not already loaded
  function waitForImageLoad(img) {
    // Check if image uses lazy loading with data-src
    const lazySrc = img.dataset.src || img.getAttribute('data-src');
    if (lazySrc && (!img.src || img.src === window.location.href)) {
      // Image hasn't loaded yet (still has placeholder or no src)
      // Return without waiting - IntersectionObserver will handle it
      return Promise.resolve();
    }
    
    if (img.complete && img.naturalWidth > 0 && img.src) {
      return Promise.resolve();
    }
    
    // If image has no src or is placeholder, skip
    if (!img.src || img.src === window.location.href || img.src === '') {
      return Promise.resolve();
    }
    
    return new Promise((resolve) => {
      if (img.complete && img.naturalWidth > 0) {
        resolve();
        return;
      }
      
      const timeout = setTimeout(() => {
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        resolve(); // Resolve anyway to continue
      }, 3000); // 3 second timeout
      
      const onLoad = () => {
        clearTimeout(timeout);
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        resolve();
      };
      
      const onError = () => {
        clearTimeout(timeout);
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        resolve(); // Resolve even on error to continue
      };
      
      img.addEventListener('load', onLoad, { once: true });
      img.addEventListener('error', onError, { once: true });
    });
  }

  async function scanImage(img) {
    // Skip if already processed or in iframe
    if (processedImages.has(img) || 
        img.classList.contains("haram-blur") ||
        img.closest("iframe")) {
      return;
    }

    // Wait for image to load (for lazy-loaded images)
    await waitForImageLoad(img);

    // Check dimensions after loading
    if (img.naturalWidth < CONFIG.minImageSize || 
        img.naturalHeight < CONFIG.minImageSize ||
        !img.src || 
        img.src === window.location.href) {
      return; // Skip placeholder or invalid images
    }

    // Mark as processed to avoid duplicate scans
    processedImages.add(img);

    try {
      const analysis = analyzeSkin(img);
      if (await shouldBlur(analysis, img)) {
        const modestyLevel = getModestyLevel(analysis);
        const skinPercent = (analysis.skinRatio * 100).toFixed(1);
        img.classList.add("haram-blur");
        img.title = \`Blurred: \${modestyLevel} (\${skinPercent}% skin)\`;
        console.log(\`[Image Filter] Blurred - \${modestyLevel}, \${skinPercent}%\`, img.src.substring(0, 60));
      }
    } catch (e) {
      console.debug("[Image Filter] Error scanning image:", e);
    }
  }

  async function scanBatch(images) {
    for (let i = 0; i < images.length; i++) {
      await scanImage(images[i]);
      if (i % 5 === 0 && i > 0) {
        await new Promise(r => setTimeout(r, CONFIG.scanDelay));
      }
    }
  }

  // Scan existing images
  const existingImages = Array.from(document.querySelectorAll("img"));
  await scanBatch(existingImages);
  console.log(\`[Image Filter] Scanned \${existingImages.length} initial images\`);

  // Use IntersectionObserver to detect images entering viewport (lazy loading)
  const intersectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.tagName === 'IMG') {
        const img = entry.target;
        
        // Check if this is a lazy-loaded image that needs src update
        const lazySrc = img.dataset.src || img.getAttribute('data-src');
        if (lazySrc && (!img.src || img.src === window.location.href || img.src === '')) {
          // Wait a bit for lazy loading library to set the src
          setTimeout(() => {
            scanImage(img);
          }, 100);
        } else {
          scanImage(img);
        }
        
        // Keep observing in case src changes later
        // Only unobserve if image is fully processed and blurred
        if (img.classList.contains('haram-blur')) {
          intersectionObserver.unobserve(img);
        }
      }
    });
  }, {
    rootMargin: '100px', // Start checking 100px before image enters viewport
    threshold: 0.01
  });

  // Observe all existing images for lazy loading
  document.querySelectorAll('img').forEach(img => {
    if (!processedImages.has(img)) {
      intersectionObserver.observe(img);
    }
  });

  // MutationObserver for newly added images to DOM
  const mutationObserver = new MutationObserver(mutations => {
    const newImages = [];
    mutations.forEach(m => {
      m.addedNodes.forEach(n => {
        if (n.tagName === "IMG") {
          newImages.push(n);
          // Also observe for lazy loading
          if (!processedImages.has(n)) {
            intersectionObserver.observe(n);
          }
        } else if (n.querySelectorAll) {
          const imgs = n.querySelectorAll("img");
          imgs.forEach(img => {
            newImages.push(img);
            if (!processedImages.has(img)) {
              intersectionObserver.observe(img);
            }
          });
        }
      });
      
      // Handle src/data-src changes (for lazy loading libraries)
      if (m.type === 'attributes' && m.attributeName === 'src' && m.target.tagName === 'IMG') {
        if (!processedImages.has(m.target)) {
          scanImage(m.target);
        }
      }
    });
    
    if (newImages.length > 0) {
      scanBatch(newImages);
    }
  });

  mutationObserver.observe(document.body, { 
    childList: true, 
    subtree: true,
    attributes: true,
    attributeFilter: ['src', 'data-src'] // Watch for src changes (lazy loading)
  });

  // Listen for load events on images (catch images that load after being added)
  document.addEventListener("load", (e) => {
    if (e.target.tagName === "IMG" && !processedImages.has(e.target)) {
      scanImage(e.target);
    }
  }, true);

  // Periodic scan for any missed images that loaded asynchronously
  let scanCount = 0;
  const periodicScan = setInterval(() => {
    const allImages = Array.from(document.querySelectorAll("img"));
    const unprocessed = allImages.filter(img => 
      !processedImages.has(img) && 
      img.src && 
      img.src !== window.location.href &&
      img.src !== '' &&
      !img.closest("iframe") &&
      !img.classList.contains("haram-blur")
    );
    
    if (unprocessed.length > 0) {
      console.log(\`[Image Filter] Found \${unprocessed.length} unprocessed images, scanning...\`);
      // Re-observe any new images that weren't being watched
      unprocessed.forEach(img => {
        if (!intersectionObserver.takeRecords().some(entry => entry.target === img)) {
          intersectionObserver.observe(img);
        }
      });
      scanBatch(unprocessed);
    }
    
    scanCount++;
    // Stop periodic scanning after 30 seconds to reduce overhead
    // Images should be caught by IntersectionObserver or MutationObserver by then
    if (scanCount > 3) {
      clearInterval(periodicScan);
      console.log("[Image Filter] Periodic scan stopped, relying on observers");
    }
  }, 10000); // Every 10 seconds

  console.log("[Image Filter] Active and monitoring (with lazy-load support)");
  window.imageFilterConfig = CONFIG;
})();`;
}