
import { StyleSheet } from 'react-native';

export const productDetailsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backText: {
    fontSize: 24,
    color: '#1E293B',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginLeft: 15,
  },

  imageContainer: {
    height: 260,
    marginHorizontal: 20,
    backgroundColor: '#F1F5F9',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  productIcon: {
    fontSize: 90,
  },

  imageLabel: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 12,
  },

  detailsContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  category: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
    marginBottom: 8,
  },

  productName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 23,
  },

  price: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1D4ED8',
    marginTop: 20,
  },

  stock: {
    fontSize: 14,
    color: '#16A34A',
    marginTop: 8,
  },

  quantitySection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  quantityLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },

  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
  },

  quantityButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quantityButtonText: {
    fontSize: 22,
    color: '#1D4ED8',
    fontWeight: '600',
  },

  quantityValue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
    minWidth: 35,
    textAlign: 'center',
  },

  addToCartButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },

  disabledButton: {
    backgroundColor: '#94A3B8',
  },

  addToCartText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
