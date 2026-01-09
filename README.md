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

### Manual Deployment

If you prefer to deploy manually:

1. Build the project:
   ```bash
   npm run build
   ```

2. Change the `base` in `vite.config.js` to match your repository name:
   ```js
   base: '/your-repo-name/'
   ```

3. Build again and push the `dist` folder to the `gh-pages` branch

### Important Notes

- Make sure the `base` path in `vite.config.js` matches your repository name
- The workflow automatically runs on pushes to the `main` branch
- You can also manually trigger it from the **Actions** tab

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

## Notes

⚠️ **Important Limitations**:
- Current version uses skin tone detection only
- May produce false positives (beaches, portraits, etc.)
- CORS restrictions may prevent scanning some images
- Image analysis is performed client-side and may vary based on image quality

## License

MIT License - feel free to use this project for your needs.