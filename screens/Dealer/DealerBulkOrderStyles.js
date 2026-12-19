
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  header: {
    height: 58,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF2',
  },
  backText: {
    color: '#0879C9',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#1C2B3A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartButton: {
    backgroundColor: '#0879C9',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
    paddingBottom: 35,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#718096',
  },
  introCard: {
    backgroundColor: '#0879C9',
    padding: 20,
    borderRadius: 14,
    marginBottom: 22,
  },
  introTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  introText: {
    color: '#E4F3FF',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
  sectionTitle: {
    color: '#1C2B3A',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 13,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
  },
  productInfo: {
    flex: 1,
    paddingRight: 8,
  },
  productName: {
    color: '#243447',
    fontSize: 15,
    fontWeight: 'bold',
  },
  category: {
    color: '#718096',
    fontSize: 12,
    marginTop: 4,
  },
  price: {
    color: '#0879C9',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  priceUnit: {
    color: '#718096',
    fontSize: 11,
    fontWeight: 'normal',
  },
  stock: {
    color: '#718096',
    fontSize: 11,
    marginTop: 5,
  },
  quantityContainer: {
    alignItems: 'center',
    width: 85,
  },
  quantityLabel: {
    fontSize: 11,
    color: '#718096',
    marginBottom: 6,
  },
  quantityInput: {
    width: 70,
    height: 38,
    backgroundColor: '#F3F7FA',
    borderWidth: 1,
    borderColor: '#D7E1EA',
    borderRadius: 8,
    textAlign: 'center',
    color: '#243447',
    fontSize: 15,
  },
  addButton: {
    width: 70,
    backgroundColor: '#0879C9',
    paddingVertical: 8,
    borderRadius: 7,
    alignItems: 'center',
    marginTop: 7,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyText: {
    textAlign: 'center',
    color: '#718096',
    padding: 25,
  },
});
