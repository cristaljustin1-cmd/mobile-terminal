import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface, 
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.large,
    justifyContent: 'center', 
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.small,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.large,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.medium,
    width: '100%',
    height: 50,
    marginBottom: spacing.large,
  },
  icon: {
    marginRight: spacing.small,
    fontSize: 16,
  },
  lockIcon: {
    width: 20,    
    height: 20,  
    marginRight: spacing.small,
    resizeMode: 'contain',  
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  continueButton: {
    backgroundColor: colors.brandMagenta,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: spacing.medium,
  },
  continueButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    paddingVertical: 10,
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});