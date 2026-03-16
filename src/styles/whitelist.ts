import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brandMagenta, 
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
  searchRow: {
    flexDirection: 'row',
    marginBottom: spacing.large,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.medium,
    height: 50, 
    marginRight: spacing.small,
    fontSize: 16,
    color: colors.text,
  },
  searchBtn: {
    backgroundColor: colors.brandMagenta,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 6,
    height: 50,
  },
  listArea: {
    flex: 1,
    backgroundColor: '#E9E9E9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.large,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.large,
  },
  loadAllText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  updateBtn: {
    backgroundColor: colors.brandMagenta,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  updateBtnText: {
    color: colors.surface,
    fontWeight: 'bold',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.xlarge,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.small,
    textAlign: 'center',
  },
  modalSub: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.large,
    textAlign: 'center',
    lineHeight: 20,
  },
  closeBtn: {
    backgroundColor: colors.brandMagenta,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  iconLg: {
    width: 100,
    height: 100,
    // marginBottom: spacing.medium,
    resizeMode: 'contain',
  }
});