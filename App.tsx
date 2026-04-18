import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import ImpostorScreen from './components/ImpostorScreen';
import QuienSoyScreen from './components/QuienSoyScreen';

type Screen = 'home' | 'impostor' | 'quienSoy';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 7000); // 7 seconds

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  const handleSelectMode = (mode: 'impostor' | 'quienSoy') => {
    setCurrentScreen(mode);
  };

  const handleBack = () => {
    setCurrentScreen('home');
  };

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'home' && (
        <HomeScreen onSelectMode={handleSelectMode} />
      )}
      {currentScreen === 'impostor' && (
        <ImpostorScreen onBack={handleBack} />
      )}
      {currentScreen === 'quienSoy' && (
        <QuienSoyScreen onBack={handleBack} />
      )}
    </View>
  );
}