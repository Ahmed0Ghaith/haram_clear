# Haram Clear

A React-based web application for generating customizable image filter scripts. This tool allows you to configure settings for automatic image blurring based on modesty levels and skin tone detection.

## Features

- **Gender Filtering Configuration**: Set up filters for men, women, or both (requires ML models for actual detection)
- **Modesty Levels**: Configure thresholds for modest, normal, and immodest content
- **Blur Options**: Choose which modesty levels to blur
- **Advanced Settings**: Fine-tune blur amount, minimum image size, and scan delay
- **Live Script Generation**: Real-time generation of JavaScript code based on your configuration
- **One-Click Copy**: Easily copy the generated script to clipboard

## Project Structure

```
haram_clear/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx
│   │   ├── ConfigPanel.jsx
│   │   ├── GenderFilterPanel.jsx
│   │   ├── ModestyLevelsPanel.jsx
│   │   ├── BlurOptionsPanel.jsx
│   │   ├── AdvancedSettingsPanel.jsx
│   │   └── CodePreview.jsx
│   ├── constants/           # Configuration constants
│   │   └── config.js
│   ├── hooks/               # Custom React hooks
│   │   ├── useImageFilterConfig.js
│   │   └── useCopyToClipboard.js
│   ├── utils/               # Utility functions
│   │   └── scriptGenerator.js
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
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

## Usage

1. Configure your settings using the various panels:
   - **Gender Filtering**: Select which genders to filter (note: requires ML models)
   - **Modesty Levels**: Adjust thresholds for different modesty levels
   - **Blur Options**: Choose which levels should be blurred
   - **Advanced Settings**: Fine-tune technical parameters

2. View the generated script in the preview panel (optional)

3. Click "Copy Script" to copy the generated JavaScript code

4. Use the script in your website by adding it before the closing `</body>` tag, or test it in your browser console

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

## Notes

⚠️ **Important Limitations**:
- Gender detection requires ML models (not included in this implementation)
- Current version uses skin tone detection only
- May produce false positives (beaches, portraits, etc.)
- CORS restrictions may prevent scanning some images

## License

MIT License - feel free to use this project for your needs.