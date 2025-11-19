# CSS Peeker & Copier

A powerful Chrome extension for web developers and designers to inspect, copy, and analyze CSS styles with advanced features like Tailwind conversion, color palette extraction, and Figma export.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### Core Functionality
- **🔍 Element Inspection**: Hover over any element to see its computed styles
- **📋 One-Click Copy**: Copy CSS, text content, or Tailwind classes instantly
- **🎨 Smart Highlighting**: Visual feedback with precise element selection
- **⌨️ Keyboard Shortcuts**: Press `Escape` to deselect elements

### Pro Features
- **⚡ Tailwind Converter**: Automatically convert CSS styles to Tailwind utility classes
- **🎨 Color Palette Generator**: Extract up to 12 unique colors from elements and their children
- **📐 Figma Export**: Export styles as JSON for seamless design tool integration

### UX Enhancements
- **🌓 Theme Support**: Light, Dark, and Auto modes (follows system preference)
- **🔄 Element History**: Track your last 10 inspected elements with timestamps
- **⚙️ Enable/Disable Toggle**: Control extension activation from the popup
- **💾 Persistent Settings**: All preferences saved across browser sessions

## 🚀 Installation

### For Users (Chrome Web Store)
*Coming soon - extension will be published to Chrome Web Store*

### For Developers

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd css-peeker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the extension**
   ```bash
   npm run build
   ```

4. **Load in Chrome**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

## 📖 Usage

1. **Activate the extension** by clicking the icon in your toolbar
2. **Hover** over any element on a webpage to see the highlighter
3. **Click** to select an element and view its styles in the overlay
4. **Use the tabs** to switch between Current styles and History
5. **Copy** CSS, Tailwind classes, or Figma JSON with one click
6. **Extract colors** from the Palette section
7. **Customize** theme and settings from the popup

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **CRXJS** - Chrome extension plugin for Vite
- **Shadow DOM** - Style isolation

## 📁 Project Structure

```
css-peeker/
├── public/
│   └── icons/          # Extension icons
├── src/
│   ├── background/     # Service worker
│   ├── content/        # Content script & UI components
│   │   ├── Highlighter.tsx
│   │   ├── Overlay.tsx
│   │   ├── History.tsx
│   │   └── index.tsx
│   ├── popup/          # Extension popup
│   ├── utils/          # Utility functions
│   │   ├── storage.ts
│   │   ├── styleExtractor.ts
│   │   └── tailwindConverter.ts
│   └── index.css       # Global styles
├── manifest.json       # Extension manifest
└── package.json
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

Built with modern web technologies and best practices for Chrome extension development.

---

**Made with ❤️ for developers and designers**
