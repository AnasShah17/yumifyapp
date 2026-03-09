import { useState, useEffect } from 'react';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

// Components
import WelcomeScreen from './components/WelcomeScreen';
import OrderingScreen from './components/OrderingScreen';
import TrackingScreen from './components/TrackingScreen';
import AuthScreen from './components/AuthScreen';
import DashboardScreen from './components/DashboardScreen';

type ScreenType = 'welcome' | 'ordering' | 'tracking' | 'auth' | 'dashboard';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('welcome');
  const [darkMode, setDarkMode] = useState(false);
  const [navigationHistory, setNavigationHistory] = useState<ScreenType[]>(['welcome']);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('yumifyDarkMode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('yumifyDarkMode', JSON.stringify(newDarkMode));
  };

  const navigateToScreen = (screen: ScreenType) => {
    setCurrentScreen(screen);
    setNavigationHistory(prev => [...prev, screen]);
  };

  const goBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop(); // Remove current screen
      const previousScreen = newHistory[newHistory.length - 1];
      setCurrentScreen(previousScreen);
      setNavigationHistory(newHistory);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNext={() => navigateToScreen('ordering')} onSkip={() => navigateToScreen('auth')} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
      case 'ordering':
        return <OrderingScreen onNext={() => navigateToScreen('tracking')} onSkip={() => navigateToScreen('auth')} onBack={goBack} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
      case 'tracking':
        return <TrackingScreen onGetStarted={() => navigateToScreen('auth')} onBack={goBack} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
      case 'auth':
        return <AuthScreen onLoginSuccess={() => navigateToScreen('dashboard')} onBack={goBack} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
      case 'dashboard':
        return <DashboardScreen onLogout={() => navigateToScreen('auth')} onBack={goBack} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
      default:
        return <WelcomeScreen onNext={() => navigateToScreen('ordering')} onSkip={() => navigateToScreen('auth')} darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      {renderScreen()}
    </div>
  );
}

export default App;
