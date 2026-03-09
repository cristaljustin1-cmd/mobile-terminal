import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { styles } from '../styles/devconfig';

interface Props extends TextInputProps {
  label: string;
}

export const AppInput = ({ label, ...props }: Props) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput style={styles.input} {...props} />
  </View>
);