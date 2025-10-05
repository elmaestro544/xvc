import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Facebook, Send } from 'lucide-react';

const Footer = ({ translations }) => {
  const socialLinks = [
    { 
      icon: Linkedin, 
      label: translations.footer.social.linkedin, 
      url: 'https://linkedin.com/company/scigenius' 
    },
    { 
      icon: Facebook, 
      label: translations.footer.social.facebook, 
      url: 'https://facebook.com/scigenius' 
    },
    { 
      icon: Send, 
      label: translations.footer.social.telegram, 
      url: 'https://t.me/scigenius' 
    },
    { 
      icon: Github, 
      label: translations.footer.social.github, 
      url: 'https://github.com/scigenius' 
    }
  ];

  return (
    <footer className="glass border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-brand-text-light text-sm">
            {translations.footer.copyright}
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-1">
            <span className="text-brand-text-light text-sm mr-3">
              {translations.common.connectWith}:
            </span>
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="sm"
                  className="text-brand-text-light hover:text-brand-red hover:bg-brand-light-dark glow-red-hover"
                  onClick={() => window.open(social.url, '_blank')}
                  title={social.label}
                >
                  <IconComponent className="w-4 h-4" />
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
