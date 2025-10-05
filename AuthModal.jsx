import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Mail, Lock, Chrome } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onLogin, translations, language }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      const userData = {
        email: formData.email,
        name: formData.email.split('@')[0]
      };
      onLogin(userData);
      setIsLoading(false);
      setFormData({ email: '', password: '' });
    }, 1000);
  };

  const handleGoogleSignIn = () => {
    // Simulate Google sign-in
    setIsLoading(true);
    setTimeout(() => {
      const userData = {
        email: 'user@gmail.com',
        name: 'Google User'
      };
      onLogin(userData);
      setIsLoading(false);
    }, 1000);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-brand-light-dark border-brand-text-light max-w-md">
        <DialogHeader>
          <DialogTitle className="text-brand-text text-center text-xl">
            {isLoginMode ? translations.auth.login : translations.auth.register}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-brand-text">
              {translations.auth.email}
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-brand-text-light" />
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="pl-10 bg-brand-dark border-brand-text-light text-brand-text focus:border-brand-red"
                placeholder="user@example.com"
                required
                dir={language === 'ar' ? 'ltr' : 'ltr'} // Email always LTR
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-brand-text">
              {translations.auth.password}
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-brand-text-light" />
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="pl-10 bg-brand-dark border-brand-text-light text-brand-text focus:border-brand-red"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-brand-red hover:bg-red-600 text-white glow-red-hover"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                {translations.common.loading}
              </div>
            ) : (
              isLoginMode ? translations.auth.login : translations.auth.createAccount
            )}
          </Button>

          {/* Google Sign In */}
          <Button
            type="button"
            variant="outline"
            className="w-full border-brand-text-light text-brand-text hover:bg-brand-dark"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            <Chrome className="w-4 h-4 mr-2" />
            {translations.auth.signInWithGoogle}
          </Button>

          {/* Toggle Mode */}
          <div className="text-center">
            <button
              type="button"
              className="text-brand-text-light hover:text-brand-red text-sm transition-colors"
              onClick={() => setIsLoginMode(!isLoginMode)}
            >
              {isLoginMode 
                ? translations.auth.switchToRegister 
                : translations.auth.switchToLogin
              }
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
