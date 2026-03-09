import { StyleSheet } from 'react-native';
import { colors, spacing } from '../styles/theme';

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
  uniText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: spacing.small,
    letterSpacing: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.large,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.medium,
  },
  listContainer: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E9E9E9',
  },
  emptyArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xlarge,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    opacity: 1,
    marginBottom: spacing.medium,
  },
  emptyText: {
    color: '#000000',
    fontSize: 16,
  },
  recordCountBar: {
    backgroundColor: '#00C851', // Green bar from design
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  recordCountText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  logItem: {
    padding: spacing.medium,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    backgroundColor: 'white',
  },
  logText: {
    fontSize: 12,
    color: colors.text,
    marginBottom: 2,
  },
  uploadBtn: {
    backgroundColor: colors.brandMagenta,
    height: 50,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.large,
  },
  uploadBtnDisabled: {
    backgroundColor: '#C5849C', // Faded magenta for empty state
  },
  uploadBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSub: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  closeBtn: {
    backgroundColor: colors.brandMagenta,
    width: '100%',
    height: 45,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconLg: {
    width: 80,
    height: 80,
    marginBottom: 20,
    resizeMode: 'contain',
  }
});