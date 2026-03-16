import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

const AppHeader = () => {
  return (
    <View style={styles.header}>
      <Image source={require('../assets/mycampus_logo.png')} style={styles.logoHeader} />
      <Text style={styles.uniText}>UNIVERSITY OF SOUTHERN MINDANAO</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 137,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.brandMagenta,
  },
  logoHeader: {
    width: 210,
    height: 47,
    marginTop: 30,
  },
  uniText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
    textAlign: 'center',
  },
});

export default AppHeader;