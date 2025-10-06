import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarInitials } from './ui/avatar';
import { 
  FileText, 
  Link, 
  Image, 
  LogOut, 
  Shield, 
  BarChart3,
  Clock,
  CheckCircle2,
  Sun,
  Moon,
  TrendingUp,
  Activity,
  Target,
  Users,
  Zap,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';
import { TextAnalysis } from './TextAnalysis';
import { URLAnalysis } from './URLAnalysis';
import { ImageAnalysis } from './ImageAnalysis';

type PageType = 'overview' | 'text' | 'url' | 'image';

export const Dashboard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('overview');
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'text', label: 'Text Analysis', icon: FileText },
    { id: 'url', label: 'URL Analysis', icon: Link },
    { id: 'image', label: 'Image Analysis', icon: Image },
  ] as const;

  const renderPage = () => {
    switch (currentPage) {
      case 'text':
        return <TextAnalysis />;
      case 'url':
        return <URLAnalysis />;
      case 'image':
        return <ImageAnalysis />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      {/* Sidebar - Always Dark */}
      <motion.div 
        className="w-80 bg-sidebar border-r border-sidebar-border shadow-lg"
        initial={{ x: -320, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="p-8">
          {/* Header */}
          <motion.div 
            className="flex items-center justify-between mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <motion.div 
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div 
                className="p-4 bg-sidebar-primary rounded-2xl shadow-lg ring-2 ring-sidebar-primary/20"
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Shield className="h-8 w-8 text-sidebar-primary-foreground" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-sidebar-foreground font-poppins">
                  ClarityCheck
                </h1>
                <p className="text-sm text-sidebar-foreground/70 font-medium">
                  Professional Analysis Suite
                </p>
              </div>
            </motion.div>
            
            {/* Theme Toggle */}
            <motion.div whileHover={{ scale: 1.1, rotate: 180 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="h-10 w-10 p-0 hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground transition-all duration-200"
              >
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                    {theme === 'light' ? (
                      <Moon className="h-5 w-5" />
                    ) : (
                      <Sun className="h-5 w-5" />
                    )}
                  </motion.div>
                </Button>
              </motion.div>
          </motion.div>

          {/* Navigation */}
          <motion.nav 
            className="space-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {navigationItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id as PageType)}
                  className={`w-full flex items-center space-x-4 px-5 py-4 rounded-xl transition-all duration-200 font-medium group relative overflow-hidden ${
                    currentPage === item.id
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Active indicator */}
                  {currentPage === item.id && (
                    <motion.div
                      className="absolute inset-0 bg-sidebar-primary rounded-xl"
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <motion.div
                    className="relative z-10"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
                  </motion.div>
                  <span className="text-base relative z-10">{item.label}</span>
                  
                  {/* Hover effect */}
                  <motion.div
                    className="absolute inset-0 bg-sidebar-accent rounded-xl opacity-0"
                    whileHover={{ opacity: currentPage === item.id ? 0 : 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.button>
              );
            })}
          </motion.nav>
        </div>

        {/* User Profile */}
        <motion.div 
          className="absolute bottom-0 w-80 p-8 border-t border-sidebar-border bg-sidebar"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Avatar className="h-12 w-12 ring-2 ring-sidebar-primary/20">
                  <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground font-bold text-lg">
                    {user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <div className="min-w-0 flex-1">
                <p className="text-base font-bold text-sidebar-foreground truncate">{user?.name}</p>
                <p className="text-sm text-sidebar-foreground/70 truncate">{user?.email}</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="h-10 w-10 p-0 hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground transition-all duration-200"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="flex-1 p-10 bg-background transition-colors duration-300"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const OverviewPage: React.FC = () => {
  const stats = [
    { 
      label: 'Articles Analyzed', 
      value: '1,234', 
      icon: FileText, 
      bgColor: 'bg-blue-50 dark:bg-blue-950/30', 
      iconColor: 'text-blue-600 dark:text-blue-400',
      change: '+12%',
      delay: 0.1
    },
    { 
      label: 'Threats Identified', 
      value: '89', 
      icon: Shield, 
      bgColor: 'bg-red-50 dark:bg-red-950/30', 
      iconColor: 'text-red-600 dark:text-red-400',
      change: '-8%',
      delay: 0.2
    },
    { 
      label: 'Accuracy Rate', 
      value: '94.2%', 
      icon: Target, 
      bgColor: 'bg-green-50 dark:bg-green-950/30', 
      iconColor: 'text-green-600 dark:text-green-400',
      change: '+2%',
      delay: 0.3
    },
    { 
      label: 'Avg. Processing', 
      value: '2.3s', 
      icon: Clock, 
      bgColor: 'bg-purple-50 dark:bg-purple-950/30', 
      iconColor: 'text-purple-600 dark:text-purple-400',
      change: '-15%',
      delay: 0.4
    },
  ];

  return (
    <div className="space-y-12">
      <motion.div 
        className="space-y-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1 
          className="text-5xl font-bold tracking-tight text-foreground font-poppins"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Analytics Dashboard
        </motion.h1>
        <motion.p 
          className="text-xl text-muted-foreground font-medium max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Comprehensive real-time insights into news analysis performance, threat detection rates, and system reliability metrics
        </motion.p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: stat.delay, duration: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <Card className="border border-border bg-card shadow-lg hover:shadow-2xl transition-all duration-500 transform h-full relative overflow-hidden">
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                
                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <motion.div 
                      className={`p-4 rounded-2xl ${stat.bgColor} shadow-md`}
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: [0, -5, 5, 0],
                        transition: { duration: 0.5 }
                      }}
                    >
                      <Icon className={`h-8 w-8 ${stat.iconColor}`} />
                    </motion.div>
                    <motion.div 
                      className={`text-sm font-bold px-3 py-1 rounded-full ${
                        stat.change.startsWith('+') 
                          ? 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-950/30' 
                          : 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-950/30'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <motion.span
                        key={stat.change}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {stat.change}
                      </motion.span>
                    </motion.div>
                  </div>
                  <div className="space-y-3">
                    <motion.p 
                      className="text-4xl font-bold tracking-tight text-card-foreground font-poppins"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: stat.delay + 0.2, duration: 0.4, type: "spring" }}
                    >
                      {stat.value}
                    </motion.p>
                    <motion.p 
                      className="text-sm font-semibold text-muted-foreground tracking-wide uppercase"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: stat.delay + 0.3, duration: 0.4 }}
                    >
                      {stat.label}
                    </motion.p>
                  </div>
                </CardContent>
                
                {/* Subtle pulsing indicator for real-time data */}
                <motion.div
                  className="absolute bottom-2 right-2 w-2 h-2 bg-primary rounded-full"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Analysis Tools */}
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-poppins">
            Analysis Modules
          </h2>
          <p className="text-lg text-muted-foreground font-medium">
            Professional-grade tools for comprehensive news authenticity verification and source analysis
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <Card 
            className="group cursor-pointer border-2 border-border bg-card hover:border-primary hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            onClick={() => setCurrentPage('text')}
          >
            <CardHeader className="pb-8 pt-8">
              <div className="space-y-6">
                <div className="p-5 bg-blue-50 dark:bg-blue-950/30 rounded-2xl w-fit group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-all duration-300 shadow-lg">
                  <FileText className="h-10 w-10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="space-y-3">
                  <CardTitle className="text-2xl font-bold text-card-foreground font-poppins">
                    Text Analysis
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    Advanced linguistic analysis with AI-powered authenticity detection, source verification, and bias assessment
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="group cursor-pointer border-2 border-border bg-card hover:border-primary hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            onClick={() => setCurrentPage('url')}
          >
            <CardHeader className="pb-8 pt-8">
              <div className="space-y-6">
                <div className="p-5 bg-green-50 dark:bg-green-950/30 rounded-2xl w-fit group-hover:bg-green-100 dark:group-hover:bg-green-900/40 transition-all duration-300 shadow-lg">
                  <Link className="h-10 w-10 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="space-y-3">
                  <CardTitle className="text-2xl font-bold text-card-foreground font-poppins">
                    URL Analysis
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    Automated content extraction with domain reputation analysis, SSL verification, and publication metadata review
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="group cursor-pointer border-2 border-border bg-card hover:border-primary hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            onClick={() => setCurrentPage('image')}
          >
            <CardHeader className="pb-8 pt-8">
              <div className="space-y-6">
                <div className="p-5 bg-purple-50 dark:bg-purple-950/30 rounded-2xl w-fit group-hover:bg-purple-100 dark:group-hover:bg-purple-900/40 transition-all duration-300 shadow-lg">
                  <Image className="h-10 w-10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="space-y-3">
                  <CardTitle className="text-2xl font-bold text-card-foreground font-poppins">
                    Image Analysis
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    OCR text extraction with image forensics, reverse image search, and visual content authenticity verification
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};