import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  Home, 
  Palette, 
  Wand2, 
  Download, 
  Loader2, 
  Check,
  Image as ImageIcon
} from 'lucide-react';
import geminiService from '../services/geminiService';

const InteriorDesigner = ({ translations, language }) => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [roomType, setRoomType] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [isRedesigning, setIsRedesigning] = useState(false);
  const [redesignedImage, setRedesignedImage] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const roomTypes = Object.entries(translations.interior.roomTypes);
  
  const designStyles = [
    { id: 'modern', name: translations.interior.styles.modern, preview: '🏢' },
    { id: 'minimalist', name: translations.interior.styles.minimalist, preview: '⚪' },
    { id: 'bohemian', name: translations.interior.styles.bohemian, preview: '🌺' },
    { id: 'industrial', name: translations.interior.styles.industrial, preview: '🏭' },
    { id: 'scandinavian', name: translations.interior.styles.scandinavian, preview: '🌲' },
    { id: 'traditional', name: translations.interior.styles.traditional, preview: '🏛️' }
  ];

  const handleImageUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return;

    setUploadedImage(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleImageUpload(droppedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleRedesign = async () => {
    if (!uploadedImage || !roomType || !selectedStyle) return;

    setIsRedesigning(true);
    try {
      const result = await geminiService.redesignImage(
        uploadedImage, 
        roomTypes.find(([key]) => key === roomType)?.[1] || roomType,
        designStyles.find(style => style.id === selectedStyle)?.name || selectedStyle,
        language
      );
      
      // Note: This is a simplified version. In a real implementation,
      // you would need to handle actual image generation differently
      // as Gemini doesn't directly generate images.
      setRedesignedImage(result);
    } catch (error) {
      console.error('Redesign error:', error);
      alert(translations.common.error + ': ' + error.message);
    } finally {
      setIsRedesigning(false);
    }
  };

  const canRedesign = uploadedImage && roomType && selectedStyle;

  const handleDownload = () => {
    // In a real implementation, this would download the actual generated image
    const link = document.createElement('a');
    link.href = imagePreview; // This would be the redesigned image URL
    link.download = `redesigned-${selectedStyle}-${roomType}.jpg`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-brand-text mb-4 flex items-center justify-center">
          <Home className="w-8 h-8 mr-3 text-brand-red" />
          {translations.interior.title}
        </h2>
        <p className="text-brand-text-light text-lg">
          {translations.interior.description}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Input Steps */}
        <div className="space-y-6">
          {/* Step 1: Upload Photo */}
          <Card className="bg-brand-light-dark border-brand-text-light">
            <CardHeader>
              <CardTitle className="text-brand-text flex items-center">
                <div className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center text-sm font-bold mr-3">
                  1
                </div>
                {translations.interior.step1}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!uploadedImage ? (
                <div
                  className={`
                    border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200
                    ${dragOver 
                      ? 'border-brand-red bg-brand-red/10 glow-red' 
                      : 'border-brand-text-light hover:border-brand-red/50'
                    }
                  `}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-12 h-12 text-brand-text-light mx-auto mb-4" />
                  <p className="text-brand-text mb-2">{translations.interior.uploadPhoto}</p>
                  <p className="text-brand-text-light text-sm">JPG, PNG, GIF up to 10MB</p>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Uploaded room"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute top-2 right-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setUploadedImage(null);
                        setImagePreview('');
                      }}
                    >
                      Change
                    </Button>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <Badge className="bg-green-500 text-white">
                      <Check className="w-3 h-3 mr-1" />
                      Uploaded
                    </Badge>
                  </div>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e.target.files[0])}
                className="hidden"
              />
            </CardContent>
          </Card>

          {/* Step 2: Choose Room Type */}
          <Card className="bg-brand-light-dark border-brand-text-light">
            <CardHeader>
              <CardTitle className="text-brand-text flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3
                  ${roomType ? 'bg-brand-red text-white' : 'bg-brand-text-light text-brand-dark'}
                `}>
                  2
                </div>
                {translations.interior.step2}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={roomType} onValueChange={setRoomType}>
                <SelectTrigger className="bg-brand-dark border-brand-text-light text-brand-text">
                  <SelectValue placeholder="Select room type..." />
                </SelectTrigger>
                <SelectContent className="bg-brand-light-dark border-brand-text-light">
                  {roomTypes.map(([key, value]) => (
                    <SelectItem 
                      key={key} 
                      value={key}
                      className="text-brand-text hover:bg-brand-dark"
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Step 3: Pick a Style */}
          <Card className="bg-brand-light-dark border-brand-text-light">
            <CardHeader>
              <CardTitle className="text-brand-text flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3
                  ${selectedStyle ? 'bg-brand-red text-white' : 'bg-brand-text-light text-brand-dark'}
                `}>
                  3
                </div>
                {translations.interior.step3}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {designStyles.map((style) => (
                  <div
                    key={style.id}
                    className={`
                      p-4 rounded-lg border cursor-pointer transition-all duration-200 text-center
                      ${selectedStyle === style.id
                        ? 'border-brand-red bg-brand-red/10 glow-red'
                        : 'border-brand-text-light/20 hover:border-brand-red/50 hover:bg-brand-dark/50'
                      }
                    `}
                    onClick={() => setSelectedStyle(style.id)}
                  >
                    <div className="text-2xl mb-2">{style.preview}</div>
                    <p className="text-brand-text text-sm font-medium">{style.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Redesign Button */}
          <Button
            onClick={handleRedesign}
            disabled={!canRedesign || isRedesigning}
            className="w-full bg-brand-red hover:bg-red-600 text-white glow-red-hover py-6 text-lg"
          >
            {isRedesigning ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                {translations.interior.redesigning}
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5 mr-2" />
                {translations.interior.redesign}
              </>
            )}
          </Button>
        </div>

        {/* Right Column - Results */}
        <div className="space-y-6">
          {/* Before/After Comparison */}
          {uploadedImage && (
            <Card className="bg-brand-light-dark border-brand-text-light">
              <CardHeader>
                <CardTitle className="text-brand-text flex items-center">
                  <Palette className="w-5 h-5 mr-2" />
                  {language === 'ar' ? 'النتيجة' : 'Result'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Before */}
                <div>
                  <h4 className="text-brand-text font-medium mb-2 flex items-center">
                    <ImageIcon className="w-4 h-4 mr-2" />
                    {translations.interior.before}
                  </h4>
                  <img
                    src={imagePreview}
                    alt="Original room"
                    className="w-full h-48 object-cover rounded-lg border border-brand-text-light/20"
                  />
                </div>

                {/* After */}
                {redesignedImage && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-brand-text font-medium flex items-center">
                        <Wand2 className="w-4 h-4 mr-2" />
                        {translations.interior.after}
                      </h4>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDownload}
                        className="border-brand-text-light text-brand-text-light hover:border-brand-red hover:text-brand-red"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        {translations.interior.download}
                      </Button>
                    </div>
                    
                    {/* Note: In a real implementation, this would show the actual generated image */}
                    <div className="w-full h-48 bg-brand-dark rounded-lg border border-brand-text-light/20 flex items-center justify-center">
                      <div className="text-center text-brand-text-light">
                        <ImageIcon className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-sm">Generated design would appear here</p>
                        <p className="text-xs mt-1">
                          {selectedStyle && roomType && 
                            `${designStyles.find(s => s.id === selectedStyle)?.name} ${roomTypes.find(([k]) => k === roomType)?.[1]}`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Progress Steps */}
          <Card className="bg-brand-dark/50 border-brand-text-light/20">
            <CardContent className="p-4">
              <h3 className="text-brand-text font-medium mb-3">
                {language === 'ar' ? 'التقدم:' : 'Progress:'}
              </h3>
              <div className="space-y-2">
                <div className={`flex items-center text-sm ${uploadedImage ? 'text-green-400' : 'text-brand-text-light'}`}>
                  <Check className={`w-4 h-4 mr-2 ${uploadedImage ? 'text-green-400' : 'text-brand-text-light'}`} />
                  {translations.interior.step1}
                </div>
                <div className={`flex items-center text-sm ${roomType ? 'text-green-400' : 'text-brand-text-light'}`}>
                  <Check className={`w-4 h-4 mr-2 ${roomType ? 'text-green-400' : 'text-brand-text-light'}`} />
                  {translations.interior.step2}
                </div>
                <div className={`flex items-center text-sm ${selectedStyle ? 'text-green-400' : 'text-brand-text-light'}`}>
                  <Check className={`w-4 h-4 mr-2 ${selectedStyle ? 'text-green-400' : 'text-brand-text-light'}`} />
                  {translations.interior.step3}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Loading Modal */}
      {isRedesigning && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <Card className="bg-brand-light-dark border-brand-text-light max-w-md w-full mx-4">
            <CardContent className="p-8 text-center">
              <Loader2 className="w-16 h-16 animate-spin text-brand-red mx-auto mb-4" />
              <h3 className="text-brand-text text-xl font-semibold mb-2">
                {translations.interior.redesigning}
              </h3>
              <p className="text-brand-text-light">
                {language === 'ar' 
                  ? 'نحن نعمل على إنشاء تصميم مذهل لغرفتك...'
                  : 'We\'re creating an amazing design for your room...'
                }
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InteriorDesigner;
