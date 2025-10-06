    import React, { useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthContext';
import { ThemeProvider } from './components/ThemeContext';
import { LandingPage } from './components/LandingPage';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';

type AppState = 'landing' | 'login' | 'dashboard';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<AppState>('landing');

  // If authenticated, always show dashboard
  if (isAuthenticated) {
    return <Dashboard />;
  }

  // Handle navigation between landing and login
  switch (currentView) {
    case 'landing':
      return (
        <LandingPage 
          onGetStarted={() => setCurrentView('login')}
          onLogin={() => setCurrentView('login')}
        />
      );
    case 'login':
      return <Login onBack={() => setCurrentView('landing')} />;
    default:
      return (
        <LandingPage 
          onGetStarted={() => setCurrentView('login')}
          onLogin={() => setCurrentView('login')}
        />
      );
  }
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}