import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../env.js';

class GeminiService {
  constructor() {
    this.genAI = null;
    this.currentModel = config.gemini.models.text;
    this.chatSession = null;
    this.initializeAPI();
  }

  initializeAPI() {
    if (!config.gemini.apiKey || config.gemini.apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
      console.warn('Gemini API key not configured. Please update src/env.js');
      return;
    }
    
    try {
      this.genAI = new GoogleGenerativeAI(config.gemini.apiKey);
    } catch (error) {
      console.error('Failed to initialize Gemini API:', error);
    }
  }

  // Switch between different models
  switchModel(modelId) {
    this.currentModel = modelId;
    this.chatSession = null; // Reset chat session when switching models
  }

  // Get current model info
  getCurrentModel() {
    return config.availableModels.find(model => model.id === this.currentModel) || config.availableModels[0];
  }

  // Create a new chat session for research copilot
  async createChatSession(fileContent = null) {
    if (!this.genAI) {
      throw new Error('Gemini API not initialized. Please configure your API key.');
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: this.currentModel });
      
      let systemInstruction = `You are SciGenius, an expert academic research assistant. You help users understand and analyze research papers and documents. Provide clear, accurate, and helpful responses.`;
      
      if (fileContent) {
        systemInstruction += `\n\nThe user has uploaded a document. Here's the content:\n${fileContent}`;
      }

      this.chatSession = model.startChat({
        systemInstruction,
        generationConfig: {
          temperature: 0.7,
          topP: 0.8,
          topK: 40,
          maxOutputTokens: 2048,
        },
      });

      return this.chatSession;
    } catch (error) {
      console.error('Failed to create chat session:', error);
      throw error;
    }
  }

  // Send message and get streaming response
  async sendMessageStream(message, onChunk) {
    if (!this.chatSession) {
      throw new Error('No active chat session. Please create a session first.');
    }

    try {
      const result = await this.chatSession.sendMessageStream(message);
      let fullResponse = '';

      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullResponse += chunkText;
        if (onChunk) {
          onChunk(chunkText, fullResponse);
        }
      }

      return fullResponse;
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  }

  // Find related papers using Google Search
  async findRelatedPapers(query, language = 'en') {
    if (!this.genAI) {
      throw new Error('Gemini API not initialized. Please configure your API key.');
    }

    try {
      const model = this.genAI.getGenerativeModel({ 
        model: this.currentModel,
        tools: [{ googleSearch: {} }]
      });

      const searchQuery = language === 'ar' 
        ? `ابحث عن أوراق بحثية أكاديمية حول: ${query}`
        : `Find academic research papers about: ${query}`;

      const result = await model.generateContent(searchQuery);
      const response = await result.response;
      
      // Extract grounding metadata (sources)
      const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
      const sources = groundingMetadata?.groundingChunks?.map(chunk => ({
        title: chunk.web?.title || 'Unknown Title',
        url: chunk.web?.uri || '#'
      })) || [];

      return {
        text: response.text(),
        sources
      };
    } catch (error) {
      console.error('Failed to find related papers:', error);
      throw error;
    }
  }

  // Generate creative prompts
  async generatePrompt(topic, language = 'en') {
    if (!this.genAI) {
      throw new Error('Gemini API not initialized. Please configure your API key.');
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: this.currentModel });
      
      const systemInstruction = language === 'ar'
        ? `أنت خبير في إنشاء الأفكار الإبداعية. مهمتك هي تحويل المواضيع البسيطة إلى أفكار مفصلة ومثيرة للاهتمام مناسبة لنماذج الذكاء الاصطناعي التوليدية. اجعل الأفكار غنية بالتفاصيل البصرية والعاطفية.`
        : `You are an expert prompt engineer. Your task is to transform simple topics into detailed, evocative prompts suitable for generative AI models. Make the prompts rich with visual and emotional details.`;

      const userPrompt = language === 'ar'
        ? `حول هذا الموضوع إلى فكرة إبداعية مفصلة: ${topic}`
        : `Transform this topic into a detailed creative prompt: ${topic}`;

      const result = await model.generateContent(userPrompt, {
        systemInstruction,
        generationConfig: {
          temperature: 0.9,
          topP: 0.9,
          maxOutputTokens: 1024,
        }
      });

      return result.response.text();
    } catch (error) {
      console.error('Failed to generate prompt:', error);
      throw error;
    }
  }

  // Redesign room image
  async redesignImage(imageFile, roomType, style, language = 'en') {
    if (!this.genAI) {
      throw new Error('Gemini API not initialized. Please configure your API key.');
    }

    try {
      // Convert file to base64
      const imageData = await this.fileToGenerativePart(imageFile);
      
      const model = this.genAI.getGenerativeModel({ 
        model: config.gemini.models.image 
      });

      const prompt = language === 'ar'
        ? `هذه صورة لـ${roomType}. أعد تصميمها بالكامل بأسلوب ${style}. اجعل التصميم عصرياً وجميلاً مع الحفاظ على التخطيط الأساسي للغرفة.`
        : `This is a photo of a ${roomType}. Completely redesign it in a ${style} style. Make the design modern and beautiful while maintaining the basic room layout.`;

      const result = await model.generateContent([prompt, imageData], {
        generationConfig: {
          temperature: 0.7,
          topP: 0.8,
        }
      });

      // Note: This is a simplified version. In reality, you'd need to handle image generation differently
      // as Gemini doesn't directly generate images. You might need to use a different service or approach.
      return result.response.text();
    } catch (error) {
      console.error('Failed to redesign image:', error);
      throw error;
    }
  }

  // Helper function to convert file to generative part
  async fileToGenerativePart(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64Data = reader.result.split(',')[1];
        resolve({
          inlineData: {
            data: base64Data,
            mimeType: file.type
          }
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Extract text from uploaded files
  async extractTextFromFile(file) {
    if (file.type === 'text/plain' || file.type === 'text/markdown') {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsText(file);
      });
    }
    
    // For other file types, you might want to use additional libraries
    // or services to extract text (e.g., PDF.js for PDFs)
    return `File uploaded: ${file.name} (${file.type})`;
  }
}

// Create and export a singleton instance
export const geminiService = new GeminiService();
export default geminiService;
