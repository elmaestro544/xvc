// Environment Configuration
// User-configurable file to hold API keys and settings

export const config = {
  // Google Gemini API Configuration
  gemini: {
    apiKey: 'AIzaSyBtEjQmcJt5AFN4Z8hxYVQvBbmer0no7RQ', // Replace with your actual API key
    models: {
      text: 'gemini-2.5-flash',
      image: 'gemini-2.5-flash-image'
    }
  },
  
  // Available LLM Models for easy switching
  availableModels: [
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'Google' },
    { id: 'gemini-2.5-flash-image', name: 'Gemini 2.5 Flash (Image)', provider: 'Google' },
    { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini', provider: 'OpenAI' },
    { id: 'gpt-4.1-nano', name: 'GPT-4.1 Nano', provider: 'OpenAI' }
  ],
  
  // Default settings
  defaultLanguage: 'en',
  maxFileSize: 10 * 1024 * 1024, // 10MB
  supportedFileTypes: ['.pdf', '.txt', '.md', '.jpg', '.jpeg', '.png', '.gif']
};

// Helper function to get current model
export const getCurrentModel = (modelId) => {
  return config.availableModels.find(model => model.id === modelId) || config.availableModels[0];
};

// Helper function to validate API key
export const isApiKeyConfigured = () => {
  return config.gemini.apiKey && config.gemini.apiKey !== 'AIzaSyBtEjQmcJt5AFN4Z8hxYVQvBbmer0no7RQ';
};
