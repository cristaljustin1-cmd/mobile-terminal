import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, Image, Alert } from 'react-native';
import { styles } from '../styles';
import { colors } from '../styles/theme';
import { database } from '../model/database';
import AccessCode from '../model/AccessCode';
import { Q } from '@nozbe/watermelondb';

interface DevModeScreenProps {
  onAuthenticated: () => void;
}

const DevModeScreen = ({ onAuthenticated }: DevModeScreenProps): React.JSX.Element => {
  const [accessCode, setAccessCode] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async (): Promise<void> => {
    if (!accessCode.trim()) {
      Alert.alert('Error', 'Please enter an access code.');
      return;
    }

    setLoading(true);
    try {
      const collection = database.get<AccessCode>('access_codes');
      const matches = await collection.query(
        Q.where('code', accessCode.trim())
      ).fetch();

      if (matches.length > 0) {
        onAuthenticated();
      } else {
        Alert.alert('Invalid Code', 'The access code you entered is incorrect.');
        console.log("The access code is invalid");
      }
    } catch (error) {
      console.error('Auth error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (): void => {
    setAccessCode('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Dev Mode</Text>
        <Text style={styles.subtitle}>Enter the access code to continue</Text>

        <View style={styles.inputContainer}>
          <Image
            source={require('../assets/lock_icon.png')}
            style={styles.lockIcon}
          />
          <TextInput
            testID="devModeAccessInput"
            style={styles.input}
            placeholder="Welcome2026!"
            placeholderTextColor={colors.textSecondary}
            value={accessCode}
            onChangeText={setAccessCode}
            autoCapitalize="none"
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          testID="devModeContinueButton"
          style={[styles.continueButton, loading && { opacity: 0.6 }]}
          onPress={handleContinue}
          activeOpacity={0.8}
          disabled={loading}
        >
          <Text style={styles.continueButtonText}>
            {loading ? 'Checking...' : 'Continue'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          testID="devModeCancelButton"
          style={styles.cancelButton}
          onPress={handleCancel}
          activeOpacity={0.6}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DevModeScreen;