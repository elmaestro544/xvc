# SciGenius (عبقري العلوم) - AI-Powered Research & Creative Assistant

A sophisticated, bilingual (English/Arabic) web application that serves as a multi-purpose AI-powered assistant with three distinct functionalities and easy LLM model switching.

## 🌟 Features

### 🔬 Academic Research Copilot
- Upload research papers (PDF, TXT, MD, Images)
- Interactive chat sessions with document analysis
- Google Search integration for finding related papers
- Real-time streaming responses
- Source citations and references

### ✨ Creative Prompt Generator
- Transform simple topics into detailed, evocative prompts
- Suitable for generative AI image and text models
- Copy-to-clipboard functionality
- Multi-language support

### 🏠 AI Interior Designer
- Upload room photos for redesign
- Multiple room types (Living Room, Bedroom, Kitchen, etc.)
- Various design styles (Modern, Minimalist, Bohemian, etc.)
- Before/after comparison view
- Download redesigned images

### 🤖 Easy LLM Model Switching
- **Gemini 2.5 Flash** - Fast text generation and analysis
- **Gemini 2.5 Flash (Image)** - Multimodal image understanding
- **GPT-4.1 Mini** - Compact OpenAI model
- **GPT-4.1 Nano** - Ultra-fast responses
- Real-time model switching without page reload

### 🌐 Bilingual Support
- Complete English and Arabic translations
- Automatic RTL (Right-to-Left) layout for Arabic
- Cultural adaptation for both languages

## 🎨 Design Features

- **Dark Theme** with glassmorphism effects
- **Custom Brand Colors** (Deep navy, vibrant red, blue accents)
- **Responsive Design** for all screen sizes
- **Smooth Animations** and micro-interactions
- **Custom Logo** with brain/AI symbolism
- **Professional Typography** and layout

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm
- Google Gemini API key

### Installation

1. **Clone or download the project**
   ```bash
   cd scigenius
   pnpm install
   ```

2. **Configure API Key**
   Edit `src/env.js` and replace `YOUR_GEMINI_API_KEY_HERE` with your actual Gemini API key:
   ```javascript
   export const config = {
     gemini: {
       apiKey: 'your-actual-api-key-here',
       // ... rest of config
     }
   };
   ```

3. **Start Development Server**
   ```bash
   pnpm run dev
   ```
   Open http://localhost:5173 in your browser

4. **Build for Production**
   ```bash
   pnpm run build
   ```
   Production files will be in the `dist/` directory

## 📁 Project Structure

```
scigenius/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── Header.jsx    # Main navigation header
│   │   ├── Footer.jsx    # Footer with social links
│   │   ├── Logo.jsx      # Custom SVG logo
│   │   ├── AuthModal.jsx # Login/register modal
│   │   ├── ModelSelector.jsx # LLM model switcher
│   │   ├── ResearchCopilot.jsx # Research assistant
│   │   ├── PromptGenerator.jsx # Creative prompt tool
│   │   └── InteriorDesigner.jsx # Room redesign tool
│   ├── constants/
│   │   └── i18n.js       # Internationalization strings
│   ├── services/
│   │   └── geminiService.js # Gemini API integration
│   ├── App.jsx           # Main application component
│   ├── App.css           # Custom styles and theme
│   ├── env.js            # Configuration file
│   └── main.jsx          # Application entry point
├── dist/                  # Production build output
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🔧 Configuration

### API Keys
The application supports multiple AI providers. Configure your API keys in `src/env.js`:

```javascript
export const config = {
  gemini: {
    apiKey: 'your-gemini-api-key',
    models: {
      text: 'gemini-2.5-flash',
      image: 'gemini-2.5-flash-image'
    }
  },
  availableModels: [
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'Google' },
    { id: 'gemini-2.5-flash-image', name: 'Gemini 2.5 Flash (Image)', provider: 'Google' },
    { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini', provider: 'OpenAI' },
    { id: 'gpt-4.1-nano', name: 'GPT-4.1 Nano', provider: 'OpenAI' }
  ]
};
```

### Customization
- **Colors**: Modify brand colors in `src/App.css`
- **Languages**: Add translations in `src/constants/i18n.js`
- **Models**: Add new models in `src/env.js` and update `geminiService.js`

## 🌐 Deployment

### Static Hosting (Recommended)
1. Build the project: `pnpm run build`
2. Upload the `dist/` folder to your web server
3. Configure your server to serve `index.html` for all routes

### Popular Hosting Platforms
- **Vercel**: Connect your Git repository for automatic deployments
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Use GitHub Actions for automated builds
- **Firebase Hosting**: Use Firebase CLI to deploy

### Server Configuration
For single-page applications, configure your server to redirect all routes to `index.html`:

**Apache (.htaccess)**
```apache
RewriteEngine On
RewriteRule ^(?!.*\.).*$ /index.html [L]
```

**Nginx**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 🔒 Security Notes

- **API Keys**: Never commit API keys to version control
- **Environment Variables**: Use environment variables in production
- **HTTPS**: Always use HTTPS in production
- **CORS**: Configure CORS properly for your domain

## 🛠️ Development

### Available Scripts
- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build locally
- `pnpm run lint` - Run ESLint

### Tech Stack
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **Lucide React** - Icon library
- **Radix UI** - Headless UI components
- **Google Generative AI** - AI integration

## 📝 License

This project is licensed under the MIT License. See the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the configuration guide

## 🎯 Roadmap

- [ ] Additional AI model integrations
- [ ] Voice input/output capabilities
- [ ] Advanced file format support
- [ ] Collaborative features
- [ ] Mobile app versions
- [ ] Plugin system for extensions

---

**SciGenius** - Empowering research and creativity with AI 🚀
