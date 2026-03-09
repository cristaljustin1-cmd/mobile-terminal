import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { styles } from '../styles/devconfig';
import { AppInput } from '../components/AppInput';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { database } from '../model/database';
import DevConfig from '../model/DevConfig';

interface DevConfigScreenProps {
  onCancel: () => void;
  onContinue: () => void;
}

const DevConfigScreen = ({ onCancel, onContinue }: DevConfigScreenProps): React.JSX.Element => {
  const [server, setServer] = useState('');
  const [port, setPort] = useState('');
  const [terminalCode, setTerminalCode] = useState('');
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

// useEffect(() => {
//   const loadConfig = async () => {
//     try {
//       const collection = database.get<DevConfig>('dev_configs');
//       const configs = await collection.query().fetch();
//       if (configs.length > 0) {
//         const config = configs[0];
//         setServer(config.server);
//         setPort(config.port);
//         setTerminalCode(config.terminalCode);
//       }
//     } catch (error) {
//       console.error('Failed to load config:', error);
//     }
//   };
//   loadConfig();
// }, []);

  const handleContinue = async (): Promise<void> => {
  if (!server.trim() || !port.trim() || !terminalCode.trim()) {
    Alert.alert('Missing Fields', 'Please fill in all fields.');
    return;
  }

  setLoading(true);
  try {
    const collection = database.get<DevConfig>('dev_configs');
    const configs = await collection.query().fetch();

    if (configs.length === 0) {
      Alert.alert('Error', 'No configuration found in database.');
      return; // ← was missing proper return before
    }

    const saved = configs[0];
    const isMatch =
      saved.server === server.trim() &&
      saved.port === port.trim() &&
      saved.terminalCode === terminalCode.trim();

    if (isMatch) {
      onContinue(); // ← only reaches here if ALL THREE fields match
    } else {
      Alert.alert('Invalid Config', 'The configuration you entered is incorrect.');
    }
  } catch (error) {
    console.error('Config check error:', error);
    Alert.alert('Error', 'Something went wrong. Please try again.');
  } finally {
    setLoading(false); // ← always runs last, doesn't affect flow
  }
};
  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../assets/mycampus_logo.png')}
          style={styles.logo}
        />
        <Text style={styles.headerText}>DEV MODE</Text>
      </View>

      <ScrollView style={styles.contentCard} contentContainerStyle={{ flexGrow: 1 }}>
        <AppInput
          label="Server"
          placeholder="192.168.1.1"
          value={server}
          onChangeText={setServer}
          keyboardType="numeric"
        />

        <AppInput
          label="Port"
          placeholder="8081"
          value={port}
          onChangeText={setPort}
          keyboardType="numeric"
        />

        <AppInput
          label="Terminal Code"
          placeholder="USM001"
          value={terminalCode}
          onChangeText={setTerminalCode}
          autoCapitalize="characters"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            testID="devConfigContinueButton"
            style={[styles.continueButton, loading && { opacity: 0.6 }]}
            onPress={handleContinue}
            activeOpacity={0.8}
            disabled={loading}
          >
            <Text style={styles.continueButtonText}>
              {loading ? 'Saving...' : 'Continue'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            testID="devConfigCancelButton"
            style={styles.cancelButton}
            onPress={onCancel}
            activeOpacity={0.6}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.statusContainer}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Offline  Please check connectivity</Text>
        </View>
        <Text style={styles.versionText}>V2.0.0.0</Text>
      </View>
    </View>
  );
};

export default DevConfigScreen;