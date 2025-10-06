import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Link, 
  Search, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  ExternalLink,
  Clock,
  Globe,
  Calendar,
  User
} from 'lucide-react';

interface URLAnalysisResult {
  url: string;
  title: string;
  author: string;
  publishDate: string;
  domain: string;
  verdict: 'authentic' | 'fake' | 'misleading';
  confidence: number;
  processingTime: number;
  domainCredibility: number;
  contentAnalysis: {
    sentiment: string;
    readability: number;
    factualClaims: number;
    verifiedClaims: number;
  };
  sources: { title: string; url: string; match: number }[];
  reasoning: string;
}

export const URLAnalysis: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<URLAnalysisResult | null>(null);

  const mockAnalyze = async (inputUrl: string): Promise<URLAnalysisResult> => {
    // Mock analysis - in real app, this would fetch and analyze the URL
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const domain = new URL(inputUrl).hostname;
    const isSuspicious = domain.includes('fake') || domain.includes('false');
    
    return {
      url: inputUrl,
      title: 'Breaking: Major Political Development Shakes Nation',
      author: 'John Reporter',
      publishDate: '2024-01-15',
      domain: domain,
      verdict: isSuspicious ? 'fake' : Math.random() > 0.6 ? 'misleading' : 'authentic',
      confidence: Math.floor(Math.random() * 25) + 75,
      processingTime: Math.random() * 4 + 2,
      domainCredibility: isSuspicious ? Math.floor(Math.random() * 30) + 20 : Math.floor(Math.random() * 20) + 80,
      contentAnalysis: {
        sentiment: 'Neutral',
        readability: Math.floor(Math.random() * 20) + 70,
        factualClaims: Math.floor(Math.random() * 10) + 5,
        verifiedClaims: Math.floor(Math.random() * 8) + 3,
      },
      sources: [
        { title: 'BBC News', url: 'https://bbc.com', match: 85 },
        { title: 'CNN', url: 'https://cnn.com', match: 72 },
        { title: 'Washington Post', url: 'https://washingtonpost.com', match: 68 }
      ],
      reasoning: isSuspicious 
        ? 'The domain has low credibility scores and the content contains unverified claims that contradict established facts.'
        : 'The article content aligns with reports from credible news sources and follows standard journalistic practices.'
    };
  };

  const handleAnalyze = async () => {
    if (!url.trim()) return;
    
    try {
      new URL(url); // Validate URL format
    } catch {
      alert('Please enter a valid URL');
      return;
    }
    
    setIsAnalyzing(true);
    try {
      const analysisResult = await mockAnalyze(url);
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
      default: return <Link className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-foreground font-poppins">
          URL Analysis
        </h1>
        <p className="text-xl text-muted-foreground font-medium max-w-4xl">
          Automated content extraction with comprehensive domain reputation analysis and publication verification
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Input Section */}
        <Card className="border-2 border-border bg-card shadow-xl">
          <CardHeader className="pb-8">
            <CardTitle className="flex items-center space-x-4 text-2xl font-poppins">
              <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-2xl shadow-lg">
                <Link className="h-7 w-7 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-card-foreground">URL Input</span>
            </CardTitle>
            <CardDescription className="text-lg font-medium">
              Enter complete news article URLs for automated content extraction and comprehensive verification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <Input
              type="url"
              placeholder="https://news-organization.com/breaking-news-article"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="h-14 border-2 border-border focus:border-primary transition-all duration-200 text-base bg-input"
            />
            <div className="flex items-center justify-between pt-4 border-t-2 border-border">
              <div className="flex items-center space-x-6">
                <p className="text-base font-semibold text-muted-foreground">
                  Supports all major news platforms
                </p>
                {url.includes('http') && (
                  <Badge variant="secondary" className="text-sm px-3 py-1 bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400">
                    Valid URL format
                  </Badge>
                )}
              </div>
              <Button 
                onClick={handleAnalyze}
                disabled={!url.trim() || isAnalyzing}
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
              <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-2xl shadow-lg">
                <Search className="h-7 w-7 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-card-foreground">Analysis Results</span>
            </CardTitle>
            <CardDescription className="text-lg font-medium">
              Professional URL verification with comprehensive content and domain credibility assessment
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
                    <h3 className="text-xl font-bold text-card-foreground font-poppins">Processing URL</h3>
                    <p className="text-base text-muted-foreground font-medium">
                      Fetching content and analyzing domain credibility...
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <Progress value={Math.random() * 100} className="w-full h-3" />
                  <div className="grid grid-cols-2 gap-4 text-sm font-medium text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span>Fetching article content</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Domain credibility check</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span>Cross-referencing sources</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-orange-500 rounded-full animate-pulse"></div>
                      <span>Generating verdict</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Article Info */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium mb-2">{result.title}</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{result.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{result.publishDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Globe className="h-3 w-3" />
                      <span>{result.domain}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{result.processingTime.toFixed(1)}s</span>
                    </div>
                  </div>
                </div>

                {/* Verdict */}
                <div className={`p-4 rounded-lg ${getVerdictColor(result.verdict)}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {getVerdictIcon(result.verdict)}
                    <span className="font-semibold capitalize">{result.verdict}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Confidence: {result.confidence}%</span>
                    <span>Domain Credibility: {result.domainCredibility}%</span>
                  </div>
                </div>

                {/* Content Analysis */}
                <div>
                  <h4 className="font-medium mb-3">Content Analysis</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Readability Score</span>
                        <span>{result.contentAnalysis.readability}%</span>
                      </div>
                      <Progress value={result.contentAnalysis.readability} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Factual Claims</span>
                        <span>{result.contentAnalysis.verifiedClaims}/{result.contentAnalysis.factualClaims}</span>
                      </div>
                      <Progress value={(result.contentAnalysis.verifiedClaims / result.contentAnalysis.factualClaims) * 100} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center space-x-4 text-sm">
                    <Badge variant="outline">Sentiment: {result.contentAnalysis.sentiment}</Badge>
                  </div>
                </div>

                {/* Similar Sources */}
                <div>
                  <h4 className="font-medium mb-3">Similar Content Found</h4>
                  <div className="space-y-2">
                    {result.sources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center space-x-2">
                          <ExternalLink className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">{source.title}</span>
                        </div>
                        <Badge variant="secondary">
                          {source.match}% match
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
                    <div className="p-8 bg-gradient-to-br from-blue-50 via-cyan-50 to-green-50 dark:from-blue-950/30 dark:via-cyan-950/30 dark:to-green-950/30 rounded-3xl w-fit mx-auto shadow-lg">
                      <div className="relative">
                        <Link className="h-20 w-20 text-blue-600 dark:text-blue-400" />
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
                      Submit a news article URL to begin comprehensive content extraction and domain verification analysis
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto">
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Content extraction</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Domain verification</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Source credibility</span>
                    </div>
                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-full">
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm font-medium">Cross-referencing</span>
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