import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  FileText, 
  Search, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  ExternalLink,
  Clock,
  TrendingUp
} from 'lucide-react';

interface AnalysisResult {
  verdict: 'authentic' | 'fake' | 'misleading';
  confidence: number;
  processingTime: number;
  keyFindings: string[];
  sources: { title: string; url: string; credibility: number }[];
  reasoning: string;
}

export const TextAnalysis: React.FC = () => {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const mockAnalyze = async (inputText: string): Promise<AnalysisResult> => {
    // Mock analysis - in real app, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const isFake = inputText.toLowerCase().includes('fake') || 
                   inputText.toLowerCase().includes('false') ||
                   inputText.toLowerCase().includes('hoax');
    
    return {
      verdict: isFake ? 'fake' : Math.random() > 0.7 ? 'misleading' : 'authentic',
      confidence: Math.floor(Math.random() * 30) + 70,
      processingTime: Math.random() * 3 + 1,
      keyFindings: [
        'Source credibility analysis completed',
        'Cross-referenced with fact-checking databases',
        'Language pattern analysis performed',
        'Timeline consistency verified'
      ],
      sources: [
        { title: 'Reuters Fact Check', url: 'https://reuters.com', credibility: 95 },
        { title: 'Associated Press', url: 'https://apnews.com', credibility: 92 },
        { title: 'Snopes', url: 'https://snopes.com', credibility: 88 }
      ],
      reasoning: isFake 
        ? 'The article contains several unverified claims and matches patterns commonly found in misinformation campaigns.'
        : 'The article appears to be consistent with verified information from reliable sources and follows standard journalistic practices.'
    };
  };

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const analysisResult = await mockAnalyze(text);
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
      default: return <FileText className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-foreground font-poppins">
          Text Analysis
        </h1>
        <p className="text-xl text-muted-foreground font-medium max-w-4xl">
          Advanced linguistic analysis powered by machine learning algorithms for comprehensive authenticity verification and credibility assessment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Input Section */}
        <Card className="border-2 border-border bg-card shadow-xl">
          <CardHeader className="pb-8">
            <CardTitle className="flex items-center space-x-4 text-2xl font-poppins">
              <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-2xl shadow-lg">
                <FileText className="h-7 w-7 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-card-foreground">Content Input</span>
            </CardTitle>
            <CardDescription className="text-lg font-medium">
              Paste complete news articles or text content for advanced authenticity verification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <Textarea
              placeholder="Paste your news article or text content here...

Include headlines, body text, author information, and publication details for the most comprehensive analysis. The system analyzes linguistic patterns, factual claims, source credibility, and bias indicators."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[300px] resize-none border-2 border-border focus:border-primary transition-all duration-200 text-base leading-relaxed bg-input"
            />
            <div className="flex items-center justify-between pt-4 border-t-2 border-border">
              <div className="flex items-center space-x-6">
                <p className="text-base font-semibold text-muted-foreground">
                  {text.length.toLocaleString()} characters
                </p>
                {text.length > 100 && (
                  <Badge variant="secondary" className="text-sm px-3 py-1 bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400">
                    Ready for analysis
                  </Badge>
                )}
              </div>
              <Button 
                onClick={handleAnalyze}
                disabled={!text.trim() || isAnalyzing}
                className="px-8 py-3 font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200"
                size="lg"
              >
                <Search className="h-5 w-5 mr-3" />
                <span>{isAnalyzing ? 'Processing...' : 'Begin Analysis'}</span>
              </Button>
            </div>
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
              Professional-grade authenticity assessment with comprehensive evidence analysis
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
                    <h3 className="text-xl font-bold text-card-foreground font-poppins">Processing Analysis</h3>
                    <p className="text-base text-muted-foreground font-medium">
                      Advanced AI algorithms analyzing content authenticity...
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <Progress value={Math.random() * 100} className="w-full h-3" />
                  <div className="grid grid-cols-2 gap-4 text-sm font-medium text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span>Source verification</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Language analysis</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span>Fact-checking</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-orange-500 rounded-full animate-pulse"></div>
                      <span>Credibility scoring</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Verdict */}
                <div className={`p-4 rounded-lg ${getVerdictColor(result.verdict)}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {getVerdictIcon(result.verdict)}
                    <span className="font-semibold capitalize">{result.verdict}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Confidence: {result.confidence}%</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{result.processingTime.toFixed(1)}s</span>
                    </span>
                  </div>
                </div>

                {/* Confidence Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Confidence Score</span>
                    <span className="text-sm">{result.confidence}%</span>
                  </div>
                  <Progress value={result.confidence} className="w-full" />
                </div>

                {/* Key Findings */}
                <div>
                  <h4 className="font-medium mb-3">Key Findings</h4>
                  <div className="space-y-2">
                    {result.keyFindings.map((finding, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <CheckCircle2 className="h-3 w-3 text-green-600 flex-shrink-0" />
                        <span>{finding}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sources */}
                <div>
                  <h4 className="font-medium mb-3">Reference Sources</h4>
                  <div className="space-y-2">
                    {result.sources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center space-x-2">
                          <ExternalLink className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">{source.title}</span>
                        </div>
                        <Badge variant="secondary">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {source.credibility}%
                        </Badge>
                      </div>
                    ))}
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
                    <div className="p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-purple-950/30 rounded-3xl w-fit mx-auto shadow-lg">
                      <div className="relative">
                        <FileText className="h-20 w-20 text-blue-600 dark:text-blue-400" />
                        <div className="absolute -top-2 -right-2 p-2 bg-green-500 rounded-full shadow-lg">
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
                      Submit news content above to begin comprehensive authenticity verification using advanced AI analysis
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto">
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Source verification</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Fact checking</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Language analysis</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Credibility scoring</span>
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