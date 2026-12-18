
import { StyleSheet } from 'react-native';

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 25,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  logo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0877C9',
    letterSpacing: 2,
  },
  headerButton: {
    backgroundColor: '#E5F3FF',
    padding: 11,
    borderRadius: 12,
  },
  greetingLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 1,
  },
  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#12304A',
    marginTop: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#DCE7F0',
    marginBottom: 27,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 14,
    color: '#12304A',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#12304A',
  },
  seeAll: {
    fontSize: 13,
    color: '#0877C9',
    fontWeight: '600',
  },
  categoryScroll: {
    marginBottom: 28,
  },
  categoryItem: {
    alignItems: 'center',
    width: 76,
    marginRight: 10,
  },
  categoryIconContainer: {
    width: 58,
    height: 58,
    backgroundColor: '#E5F3FF',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryIcon: {
    fontSize: 25,
  },
  categoryName: {
    fontSize: 11,
    color: '#475569',
    textAlign: 'center',
  },
  banner: {
    backgroundColor: '#0877C9',
    borderRadius: 18,
    padding: 20,
    marginBottom: 28,
    overflow: 'hidden',
  },
  bannerTag: {
    color: '#D8EEFF',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    maxWidth: '85%',
  },
  bannerDescription: {
    color: '#E5F3FF',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
    maxWidth: '90%',
  },
  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 9,
    alignSelf: 'flex-start',
    marginTop: 16,
  },
  bannerButtonText: {
    color: '#0877C9',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productScroll: {
    paddingBottom: 12,
  },
  productCard: {
    width: 175,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginRight: 13,
    borderWidth: 1,
    borderColor: '#E5EDF4',
  },
  productImage: {
    height: 115,
    backgroundColor: '#F0F7FC',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  productEmoji: {
    fontSize: 55,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#12304A',
  },
  productDescription: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0877C9',
    marginTop: 10,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 13,
    paddingVertical: 15,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: '#E5EDF4',
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navIcon: {
    fontSize: 20,
  },
  navLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
  },
  activeNavLabel: {
    color: '#0877C9',
    fontWeight: 'bold',
  },
});
