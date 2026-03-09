import React, { useEffect } from 'react';
import { View, Image, Text } from 'react-native';
import { styles } from '../styles/splash_screen';

interface Props { onTimerEnd: () => void; }

const SplashScreen = ({ onTimerEnd }: Props) => {
  useEffect(() => {
    const timer = setTimeout(onTimerEnd, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/mycampus_logo.png')} style={styles.logo} />
      <View style={styles.pill}>
        <Text style={styles.pillText}>MOBILE TERMINAL</Text>
      </View>
    </View>
  );
};

export default SplashScreen;