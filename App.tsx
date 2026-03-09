import React, { useState, useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DevModeScreen from './src/screens/index';
import DevConfigScreen from './src/screens/devconfig';
import SplashScreen from './src/screens/splash_screen';
import MainScreen from './src/screens/main_screen';
import WhitelistScreen from './src/screens/whitelist';
import TimekeepingScreen from './src/screens/timekeeping';
import OfflineLogsScreen from './src/screens/offline_logs';
import { seedDatabase, seedAccessCode, seedDevConfig } from './src/model/seed';

type AppState = 'AUTH' | 'CONFIG' | 'SPLASH' | 'MAIN' | 'WHITELIST' | 'TIMEKEEPING' | 'OFFLINE_LOGS';

const App = (): React.JSX.Element => {
  const [currentScreen, setCurrentScreen] = useState<AppState>('AUTH');

  useEffect(() => {
    
    const prepareApp = async () => {
      try {
        // Initialize the DB and seed data
        console.log("App started!"); // Test if this appears
        await seedDatabase();
        seedAccessCode('Welcome2026!');
        seedDevConfig(); 
      } catch (e) {
        console.warn("Seeding failed", e);
      }
    };

    prepareApp();
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'AUTH':
        return <DevModeScreen onAuthenticated={() => setCurrentScreen('CONFIG')} />;
      case 'CONFIG':
        return (
          <DevConfigScreen 
            onCancel={() => setCurrentScreen('AUTH')} 
            onContinue={() => setCurrentScreen('SPLASH')} 
          />
        );
      case 'SPLASH':
        return <SplashScreen onTimerEnd={() => setCurrentScreen('MAIN')} />;
      case 'MAIN':
        return (
          <MainScreen
            onOpenTimekeeping={() => setCurrentScreen('TIMEKEEPING')}
            onOpenOfflineLogs={() => setCurrentScreen('OFFLINE_LOGS')} 
            onOpenWhitelist={() => {
              setCurrentScreen('WHITELIST');
            }} 
          />
        );
        case 'OFFLINE_LOGS':
  return <OfflineLogsScreen onBack={() => setCurrentScreen('MAIN')} />;
        case 'TIMEKEEPING':
      return <TimekeepingScreen onBack={() => setCurrentScreen('MAIN')} />;
      case 'WHITELIST':
        return <WhitelistScreen onBack={() => setCurrentScreen('MAIN')} />;
      default:
        return <DevModeScreen onAuthenticated={() => setCurrentScreen('CONFIG')} />;
    }
  };

  return (
    <SafeAreaProvider>
      {renderScreen()}
    </SafeAreaProvider>
  );
};

export default App;