import React, { useState, useEffect } from 'react';
import './App.css';
import { i18n } from './constants/i18n';
import { config, getCurrentModel } from './env';
import geminiService from './services/geminiService';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ResearchCopilot from './components/ResearchCopilot';
import PromptGenerator from './components/PromptGenerator';
import InteriorDesigner from './components/InteriorDesigner';

function App() {
  const [currentView, setCurrentView] = useState('research');
  const [language, setLanguage] = useState('en');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [currentModel, setCurrentModel] = useState(getCurrentModel(config.gemini.models.text));

  // Get translations for current language
  const translations = i18n[language];

  // Handle language change and RTL
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  // Handle model change
  const handleModelChange = (model) => {
    setCurrentModel(model);
    geminiService.switchModel(model.id);
  };

  // Handle authentication
  const handleAuthChange = (authenticated, userData) => {
    setIsAuthenticated(authenticated);
    setUser(userData);
  };

  // Render current view
  const renderCurrentView = () => {
    switch (currentView) {
      case 'research':
        return (
          <ResearchCopilot 
            translations={translations} 
            language={language}
          />
        );
      case 'prompt':
        return (
          <PromptGenerator 
            translations={translations} 
            language={language}
          />
        );
      case 'interior':
        return (
          <InteriorDesigner 
            translations={translations} 
            language={language}
          />
        );
      default:
        return (
          <ResearchCopilot 
            translations={translations} 
            language={language}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        language={language}
        onLanguageChange={setLanguage}
        translations={translations}
        isAuthenticated={isAuthenticated}
        onAuthChange={handleAuthChange}
        currentModel={currentModel}
        onModelChange={handleModelChange}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>
      
      <Footer translations={translations} />
    </div>
  );
}

export default App;
