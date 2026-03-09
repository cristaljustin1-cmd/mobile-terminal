import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

interface Props {
  title: string;
  onPress: () => void;
}

export const PrimaryButton = ({ title, onPress }: Props) => (
  <TouchableOpacity 
    style={btnStyles.button} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={btnStyles.text}>{title}</Text>
  </TouchableOpacity>
);

const btnStyles = StyleSheet.create({
  button: {
    backgroundColor: colors.brandMagenta,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  text: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});