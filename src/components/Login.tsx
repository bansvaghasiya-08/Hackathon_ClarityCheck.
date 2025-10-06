import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Shield, AlertCircle, ArrowLeft, Sun, Moon } from 'lucide-react';
import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';

interface LoginProps {
  onBack?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 transition-colors duration-300">
      {/* Header */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
        {onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="h-10 px-3 hover:bg-accent transition-all duration-200"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        )}
        <div className="flex items-center space-x-2 ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className="h-10 w-10 p-0 border-2 hover:bg-accent transition-all duration-200"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      <div className="w-full max-w-lg">
        <Card className="shadow-2xl border border-border bg-card transition-all duration-300">
          <CardHeader className="space-y-8 text-center pb-8">
            <div className="flex justify-center">
              <div className="p-5 bg-primary rounded-2xl shadow-lg ring-4 ring-primary/10">
                <Shield className="h-12 w-12 text-primary-foreground" />
              </div>
            </div>
            <div className="space-y-3">
              <CardTitle className="text-4xl font-bold tracking-tight text-card-foreground font-poppins">
                ClarityCheck
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground font-medium">
                Advanced News Authenticity Platform
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-8 px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Label htmlFor="email" className="text-sm font-semibold text-card-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="analyst@newsorganization.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-14 border-2 border-border focus:border-primary transition-all duration-200 text-base bg-input"
                />
              </div>
              <div className="space-y-4">
                <Label htmlFor="password" className="text-sm font-semibold text-card-foreground">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your secure password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-14 border-2 border-border focus:border-primary transition-all duration-200 text-base bg-input"
                />
              </div>
              {error && (
                <Alert variant="destructive" className="border-2 border-destructive/20 bg-destructive/5">
                  <AlertCircle className="h-5 w-5" />
                  <AlertDescription className="font-medium text-base">{error}</AlertDescription>
                </Alert>
              )}
              <Button 
                type="submit" 
                className="w-full h-14 font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200 mt-8" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground"></div>
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  'Access ClarityCheck'
                )}
              </Button>
            </form>
            <div className="pt-6 border-t border-border">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground font-semibold">
                  Demo Environment
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Use any valid email format and password to explore the advanced analysis capabilities
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};