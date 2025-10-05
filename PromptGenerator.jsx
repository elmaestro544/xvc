import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, Wand2, Check, Loader2 } from 'lucide-react';
import geminiService from '../services/geminiService';

const PromptGenerator = ({ translations, language }) => {
  const [topic, setTopic] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setIsGenerating(true);
    try {
      const prompt = await geminiService.generatePrompt(topic, language);
      setGeneratedPrompt(prompt);
    } catch (error) {
      console.error('Generate prompt error:', error);
      setGeneratedPrompt(translations.common.error + ': ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleGenerate();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-brand-text mb-4 flex items-center justify-center">
          <Wand2 className="w-8 h-8 mr-3 text-brand-red" />
          {translations.prompt.title}
        </h2>
        <p className="text-brand-text-light text-lg">
          {translations.prompt.description}
        </p>
      </div>

      {/* Input Section */}
      <Card className="bg-brand-light-dark border-brand-text-light mb-6">
        <CardHeader>
          <CardTitle className="text-brand-text text-xl">
            {language === 'ar' ? 'أدخل موضوعك' : 'Enter Your Topic'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={translations.prompt.topicPlaceholder}
            className="min-h-[120px] bg-brand-dark border-brand-text-light text-brand-text focus:border-brand-red resize-none"
            disabled={isGenerating}
          />
          
          <div className="flex justify-between items-center">
            <p className="text-brand-text-light text-sm">
              {language === 'ar' 
                ? 'اضغط Ctrl+Enter للتوليد السريع' 
                : 'Press Ctrl+Enter for quick generation'
              }
            </p>
            
            <Button
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              className="bg-brand-red hover:bg-red-600 text-white glow-red-hover px-8"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {translations.prompt.generating}
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 mr-2" />
                  {translations.prompt.generate}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Generated Prompt Section */}
      {generatedPrompt && (
        <Card className="bg-brand-light-dark border-brand-text-light animate-fade-in">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-brand-text text-xl">
                {language === 'ar' ? 'الفكرة المولدة' : 'Generated Prompt'}
              </CardTitle>
              
              <Button
                onClick={handleCopy}
                variant="outline"
                size="sm"
                className={`
                  border-brand-text-light transition-all duration-200
                  ${isCopied 
                    ? 'border-green-500 text-green-500 bg-green-500/10' 
                    : 'text-brand-text-light hover:border-brand-red hover:text-brand-red'
                  }
                `}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    {translations.prompt.copied}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    {translations.prompt.copy}
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="relative">
              <pre className="whitespace-pre-wrap font-mono text-sm text-brand-text bg-brand-dark p-4 rounded-lg border border-brand-text-light/20 overflow-x-auto">
                {generatedPrompt}
              </pre>
              
              {/* Gradient overlay for long prompts */}
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-brand-dark to-transparent pointer-events-none rounded-b-lg"></div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tips Section */}
      <Card className="bg-brand-dark/50 border-brand-text-light/20 mt-6">
        <CardContent className="p-4">
          <h3 className="text-brand-text font-medium mb-2">
            {language === 'ar' ? 'نصائح للحصول على أفضل النتائج:' : 'Tips for better results:'}
          </h3>
          <ul className="text-brand-text-light text-sm space-y-1">
            <li>
              {language === 'ar' 
                ? '• كن محدداً في وصف موضوعك'
                : '• Be specific about your topic'
              }
            </li>
            <li>
              {language === 'ar' 
                ? '• اذكر النمط أو الأسلوب المطلوب'
                : '• Mention the style or mood you want'
              }
            </li>
            <li>
              {language === 'ar' 
                ? '• أضف تفاصيل بصرية أو عاطفية'
                : '• Include visual or emotional details'
              }
            </li>
            <li>
              {language === 'ar' 
                ? '• جرب مواضيع مختلفة للحصول على تنوع'
                : '• Try different topics for variety'
              }
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default PromptGenerator;
