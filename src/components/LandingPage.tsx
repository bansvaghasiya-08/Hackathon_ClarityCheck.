import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  Shield, 
  FileText, 
  Link, 
  Image, 
  CheckCircle, 
  ArrowRight,
  Zap,
  Target,
  Users,
  Award,
  Sun,
  Moon,
  Search,
  TrendingUp,
  Eye,
  Globe,
  Sparkles,
  Clock,
  BarChart3
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeContext';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  const { theme, toggleTheme } = useTheme();

  const features = [
    {
      icon: FileText,
      title: 'Text Analysis',
      description: 'Paste any article to get instant credibility scoring with AI-powered source verification and bias detection.',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
      iconColor: 'text-blue-600 dark:text-blue-400',
      delay: 0.1,
      details: ['Real-time processing', 'Bias detection', 'Source verification']
    },
    {
      icon: Globe,
      title: 'URL Analysis',
      description: 'Verify the source and content of any news link with automated domain reputation assessment.',
      bgColor: 'bg-green-50 dark:bg-green-950/30',
      iconColor: 'text-green-600 dark:text-green-400',
      delay: 0.2,
      details: ['Domain reputation', 'Content extraction', 'Cross-referencing']
    },
    {
      icon: Eye,
      title: 'Image Analysis',
      description: 'Extract and analyze text from screenshots and photos with advanced OCR and image forensics.',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30',
      iconColor: 'text-purple-600 dark:text-purple-400',
      delay: 0.3,
      details: ['OCR extraction', 'Image forensics', 'Metadata analysis']
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Submit',
      description: 'Provide a URL, text, or image containing news content'
    },
    {
      number: '02',
      title: 'Analyze',
      description: 'Our AI cross-references sources, checks for bias, and verifies data in seconds'
    },
    {
      number: '03',
      title: 'Review',
      description: 'Receive a clear, actionable report with confidence scores and detailed evidence'
    }
  ];

  const testimonials = [
    {
      quote: "ClarityCheck has become an indispensable tool for our newsroom's verification process. The accuracy and speed are remarkable.",
      author: "Sarah Chen",
      role: "Senior Journalist",
      organization: "Global News Network"
    },
    {
      quote: "As a fact-checker, I rely on ClarityCheck daily. It's like having an entire research team at my fingertips.",
      author: "Dr. Michael Torres",
      role: "Lead Fact-Checker",
      organization: "Truth Verification Institute"
    }
  ];

  const trustIndicators = [
    { label: 'Articles Analyzed', value: '2.4M+' },
    { label: 'Accuracy Rate', value: '94.2%' },
    { label: 'Trusted by', value: '500+' },
    { label: 'Languages', value: '25+' }
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div 
                className="p-3 bg-primary rounded-2xl shadow-lg"
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Shield className="h-8 w-8 text-primary-foreground" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-foreground font-poppins">ClarityCheck</h1>
                <p className="text-sm text-muted-foreground font-medium -mt-1">Professional Analysis</p>
              </div>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['Features', 'How It Works', 'Why Trust Us?'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-foreground hover:text-primary transition-colors font-medium relative group"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
                >
                  {item}
                  <motion.div 
                    className="absolute -bottom-1 left-0 h-0.5 bg-primary origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>

            {/* Actions */}
            <motion.div 
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <motion.div whileHover={{ scale: 1.1, rotate: 180 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="h-10 w-10 p-0"
                >
                  <motion.div
                    key={theme}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                  </motion.div>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" onClick={onLogin} className="font-semibold">
                  Log In
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button onClick={onGetStarted} className="font-semibold shadow-lg">
                  Get Started
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-background via-accent/5 to-background relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-72 h-72 rounded-full bg-primary/5 blur-3xl"
              style={{
                left: `${20 + i * 30}%`,
                top: `${10 + i * 20}%`,
              }}
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-6">
                <motion.h1 
                  className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground font-poppins leading-tight"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  Cut Through the 
                  <motion.span 
                    className="text-primary"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  > Noise.</motion.span>
                  <br />
                  <motion.span 
                    className="text-3xl lg:text-5xl text-muted-foreground"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    Discover Truth.
                  </motion.span>
                </motion.h1>
                <motion.p 
                  className="text-xl lg:text-2xl text-muted-foreground font-medium leading-relaxed max-w-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  Our AI-powered platform provides instant, transparent analysis of news articles, URLs, and images, empowering you to identify misinformation and verify sources effortlessly.
                </motion.p>
              </div>
              
              <motion.div 
                className="flex justify-start"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Button 
                    size="lg" 
                    onClick={onGetStarted}
                    className="text-lg px-8 py-4 h-auto font-bold shadow-xl hover:shadow-2xl transition-all duration-300 relative group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-primary/20 rounded-lg"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <Search className="mr-3 h-6 w-6 relative z-10" />
                    <span className="relative z-10">Start Your Free Analysis</span>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
                {trustIndicators.map((indicator, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-primary font-poppins">
                      {indicator.value}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      {indicator.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                className="relative p-8 bg-card border-2 border-border rounded-3xl shadow-2xl backdrop-blur-sm"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="space-y-6">
                  <motion.div 
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                  >
                    <div className="flex items-center space-x-3">
                      <motion.div 
                        className="p-2 bg-green-100 dark:bg-green-950/30 rounded-lg"
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </motion.div>
                      <motion.span 
                        className="font-bold text-green-700 dark:text-green-400"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1, duration: 0.4 }}
                      >
                        AUTHENTIC
                      </motion.span>
                    </div>
                    <motion.span 
                      className="text-2xl font-bold text-card-foreground font-poppins"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.2, type: "spring", stiffness: 300 }}
                    >
                      92%
                    </motion.span>
                  </motion.div>
                  
                  <div className="space-y-4">
                    <motion.div 
                      className="h-4 bg-muted rounded-full overflow-hidden"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 1.4, duration: 0.6 }}
                    >
                      <motion.div 
                        className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "92%" }}
                        transition={{ delay: 1.6, duration: 1, ease: "easeOut" }}
                      />
                    </motion.div>
                    <div className="space-y-2">
                      {[100, 80, 75].map((width, index) => (
                        <motion.div
                          key={index}
                          className="h-3 bg-muted rounded"
                          style={{ width: `${width}%` }}
                          initial={{ scaleX: 0, originX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: 1.8 + index * 0.1, duration: 0.4 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Floating elements with enhanced animations */}
                <motion.div 
                  className="absolute -top-4 -right-4 p-3 bg-blue-500 rounded-2xl shadow-lg"
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  whileHover={{ scale: 1.1, rotate: 15 }}
                >
                  <Shield className="h-6 w-6 text-white" />
                </motion.div>
                <motion.div 
                  className="absolute -bottom-4 -left-4 p-3 bg-purple-500 rounded-2xl shadow-lg"
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: [0, -5, 0],
                  }}
                  transition={{ 
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  whileHover={{ scale: 1.1, rotate: -15 }}
                >
                  <FileText className="h-6 w-6 text-white" />
                </motion.div>
                
                {/* Additional floating data points */}
                <motion.div 
                  className="absolute top-1/2 -left-6 p-2 bg-orange-500 rounded-xl shadow-md"
                  animate={{ 
                    x: [0, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <TrendingUp className="h-4 w-4 text-white" />
                </motion.div>
                <motion.div 
                  className="absolute top-1/4 -right-6 p-2 bg-green-500 rounded-xl shadow-md"
                  animate={{ 
                    x: [0, 5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3
                  }}
                >
                  <BarChart3 className="h-4 w-4 text-white" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-6 mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl lg:text-5xl font-bold text-foreground font-poppins"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Comprehensive Analysis Tools
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground font-medium max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Professional-grade verification tools designed for journalists, researchers, and anyone who values truth.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: feature.delay, duration: 0.6 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <Card className="border-2 border-border bg-card hover:shadow-2xl transition-all duration-500 transform h-full relative overflow-hidden">
                    {/* Hover effect background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}
                    />
                    
                    <CardHeader className="pb-8 pt-8 relative z-10">
                      <div className="space-y-6">
                        <motion.div 
                          className={`p-5 ${feature.bgColor} rounded-2xl w-fit shadow-lg`}
                          whileHover={{ 
                            scale: 1.1, 
                            rotate: [0, -5, 5, 0],
                            transition: { duration: 0.5 }
                          }}
                        >
                          <Icon className={`h-10 w-10 ${feature.iconColor}`} />
                        </motion.div>
                        <div className="space-y-3">
                          <CardTitle className="text-2xl font-bold text-card-foreground font-poppins group-hover:text-primary transition-colors duration-300">
                            {feature.title}
                          </CardTitle>
                          <CardDescription className="text-base leading-relaxed">
                            {feature.description}
                          </CardDescription>
                          
                          {/* Feature details that appear on hover */}
                          <motion.div 
                            className="space-y-2 mt-4"
                            initial={{ opacity: 0, height: 0 }}
                            whileInView={{ opacity: 1, height: "auto" }}
                            viewport={{ once: true }}
                            transition={{ delay: feature.delay + 0.3, duration: 0.4 }}
                          >
                            {feature.details.map((detail, detailIndex) => (
                              <motion.div
                                key={detailIndex}
                                className="flex items-center space-x-2 text-sm text-muted-foreground"
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: feature.delay + 0.5 + detailIndex * 0.1, duration: 0.3 }}
                              >
                                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                <span>{detail}</span>
                              </motion.div>
                            ))}
                          </motion.div>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-muted/30 relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative">
          <motion.div 
            className="text-center space-y-6 mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl lg:text-5xl font-bold text-foreground font-poppins"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              How It Works
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground font-medium max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Our advanced three-step process ensures accurate, fast, and reliable news verification with complete transparency.
            </motion.p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
              {steps.map((step, index) => (
                <motion.div 
                  key={index} 
                  className="text-center space-y-6 relative flex flex-col items-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
                >
                  <div className="relative flex items-center justify-center w-full">
                    <motion.div 
                      className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-xl relative z-10"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <motion.span 
                        className="text-2xl font-bold text-primary-foreground font-poppins"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.2, type: "spring", stiffness: 300 }}
                      >
                        {step.number}
                      </motion.span>
                    </motion.div>
                    
                    {/* Animated connection line - positioned to the right of the circle */}
                    {index < steps.length - 1 && (
                      <motion.div 
                        className="hidden md:flex absolute left-[calc(50%+2.5rem)] w-[calc(100%+2rem)] items-center justify-center z-0"
                        initial={{ scaleX: 0, originX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 + index * 0.3, duration: 0.8, ease: "easeOut" }}
                      >
                        <div className="relative w-full flex items-center">
                          <div className="h-0.5 bg-gradient-to-r from-primary to-primary/50 w-full" />
                          <motion.div 
                            className="absolute right-0"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <ArrowRight className="h-5 w-5 text-primary" />
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  
                  <motion.div 
                    className="space-y-3 px-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.2, duration: 0.6 }}
                  >
                    <h3 className="text-2xl font-bold text-foreground font-poppins">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="trust" className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-poppins">
              Trusted by Professionals
            </h2>
            <p className="text-xl text-muted-foreground font-medium max-w-3xl mx-auto">
              Join thousands of journalists, researchers, and organizations who rely on ClarityCheck.
            </p>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-border bg-card p-8">
                <CardContent className="space-y-6 p-0">
                  <div className="text-lg leading-relaxed text-card-foreground font-medium">
                    "{testimonial.quote}"
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-card-foreground font-poppins">
                      {testimonial.author}
                    </div>
                    <div className="text-muted-foreground font-medium">
                      {testimonial.role} • {testimonial.organization}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-poppins">
              Ready to Verify the Truth?
            </h2>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
              Join the fight against misinformation. Start analyzing news content with ClarityCheck today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="text-lg px-8 py-4 h-auto font-bold shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <Shield className="mr-3 h-6 w-6" />
                Start Free Analysis
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={onLogin}
                className="text-lg px-8 py-4 h-auto font-semibold border-2"
              >
                <Users className="mr-3 h-5 w-5" />
                Sign In to Account
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-sidebar text-sidebar-foreground">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-sidebar-primary rounded-xl">
                  <Shield className="h-6 w-6 text-sidebar-primary-foreground" />
                </div>
                <span className="text-xl font-bold font-poppins">ClarityCheck</span>
              </div>
              <p className="text-sidebar-foreground/70 font-medium">
                Professional news analysis and verification platform powered by advanced AI.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-sidebar-foreground font-poppins">Product</h4>
              <div className="space-y-2">
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Features</a>
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Pricing</a>
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">API</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-sidebar-foreground font-poppins">Company</h4>
              <div className="space-y-2">
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">About</a>
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Blog</a>
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Careers</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-sidebar-foreground font-poppins">Support</h4>
              <div className="space-y-2">
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Documentation</a>
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Contact</a>
                <a href="#" className="block text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Privacy</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-sidebar-border mt-12 pt-8 text-center">
            <p className="text-sidebar-foreground/70 font-medium">
              © 2024 ClarityCheck. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};