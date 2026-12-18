
import { StyleSheet } from 'react-native';

export const ordersStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5EDF5',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  backText: {
    fontSize: 30,
    color: '#0877C9',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#17324D',
  },

  headerSpacer: {
    width: 40,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 35,
  },

  heading: {
    fontSize: 25,
    fontWeight: '800',
    color: '#17324D',
  },

  subtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 6,
    marginBottom: 22,
  },

  centerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },

  messageText: {
    marginTop: 14,
    color: '#718096',
    fontSize: 14,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 16,
    marginTop: 15,
  },

  emptyIcon: {
    fontSize: 48,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#17324D',
  },

  emptyDescription: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
  },

  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5EDF5',
  },

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
  },

  orderId: {
    fontSize: 13,
    fontWeight: '700',
    color: '#17324D',
    marginTop: 5,
  },

  statusBadge: {
    backgroundColor: '#E7F5ED',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#238653',
  },

  orderDate: {
    fontSize: 12,
    color: '#718096',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#E9EFF5',
    marginVertical: 15,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#17324D',
    marginBottom: 12,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  itemDetails: {
    flex: 1,
    paddingRight: 10,
  },

  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },

  itemQuantity: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },

  itemPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },

  totalAmount: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0877C9',
  },

  paymentMethod: {
    fontSize: 12,
    color: '#718096',
    marginTop: 12,
  },
});
