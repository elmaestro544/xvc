import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { User, LogOut, Globe, Settings } from 'lucide-react';
import Logo from './Logo';
import AuthModal from './AuthModal';
import ModelSelector from './ModelSelector';

const Header = ({ 
  currentView, 
  onViewChange, 
  language, 
  onLanguageChange, 
  translations, 
  isAuthenticated, 
  onAuthChange,
  currentModel,
  onModelChange 
}) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showModelSelector, setShowModelSelector] = useState(false);

  const navItems = [
    { id: 'research', label: translations.nav.research },
    { id: 'prompt', label: translations.nav.prompt },
    { id: 'interior', label: translations.nav.interior }
  ];

  const handleLogin = (userData) => {
    onAuthChange(true, userData);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    onAuthChange(false, null);
  };

  return (
    <>
      <header className="sticky top-0 z-50 glass-header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <Logo className="w-10 h-10 glow-red" />
              <div>
                <h1 className="text-xl font-bold text-brand-text">
                  {translations.appTitle}
                </h1>
                <p className="text-sm text-brand-text-light hidden md:block">
                  {translations.appSubtitle}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  className={`
                    transition-all duration-200
                    ${currentView === item.id 
                      ? 'bg-brand-red text-white glow-red' 
                      : 'text-brand-text-light hover:text-brand-text hover:bg-brand-light-dark'
                    }
                  `}
                  onClick={() => onViewChange(item.id)}
                >
                  {item.label}
                </Button>
              ))}
            </nav>

            {/* Right side controls */}
            <div className="flex items-center space-x-2">
              {/* Model Selector */}
              <Button
                variant="ghost"
                size="sm"
                className="text-brand-text-light hover:text-brand-text"
                onClick={() => setShowModelSelector(true)}
              >
                <Settings className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">{currentModel?.name}</span>
              </Button>

              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="text-brand-text-light hover:text-brand-text"
                onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')}
              >
                <Globe className="w-4 h-4 mr-2" />
                {translations.common.language}
              </Button>

              {/* Authentication */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="glow-blue-hover">
                      <User className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-brand-light-dark border-brand-text-light">
                    <DropdownMenuItem 
                      onClick={handleLogout}
                      className="text-brand-text hover:bg-brand-dark"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {translations.auth.logout}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white glow-red-hover"
                  onClick={() => setShowAuthModal(true)}
                >
                  {translations.auth.login}
                </Button>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="md:hidden mt-4 flex space-x-1 overflow-x-auto">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={currentView === item.id ? "default" : "ghost"}
                size="sm"
                className={`
                  whitespace-nowrap transition-all duration-200
                  ${currentView === item.id 
                    ? 'bg-brand-red text-white glow-red' 
                    : 'text-brand-text-light hover:text-brand-text hover:bg-brand-light-dark'
                  }
                `}
                onClick={() => onViewChange(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
        translations={translations}
        language={language}
      />

      {/* Model Selector Modal */}
      <ModelSelector
        isOpen={showModelSelector}
        onClose={() => setShowModelSelector(false)}
        currentModel={currentModel}
        onModelChange={onModelChange}
        translations={translations}
      />
    </>
  );
};

export default Header;
