# API Setup Guide for SciGenius

This guide explains how to obtain and configure API keys for SciGenius to enable all AI-powered features.

## 🔑 Required API Keys

### Google Gemini API (Primary)
SciGenius primarily uses Google's Gemini API for all AI features.

**How to get your Gemini API key:**

1. **Visit Google AI Studio**
   - Go to [aistudio.google.com](https://aistudio.google.com)
   - Sign in with your Google account

2. **Create API Key**
   - Click "Get API key" in the top navigation
   - Click "Create API key in new project" or select existing project
   - Copy the generated API key

3. **Configure in SciGenius**
   - Open `src/env.js` in your project
   - Replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key:
   ```javascript
   export const config = {
     gemini: {
       apiKey: 'your-actual-gemini-api-key-here',
       models: {
         text: 'gemini-2.5-flash',
         image: 'gemini-2.5-flash-image'
       }
     }
   };
   ```

### OpenAI API (Optional)
For GPT models support (if you want to use OpenAI models):

1. **Get OpenAI API Key**
   - Visit [platform.openai.com](https://platform.openai.com)
   - Sign up or log in
   - Go to API Keys section
   - Create a new API key

2. **Add to Configuration**
   ```javascript
   export const config = {
     gemini: {
       apiKey: 'your-gemini-key',
       // ... existing config
     },
     openai: {
       apiKey: 'your-openai-key',
       baseURL: 'https://api.openai.com/v1'
     }
   };
   ```

## 🔧 Configuration Options

### Model Selection
You can customize which models are available in the model selector:

```javascript
export const config = {
  // ... API keys above
  
  availableModels: [
    { 
      id: 'gemini-2.5-flash', 
      name: 'Gemini 2.5 Flash', 
      provider: 'Google',
      description: 'Fast and efficient for text generation and analysis'
    },
    { 
      id: 'gemini-2.5-flash-image', 
      name: 'Gemini 2.5 Flash (Image)', 
      provider: 'Google',
      description: 'Multimodal model for image understanding and generation'
    },
    { 
      id: 'gpt-4.1-mini', 
      name: 'GPT-4.1 Mini', 
      provider: 'OpenAI',
      description: 'Compact OpenAI model for quick responses'
    },
    { 
      id: 'gpt-4.1-nano', 
      name: 'GPT-4.1 Nano', 
      provider: 'OpenAI',
      description: 'Ultra-fast OpenAI model for simple tasks'
    }
  ]
};
```

### Feature-Specific Settings
```javascript
export const config = {
  // ... existing config
  
  // File upload limits
  maxFileSize: 10 * 1024 * 1024, // 10MB
  supportedFileTypes: ['.pdf', '.txt', '.md', '.jpg', '.jpeg', '.png', '.gif'],
  
  // Default settings
  defaultLanguage: 'en',
  defaultModel: 'gemini-2.5-flash',
  
  // API timeouts and limits
  apiTimeout: 30000, // 30 seconds
  maxTokens: 2048,
  temperature: 0.7
};
```

## 🔒 Security Best Practices

### Environment Variables (Production)
For production deployments, use environment variables instead of hardcoding API keys:

1. **Create `.env` file** (for local development):
   ```env
   VITE_GEMINI_API_KEY=your-gemini-key-here
   VITE_OPENAI_API_KEY=your-openai-key-here
   ```

2. **Update `src/env.js`**:
   ```javascript
   export const config = {
     gemini: {
       apiKey: import.meta.env.VITE_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE',
       models: {
         text: 'gemini-2.5-flash',
         image: 'gemini-2.5-flash-image'
       }
     },
     openai: {
       apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
       baseURL: 'https://api.openai.com/v1'
     }
   };
   ```

3. **Set Environment Variables in Production**:
   - **Vercel**: `vercel env add VITE_GEMINI_API_KEY`
   - **Netlify**: Site Settings > Environment Variables
   - **Other platforms**: Follow their documentation

### API Key Security
- ⚠️ **Never commit API keys to version control**
- ✅ Use environment variables in production
- ✅ Restrict API key usage by domain/IP when possible
- ✅ Monitor API usage and set billing alerts
- ✅ Rotate API keys regularly

## 🧪 Testing API Configuration

### Verification Steps
1. **Start the development server**: `pnpm run dev`
2. **Open browser console** (F12)
3. **Test each feature**:
   - Research Copilot: Upload a file and ask a question
   - Prompt Generator: Enter a topic and generate
   - Interior Designer: Upload an image (if using image model)
4. **Check for errors** in the console

### Common Error Messages
- `API key not configured`: Update `src/env.js` with your API key
- `Invalid API key`: Verify the key is correct and active
- `Quota exceeded`: Check your API usage limits
- `Model not found`: Verify the model ID is correct

## 💰 API Costs and Limits

### Google Gemini Pricing
- **Gemini 2.5 Flash**: Very cost-effective for text generation
- **Gemini 2.5 Flash (Image)**: Additional cost for image processing
- Check current pricing at [ai.google.dev/pricing](https://ai.google.dev/pricing)

### OpenAI Pricing
- **GPT-4.1 models**: Check [openai.com/pricing](https://openai.com/pricing)
- Monitor usage in your OpenAI dashboard

### Cost Optimization Tips
1. **Set usage limits** in your API provider dashboards
2. **Monitor usage regularly**
3. **Use appropriate models** for each task
4. **Implement caching** for repeated requests
5. **Set up billing alerts**

## 🔄 Model Switching Implementation

The application supports easy model switching through the UI. Here's how it works:

### Frontend Model Selection
Users can switch models using the model selector in the header. The selection is handled by:
- `ModelSelector.jsx` component
- `geminiService.js` for API calls
- State management in `App.jsx`

### Backend Model Routing
The `geminiService.js` handles different models:
```javascript
switchModel(modelId) {
  this.currentModel = modelId;
  this.chatSession = null; // Reset session when switching
}
```

### Adding New Models
To add support for new models:

1. **Update `src/env.js`**:
   ```javascript
   availableModels: [
     // ... existing models
     { 
       id: 'new-model-id', 
       name: 'New Model Name', 
       provider: 'Provider',
       description: 'Model description'
     }
   ]
   ```

2. **Update `geminiService.js`** if needed for provider-specific logic

3. **Test the new model** in the UI

## 📞 Support

### API Issues
- **Google Gemini**: [ai.google.dev/docs](https://ai.google.dev/docs)
- **OpenAI**: [platform.openai.com/docs](https://platform.openai.com/docs)

### SciGenius Issues
- Check the main README.md
- Review browser console errors
- Create an issue on GitHub

---

**Ready to power up SciGenius with AI!** 🤖✨
