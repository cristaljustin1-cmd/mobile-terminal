import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brandMagenta, 
  },
  header: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.brandMagenta,
  },
  logo: {
    width: 200,
    height: 40,
    marginTop: 10,
    resizeMode: 'contain',
  },
  headerText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: spacing.small,
    letterSpacing: 1,
  },
  contentCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.large,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  inputGroup: {
    marginBottom: spacing.medium,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.small,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.medium,
    height: 50,
    fontSize: 16,
    color: colors.text,
  },
  buttonContainer: {
    marginTop: spacing.large,
    alignItems: 'center',
  },
  footer: {
    height: 50,
    backgroundColor: '#F2F2F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.medium,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B6B', 
    marginRight: spacing.small,
  },
  statusText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  versionText: {
    fontSize: 12,
    color: colors.textSecondary,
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