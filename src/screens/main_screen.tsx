import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Platform} from 'react-native';
import { styles } from '../styles/main_screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Define the props for the Main Screen
interface MainScreenProps {
  onOpenWhitelist: () => void;
  onOpenTimekeeping: () => void;
  onOpenOfflineLogs: () => void;
}

const MainScreen = ({ onOpenWhitelist, onOpenTimekeeping, onOpenOfflineLogs }: MainScreenProps): React.JSX.Element => {
  const insets = useSafeAreaInsets(); 
  const [currentTime, setCurrentTime] = useState(new Date());
  
    // Timer Effect: Updates the clock every 1 second
    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentTime(new Date());
      }, 1000);
  
      return () => clearInterval(timer); 
    }, []);
  
    // Formatter for the Date
    const formatDate = (date: Date) => {
      const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        weekday: 'long' 
      };
      const formatted = date.toLocaleDateString('en-US', options);
      const parts = formatted.split(', ');
      return `${parts[1]}, ${parts[2]} (${parts[0]})`;
    };
  
    // Formatter for the Time
    const formatTime = (date: Date) => {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
    };

  return (
    <View style={[styles.container, {paddingBottom: insets.bottom}]}>
      {/* Header Section */}
      <View style={styles.header}>
        <Image 
          source={require('../assets/mycampus_logo.png')} 
          style={styles.logoHeader} 
        />
        <Text style={styles.universityText}>UNIVERSITY OF SOUTHERN MINDANAO</Text>
      </View>

      {/* Content Section */}
      <View style={styles.contentCard}>
        <Image 
          source={require('../assets/uni_seal.png')} 
          style={styles.uniSeal} 
        />
        <Text style={styles.dateText}>{formatDate(currentTime)}</Text>
        <Text style={styles.timeText}>{formatTime(currentTime)}</Text>

        {/* Button Grid */}
        <View style={styles.grid}>
          <MenuButton 
            label="Timekeeping" 
            icon={require('../assets/icon_time.png')}
            onPress={onOpenTimekeeping}  
          />  
          
          <MenuButton 
            label="Whitelist" 
            icon={require('../assets/icon_white.png')} 
            onPress={onOpenWhitelist} 
          />
          
          <MenuButton 
            label="Offline Logs" 
            icon={require('../assets/icon_logs.png')}
            onPress={onOpenOfflineLogs} 
          />
        </View>
      </View>

      {/* Footer Status Bar */}
      <View style={styles.footer
        }>
        <View style={styles.statusContainer}>
          <View style={styles.statusDot} />
          <Text style={{ fontSize: 12 }}>Online  192.168.12.216</Text>
        </View>
        <Text style={{ fontSize: 12, color: '#999' }}>V2.0.0.0</Text>
      </View>
    </View>
  );
};

const MenuButton = ({ 
  label, 
  icon, 
  onPress 
}: { 
  label: string; 
  icon: any; 
  onPress?: () => void; 
}) => (
  <TouchableOpacity 
    style={styles.menuButton} 
    activeOpacity={0.7} 
    onPress={onPress}
  >
    <Image source={icon} style={styles.buttonIcon} />
    <Text style={styles.buttonLabel}>{label}</Text>
  </TouchableOpacity>
);

export default MainScreen;