import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Check, Cpu, Zap, Image, MessageSquare } from 'lucide-react';
import { config } from '../env.js';

const ModelSelector = ({ isOpen, onClose, currentModel, onModelChange, translations }) => {
  const getModelIcon = (modelId) => {
    if (modelId.includes('image')) return Image;
    if (modelId.includes('gpt')) return MessageSquare;
    if (modelId.includes('gemini')) return Zap;
    return Cpu;
  };

  const getModelDescription = (model) => {
    const descriptions = {
      'gemini-2.5-flash': 'Fast and efficient for text generation and analysis',
      'gemini-2.5-flash-image': 'Multimodal model for image understanding and generation',
      'gpt-4.1-mini': 'Compact OpenAI model for quick responses',
      'gpt-4.1-nano': 'Ultra-fast OpenAI model for simple tasks'
    };
    return descriptions[model.id] || 'Advanced AI model for various tasks';
  };

  const handleModelSelect = (model) => {
    onModelChange(model);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-brand-light-dark border-brand-text-light max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-brand-text text-xl flex items-center">
            <Cpu className="w-5 h-5 mr-2" />
            {translations.models?.title || 'AI Model Selection'}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <div className="mb-4 p-3 bg-brand-dark rounded-lg border border-brand-text-light/20">
            <div className="flex items-center text-brand-text-light text-sm">
              <Check className="w-4 h-4 mr-2 text-brand-red" />
              {translations.models?.current || 'Current Model'}: 
              <Badge variant="secondary" className="ml-2 bg-brand-red text-white">
                {currentModel?.name}
              </Badge>
            </div>
          </div>

          <div className="grid gap-3 max-h-96 overflow-y-auto">
            {config.availableModels.map((model) => {
              const IconComponent = getModelIcon(model.id);
              const isSelected = currentModel?.id === model.id;
              
              return (
                <div
                  key={model.id}
                  className={`
                    p-4 rounded-lg border cursor-pointer transition-all duration-200
                    ${isSelected 
                      ? 'border-brand-red bg-brand-red/10 glow-red' 
                      : 'border-brand-text-light/20 hover:border-brand-red/50 hover:bg-brand-dark/50'
                    }
                  `}
                  onClick={() => handleModelSelect(model)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`
                        p-2 rounded-lg 
                        ${isSelected ? 'bg-brand-red text-white' : 'bg-brand-dark text-brand-text-light'}
                      `}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-brand-text font-medium">
                            {model.name}
                          </h3>
                          <Badge 
                            variant="outline" 
                            className="text-xs border-brand-text-light text-brand-text-light"
                          >
                            {model.provider}
                          </Badge>
                        </div>
                        
                        <p className="text-brand-text-light text-sm mt-1">
                          {getModelDescription(model)}
                        </p>
                        
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="text-xs text-brand-text-light">
                            ID: <code className="bg-brand-dark px-1 rounded">{model.id}</code>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {isSelected && (
                      <Check className="w-5 h-5 text-brand-red flex-shrink-0" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-3 bg-brand-dark/50 rounded-lg border border-brand-text-light/20">
            <p className="text-brand-text-light text-xs">
              <strong>Note:</strong> Make sure to configure your API key in <code>src/env.js</code> 
              before using the models. Different models may have different capabilities and response times.
            </p>
          </div>

          <div className="flex justify-end mt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-brand-text-light text-brand-text hover:bg-brand-dark"
            >
              {translations.common?.close || 'Close'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ModelSelector;
