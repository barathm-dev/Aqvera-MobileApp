
import { StyleSheet } from 'react-native';

export const cartStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: '#FFFFFF',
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginLeft: 15,
  },

  itemCount: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 'auto',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 30,
  },

  cartCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 15,
    elevation: 2,
  },

  productImage: {
    width: 85,
    height: 95,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  productEmoji: {
    fontSize: 38,
  },

  productInfo: {
    flex: 1,
    marginLeft: 13,
    justifyContent: 'center',
  },

  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 7,
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },

  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quantityButtonText: {
    fontSize: 19,
    color: '#2563EB',
  },

  quantityValue: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  removeButton: {
    marginLeft: 'auto',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  removeText: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '600',
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginTop: 10,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 18,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },

  summaryValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  totalValue: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  checkoutButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },

  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  emptyIcon: {
    fontSize: 65,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  emptyDescription: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },

  continueButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 25,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 22,
  },

  continueButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
