import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  Send, 
  FileText, 
  MessageSquare, 
  ExternalLink,
  Loader2,
  Search,
  BookOpen,
  Lightbulb
} from 'lucide-react';
import geminiService from '../services/geminiService';

const ResearchCopilot = ({ translations, language }) => {
  const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileUpload = async (selectedFile) => {
    if (!selectedFile) return;

    setFile(selectedFile);
    setIsLoading(true);

    try {
      // Extract text from file
      const fileContent = await geminiService.extractTextFromFile(selectedFile);
      
      // Create chat session with file content
      await geminiService.createChatSession(fileContent);
      
      // Add welcome message
      setMessages([{
        id: Date.now(),
        type: 'system',
        content: translations.research.fileReady,
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error('File upload error:', error);
      setMessages([{
        id: Date.now(),
        type: 'error',
        content: translations.common.error + ': ' + error.message,
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileUpload(droppedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleSuggestionClick = async (suggestion) => {
    await sendMessage(suggestion);
  };

  const sendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      let assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: '',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Check if this is a request for related papers
      if (messageText.toLowerCase().includes('related papers') || 
          messageText.includes(translations.research.suggestions.related)) {
        
        const result = await geminiService.findRelatedPapers(messageText, language);
        
        assistantMessage.content = result.text;
        assistantMessage.sources = result.sources;
        
        setMessages(prev => prev.map(msg => 
          msg.id === assistantMessage.id ? assistantMessage : msg
        ));
      } else {
        // Regular chat message
        await geminiService.sendMessageStream(messageText, (chunk, fullResponse) => {
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMessage.id 
              ? { ...msg, content: fullResponse }
              : msg
          ));
        });
      }
    } catch (error) {
      console.error('Send message error:', error);
      const errorMessage = {
        id: Date.now() + 2,
        type: 'error',
        content: translations.common.error + ': ' + error.message,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const suggestions = [
    {
      text: translations.research.suggestions.summarize,
      icon: BookOpen
    },
    {
      text: translations.research.suggestions.findings,
      icon: Lightbulb
    },
    {
      text: translations.research.suggestions.related,
      icon: Search
    }
  ];

  if (!file) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-brand-text mb-4">
            {translations.research.title}
          </h2>
          <p className="text-brand-text-light text-lg">
            {translations.research.description}
          </p>
        </div>

        <Card 
          className={`
            border-2 border-dashed transition-all duration-200 cursor-pointer
            ${dragOver 
              ? 'border-brand-red bg-brand-red/10 glow-red' 
              : 'border-brand-text-light hover:border-brand-red/50'
            }
            bg-brand-light-dark/50
          `}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <CardContent className="p-12 text-center">
            <Upload className="w-16 h-16 text-brand-text-light mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-brand-text mb-2">
              {translations.research.uploadArea}
            </h3>
            <p className="text-brand-text-light mb-4">
              {translations.research.supportedFormats}
            </p>
            {isLoading && (
              <div className="flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-brand-red mr-2" />
                <span className="text-brand-text">{translations.common.loading}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.md,.jpg,.jpeg,.png,.gif"
          onChange={(e) => handleFileUpload(e.target.files[0])}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 h-full flex flex-col">
      {/* File Info */}
      <Card className="bg-brand-light-dark border-brand-text-light mb-4">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <FileText className="w-5 h-5 text-brand-red" />
            <div>
              <h3 className="text-brand-text font-medium">{file.name}</h3>
              <p className="text-brand-text-light text-sm">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setFile(null);
                setMessages([]);
                geminiService.chatSession = null;
              }}
              className="ml-auto text-brand-text-light hover:text-brand-red"
            >
              Change File
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`
              flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}
              ${language === 'ar' && message.type === 'user' ? 'justify-start' : ''}
              ${language === 'ar' && message.type !== 'user' ? 'justify-end' : ''}
            `}
          >
            <Card 
              className={`
                max-w-[80%] 
                ${message.type === 'user' 
                  ? 'bg-brand-blue border-brand-blue' 
                  : message.type === 'error'
                  ? 'bg-red-900/50 border-red-500'
                  : 'bg-brand-light-dark border-brand-text-light'
                }
              `}
            >
              <CardContent className="p-3">
                <div className="flex items-start space-x-2">
                  {message.type !== 'user' && (
                    <MessageSquare className="w-4 h-4 text-brand-text-light mt-1 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-brand-text whitespace-pre-wrap">
                      {message.content}
                    </p>
                    
                    {/* Sources for research papers */}
                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-brand-text-light/20">
                        <p className="text-brand-text-light text-sm font-medium mb-2">
                          {translations.research.sources}
                        </p>
                        <div className="space-y-1">
                          {message.sources.map((source, index) => (
                            <a
                              key={index}
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center text-brand-red hover:text-red-400 text-sm"
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              {source.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <Card className="bg-brand-light-dark border-brand-text-light">
              <CardContent className="p-3">
                <div className="flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin text-brand-red" />
                  <span className="text-brand-text-light">Thinking...</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions (show only if no messages yet) */}
      {messages.length === 1 && messages[0].type === 'system' && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => {
              const IconComponent = suggestion.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="border-brand-text-light text-brand-text-light hover:border-brand-red hover:text-brand-red"
                  onClick={() => handleSuggestionClick(suggestion.text)}
                  disabled={isTyping}
                >
                  <IconComponent className="w-4 h-4 mr-2" />
                  {suggestion.text}
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="flex space-x-2">
        <Input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={translations.research.chatPlaceholder}
          className="flex-1 bg-brand-dark border-brand-text-light text-brand-text focus:border-brand-red"
          disabled={isTyping}
        />
        <Button
          onClick={() => sendMessage()}
          disabled={!inputMessage.trim() || isTyping}
          className="bg-brand-red hover:bg-red-600 text-white glow-red-hover"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default ResearchCopilot;
