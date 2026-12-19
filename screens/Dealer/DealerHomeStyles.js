
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#0879C9',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 13,
    color: '#718096',
    marginTop: 3,
  },
  logoutButton: {
    backgroundColor: '#E7F1FA',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9,
  },
  logoutText: {
    color: '#0879C9',
    fontWeight: '600',
  },
  welcomeCard: {
    backgroundColor: '#0879C9',
    borderRadius: 18,
    padding: 22,
    marginBottom: 28,
  },
  welcomeLabel: {
    color: '#DCEEFF',
    fontSize: 14,
  },
  welcomeName: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 5,
  },
  businessName: {
    color: '#E4F3FF',
    fontSize: 14,
    marginTop: 5,
  },
  approvedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DDF7E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 15,
  },
  approvedText: {
    color: '#167344',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C2B3A',
    marginBottom: 14,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    marginBottom: 14,
    elevation: 2,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EAF4FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  actionTextContainer: {
    flex: 1,
    marginLeft: 14,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#243447',
  },
  actionDescription: {
    fontSize: 12,
    color: '#718096',
    marginTop: 5,
    lineHeight: 18,
  },
  arrow: {
    fontSize: 27,
    color: '#0879C9',
    marginLeft: 8,
  },
  infoCard: {
    backgroundColor: '#EAF4FC',
    borderRadius: 14,
    padding: 18,
    marginTop: 12,
  },
  infoTitle: {
    color: '#0879C9',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 7,
  },
  infoText: {
    color: '#536779',
    fontSize: 13,
    lineHeight: 20,
  },
});
