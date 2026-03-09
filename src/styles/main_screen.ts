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
  logoHeader: {
    width: 200, 
    height: 40,
    marginTop: 10,
    resizeMode: 'contain',
  },
  universityText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: spacing.small,
    letterSpacing: 1,
    textAlign: 'center',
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
    width: 100,
    height: 100,
    marginVertical: spacing.medium,
    resizeMode: 'contain',
  },
  dateText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  timeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.large,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: spacing.medium,
  },
  menuButton: {
    backgroundColor: '#FFB800',
    width: '30%',
    aspectRatio: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.small,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonIcon: {
    width: 35,
    height: 35,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  buttonLabel: {
    fontSize: 10,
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
    backgroundColor: '#4CD964',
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
});