# Haram Clear

A React-based web application for generating customizable image filter scripts. This tool allows you to configure settings for automatic image blurring based on modesty levels and skin tone detection.

## Features

- **Modesty Levels**: Configure thresholds for modest, normal, and immodest content
- **Blur Options**: Choose which modesty levels to blur
- **Advanced Settings**: Fine-tune blur amount, minimum image size, and scan delay
- **Image Testing**: Upload and test images to see the filter in action
- **Live Script Generation**: Real-time generation of JavaScript code based on your configuration
- **One-Click Copy**: Easily copy the generated script to clipboard
- **Bilingual Support**: English and Arabic (العربية) with RTL support

## Project Structure

```
haram_clear/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx
│   │   ├── ConfigPanel.jsx
│   │   ├── ModestyLevelsPanel.jsx
│   │   ├── BlurOptionsPanel.jsx
│   │   ├── AdvancedSettingsPanel.jsx
│   │   ├── ImageTestPanel.jsx
│   │   ├── CodePreview.jsx
│   │   └── LanguageSwitcher.jsx
│   ├── constants/           # Configuration constants
│   │   └── config.js
│   ├── contexts/            # React contexts
│   │   └── I18nContext.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useImageFilterConfig.js
│   │   └── useCopyToClipboard.js
│   ├── locales/             # Translation files
│   │   ├── en.js
│   │   └── ar.js
│   ├── utils/               # Utility functions
│   │   ├── scriptGenerator.js
│   │   └── imageAnalyzer.js
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .github/
    └── workflows/
        └── deploy.yml
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd haram_clear
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Deploy to GitHub Pages

This project is configured to automatically deploy to GitHub Pages using GitHub Actions.

### Automatic Deployment (Recommended)

1. **Enable GitHub Pages** in your repository:
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**

2. **Push to main branch**:
   - The workflow will automatically build and deploy your site
   - After the workflow completes, your site will be available at:
     ```
     https://<your-username>.github.io/haram_clear/
     ```


## Usage

1. Configure your settings using the various panels:
   - **Test Image**: Upload an image to see the filter effect
   - **Modesty Levels**: Adjust thresholds for different modesty levels
   - **Blur Options**: Choose which levels should be blurred
   - **Advanced Settings**: Fine-tune technical parameters

2. Switch between English and Arabic using the language switcher in the header

3. View the generated script in the preview panel (optional)

4. Click "Copy Script" to copy the generated JavaScript code

5. Use the script in your website by adding it before the closing `</body>` tag, or test it in your browser console

## Code Organization

This project follows clean code principles:

- **Separation of Concerns**: Each component has a single responsibility
- **Reusable Hooks**: Custom hooks encapsulate state management logic
- **Constants Management**: All configuration constants are centralized
- **Utility Functions**: Script generation logic is isolated in utils
- **Component Composition**: Large components are broken down into smaller, focused components

## Technologies

- **React 18**: UI framework
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **i18n**: Internationalization support (English/Arabic)

## Gender Detection

The script supports gender-specific blurring for immodest images. To enable gender detection:

1. **Include face-api.js library** BEFORE your generated script:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/face-api.js@latest/dist/face-api.min.js"></script>
   ```

2. **Models are loaded automatically** from CDN when gender detection is enabled in your configuration.

3. **If face-api.js is not available**, the script will fall back to blurring all immodest images based on your gender-specific settings (when gender cannot be determined).

### Alternative Options

- **Cloud APIs**: You can modify the `detectGender()` function to use AWS Rekognition, Google Vision API, or Azure Computer Vision
- **TensorFlow.js**: You can integrate custom TensorFlow.js models for gender detection
- **Heuristic-based**: Currently defaults to null (unknown) when ML models are not available

## Notes

⚠️ **Important Limitations**:
- Gender detection requires face-api.js library (optional - see setup above)
- Current version uses skin tone detection for modesty level analysis
- May produce false positives (beaches, portraits, etc.)
- CORS restrictions may prevent scanning some images
- Image analysis is performed client-side and may vary based on image quality
- Gender detection accuracy depends on face visibility and image quality

## License

MIT License - feel free to use this project for your needs.