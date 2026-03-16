import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brandMagenta, 
  },
  contentCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.large,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center',
  },
  uniSeal: {
    width: 150,
    height: 150,
    marginVertical: spacing.medium,
    resizeMode: 'contain',
  },
  dateText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  timeText: {
    fontSize: 38,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.large,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  menuButton: {
    backgroundColor: '#FFB800',
    width: '31%',
    aspectRatio: 1,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.small,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderColor: "#ff9900",
    borderWidth: 1,
  },
  buttonIcon: {
    width: 50,
    height: 50,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  buttonLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.text,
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
    backgroundColor: '#00B01B',
    marginRight: spacing.small,
  },
  statusText: {
    fontSize: 14,
    color: colors.text,
    marginRight: 5,
  },
  serverText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  versionText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});