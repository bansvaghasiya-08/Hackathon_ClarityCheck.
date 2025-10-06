import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Image, 
  Upload, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Camera,
  Clock,
  FileText,
  Zap,
  Search,
  CheckCircle
} from 'lucide-react';

interface ImageAnalysisResult {
  extractedText: string;
  textConfidence: number;
  verdict: 'authentic' | 'fake' | 'misleading';
  confidence: number;
  processingTime: number;
  ocrProcessingTime: number;
  imageAnalysis: {
    quality: number;
    manipulation: number;
    metadata: {
      hasExif: boolean;
      timestamp: string | null;
      location: string | null;
    };
  };
  textAnalysis: {
    sentiment: string;
    factualClaims: number;
    verifiedClaims: number;
  };
  reasoning: string;
}

export const ImageAnalysis: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ImageAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setResult(null);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      handleImageSelect(file);
    }
  };

  const mockAnalyze = async (file: File): Promise<ImageAnalysisResult> => {
    // Mock analysis - in real app, this would use OCR and image analysis APIs
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    const mockTexts = [
      "BREAKING: Major earthquake hits city center, thousands affected",
      "Scientists discover cure for common cold in laboratory tests",
      "Local politician announces new infrastructure project",
      "Weather alert: Heavy storms expected this weekend"
    ];
    
    const extractedText = mockTexts[Math.floor(Math.random() * mockTexts.length)];
    const isSuspicious = extractedText.toLowerCase().includes('breaking') || 
                        extractedText.toLowerCase().includes('cure');
    
    return {
      extractedText,
      textConfidence: Math.floor(Math.random() * 20) + 80,
      verdict: isSuspicious ? 'misleading' : Math.random() > 0.7 ? 'fake' : 'authentic',
      confidence: Math.floor(Math.random() * 25) + 70,
      processingTime: Math.random() * 3 + 2,
      ocrProcessingTime: Math.random() * 2 + 1,
      imageAnalysis: {
        quality: Math.floor(Math.random() * 20) + 75,
        manipulation: Math.floor(Math.random() * 30) + 10,
        metadata: {
          hasExif: Math.random() > 0.3,
          timestamp: Math.random() > 0.5 ? '2024-01-15 14:30:22' : null,
          location: Math.random() > 0.6 ? 'New York, NY' : null,
        }
      },
      textAnalysis: {
        sentiment: ['Neutral', 'Negative', 'Positive'][Math.floor(Math.random() * 3)],
        factualClaims: Math.floor(Math.random() * 8) + 2,
        verifiedClaims: Math.floor(Math.random() * 5) + 1,
      },
      reasoning: isSuspicious 
        ? 'The extracted text contains sensational claims that lack proper verification and sourcing.'
        : 'The extracted text appears consistent with factual reporting and contains verifiable information.'
    };
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    try {
      const analysisResult = await mockAnalyze(selectedImage);
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'authentic': return 'text-green-700 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950/30 dark:border-green-800';
      case 'fake': return 'text-red-700 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-950/30 dark:border-red-800';
      case 'misleading': return 'text-orange-700 bg-orange-50 border-orange-200 dark:text-orange-400 dark:bg-orange-950/30 dark:border-orange-800';
      default: return 'text-gray-700 bg-gray-50 border-gray-200 dark:text-gray-400 dark:bg-gray-950/30 dark:border-gray-800';
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case 'authentic': return <CheckCircle2 className="h-5 w-5" />;
      case 'fake': return <XCircle className="h-5 w-5" />;
      case 'misleading': return <AlertTriangle className="h-5 w-5" />;
      default: return <Image className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-foreground font-poppins">
          Image Analysis
        </h1>
        <p className="text-xl text-muted-foreground font-medium max-w-4xl">
          Advanced OCR text extraction with image forensics and visual content authenticity verification
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Upload Section */}
        <Card className="border-2 border-border bg-card shadow-xl">
          <CardHeader className="pb-8">
            <CardTitle className="flex items-center space-x-4 text-2xl font-poppins">
              <div className="p-3 bg-purple-50 dark:bg-purple-950/30 rounded-2xl shadow-lg">
                <Image className="h-7 w-7 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-card-foreground">Image Upload</span>
            </CardTitle>
            <CardDescription className="text-lg font-medium">
              Upload news screenshots, social media posts, or any images containing text content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            
            {imagePreview ? (
              <div className="space-y-6">
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Selected image"
                    className="w-full h-64 object-cover rounded-2xl border-2 border-border shadow-lg"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute top-4 right-4 bg-background/90 backdrop-blur border-2 font-semibold"
                  >
                    Change Image
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-xl border border-border">
                    <div className="p-2 bg-purple-100 dark:bg-purple-950/30 rounded-lg">
                      <Image className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-bold text-card-foreground">
                        {selectedImage?.name}
                      </p>
                      <p className="text-sm text-muted-foreground font-medium">
                        {Math.round(selectedImage?.size! / 1024)}KB • Ready for analysis
                      </p>
                    </div>
                  </div>
                  <Button 
                    onClick={handleAnalyze}
                    disabled={!selectedImage || isAnalyzing}
                    className="w-full h-14 text-base font-bold shadow-lg hover:shadow-xl transition-all duration-200"
                    size="lg"
                  >
                    {isAnalyzing ? (
                      <div className="flex items-center space-x-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground/20 border-t-primary-foreground"></div>
                        <span>Processing Image...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-3">
                        <Camera className="h-5 w-5" />
                        <span>Begin Analysis</span>
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-3 border-dashed border-border rounded-2xl p-12 text-center cursor-pointer hover:border-primary/50 hover:bg-accent/5 transition-all duration-300"
              >
                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-purple-950/30 dark:via-blue-950/30 dark:to-indigo-950/30 rounded-3xl w-fit mx-auto shadow-lg">
                    <Upload className="h-16 w-16 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-xl font-bold text-card-foreground font-poppins">
                      Upload an image
                    </p>
                    <p className="text-base text-muted-foreground font-medium">
                      Supports JPG, PNG, WebP, GIF up to 10MB
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card className="border-2 border-border bg-card shadow-xl">
          <CardHeader className="pb-8">
            <CardTitle className="flex items-center space-x-4 text-2xl font-poppins">
              <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-2xl shadow-lg">
                <Search className="h-7 w-7 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-card-foreground">Analysis Results</span>
            </CardTitle>
            <CardDescription className="text-lg font-medium">
              Professional OCR text extraction with comprehensive content authenticity assessment
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isAnalyzing ? (
              <div className="space-y-8 py-12">
                <div className="flex flex-col items-center space-y-6">
                  <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="animate-pulse h-6 w-6 bg-primary rounded-full"></div>
                    </div>
                  </div>
                  <div className="text-center space-y-3">
                    <h3 className="text-xl font-bold text-card-foreground font-poppins">Processing Image</h3>
                    <p className="text-base text-muted-foreground font-medium">
                      Extracting text and analyzing content authenticity...
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <Progress value={Math.random() * 100} className="w-full h-3" />
                  <div className="grid grid-cols-2 gap-4 text-sm font-medium text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span>OCR text extraction</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Image quality analysis</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span>Manipulation detection</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-orange-500 rounded-full animate-pulse"></div>
                      <span>Content validation</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Extracted Text */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <FileText className="h-4 w-4" />
                    <span className="font-medium">Extracted Text</span>
                    <Badge variant="outline">
                      {result.textConfidence}% confidence
                    </Badge>
                  </div>
                  <p className="text-sm">{result.extractedText}</p>
                </div>

                {/* Processing Times */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-3 w-3 text-blue-600" />
                    <span>OCR: {result.ocrProcessingTime.toFixed(1)}s</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-3 w-3 text-green-600" />
                    <span>Total: {result.processingTime.toFixed(1)}s</span>
                  </div>
                </div>

                {/* Verdict */}
                <div className={`p-4 rounded-lg ${getVerdictColor(result.verdict)}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {getVerdictIcon(result.verdict)}
                    <span className="font-semibold capitalize">{result.verdict}</span>
                  </div>
                  <div className="text-sm">
                    Confidence: {result.confidence}%
                  </div>
                </div>

                {/* Image Analysis */}
                <div>
                  <h4 className="font-medium mb-3">Image Quality Analysis</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Image Quality</span>
                      <span>{result.imageAnalysis.quality}%</span>
                    </div>
                    <Progress value={result.imageAnalysis.quality} />
                    
                    <div className="flex justify-between text-sm">
                      <span>Manipulation Detection</span>
                      <span>{result.imageAnalysis.manipulation}% risk</span>
                    </div>
                    <Progress 
                      value={result.imageAnalysis.manipulation} 
                      className="[&>div]:bg-red-500" 
                    />
                  </div>
                </div>

                {/* Metadata */}
                <div>
                  <h4 className="font-medium mb-3">Image Metadata</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>EXIF Data</span>
                      <Badge variant={result.imageAnalysis.metadata.hasExif ? "default" : "secondary"}>
                        {result.imageAnalysis.metadata.hasExif ? "Present" : "Missing"}
                      </Badge>
                    </div>
                    {result.imageAnalysis.metadata.timestamp && (
                      <div className="flex items-center justify-between">
                        <span>Timestamp</span>
                        <span className="text-muted-foreground">{result.imageAnalysis.metadata.timestamp}</span>
                      </div>
                    )}
                    {result.imageAnalysis.metadata.location && (
                      <div className="flex items-center justify-between">
                        <span>Location</span>
                        <span className="text-muted-foreground">{result.imageAnalysis.metadata.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Text Analysis */}
                <div>
                  <h4 className="font-medium mb-3">Content Analysis</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Factual Claims</span>
                        <span>{result.textAnalysis.verifiedClaims}/{result.textAnalysis.factualClaims}</span>
                      </div>
                      <Progress value={(result.textAnalysis.verifiedClaims / result.textAnalysis.factualClaims) * 100} />
                    </div>
                    <div className="flex items-center">
                      <Badge variant="outline">
                        Sentiment: {result.textAnalysis.sentiment}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Reasoning */}
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    <strong>Analysis Reasoning:</strong> {result.reasoning}
                  </AlertDescription>
                </Alert>
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="space-y-8">
                  <div className="relative">
                    <div className="p-8 bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 dark:from-green-950/30 dark:via-teal-950/30 dark:to-blue-950/30 rounded-3xl w-fit mx-auto shadow-lg">
                      <div className="relative">
                        <Image className="h-20 w-20 text-green-600 dark:text-green-400" />
                        <div className="absolute -top-2 -right-2 p-2 bg-blue-500 rounded-full shadow-lg">
                          <Search className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-card-foreground font-poppins">
                      Analysis Ready
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto text-base leading-relaxed font-medium">
                      Upload an image containing news content to begin comprehensive OCR extraction and authenticity verification
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto">
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">OCR text extraction</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Image forensics</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Content verification</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Metadata analysis</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};