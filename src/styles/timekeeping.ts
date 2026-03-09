import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.brandMagenta },
  header: { height: 120, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 200, height: 40, resizeMode: 'contain', marginTop: 10, },
  uniText: { color: colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: spacing.small,
    letterSpacing: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center',
    padding: spacing.large,
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: spacing.medium },
  timeCard: {
    backgroundColor: colors.brandMagenta,
    width: '100%',
    borderRadius: 15,
    padding: spacing.medium,
    alignItems: 'center',
    marginBottom: spacing.large,
  },
  dateText: { color: 'white', fontSize: 12, opacity: 0.8 },
  timeText: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  
  // Reader Area
  readerArea: {
    flex: 1,
    width: '100%',
    backgroundColor: '#A0A0A0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.large,
  },
  readerIcon: { width: 80, height: 80, marginBottom: 20, tintColor: 'white' },
  readerText: { color: 'white', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  profileImg: { width: 140, height: 140, borderRadius: 10, marginBottom: 10, borderColor: '#000000',},
  userName: { fontSize: 18, fontWeight: 'bold' },
  userId: { fontSize: 14, color: colors.textSecondary },
  imageContainer: {
    borderWidth: 1,      
    borderRadius: 12,   
    padding: 20,           
    marginBottom: 15,
    backgroundColor: 'white',
    elevation: 3,
    shadowColor: '#aa8181',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  // Dynamic Status Footer
  statusFooter: {
    width: '115%', // Slightly wider to bleed to edges
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
  },
  statusText: { color: 'white', fontSize: 20, fontWeight: 'bold', letterSpacing: 1 }
});