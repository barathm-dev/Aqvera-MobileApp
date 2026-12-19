
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },

  header: {
    height: 60,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#E5EAF0',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  backText: {
    fontSize: 27,
    color: '#0877C9',
    fontWeight: '600',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17324D',
  },

  headerSpacer: {
    width: 40,
  },

  content: {
    padding: 18,
    paddingBottom: 35,
  },

  introCard: {
    backgroundColor: '#E7F3FC',
    padding: 18,
    borderRadius: 14,
    marginBottom: 24,
  },

  heading: {
    fontSize: 21,
    fontWeight: '800',
    color: '#17324D',
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 13,
    color: '#60758A',
    lineHeight: 20,
  },

  sectionHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#17324D',
    marginBottom: 14,
  },

  centerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 45,
  },

  messageText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 12,
  },

  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 28,
    alignItems: 'center',
    marginTop: 10,
  },

  emptyIcon: {
    fontSize: 42,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17324D',
    marginBottom: 8,
  },

  emptyDescription: {
    fontSize: 13,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 20,
  },

  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E7EDF3',
    elevation: 2,
  },

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderIdContainer: {
    flex: 1,
    marginRight: 8,
  },

  orderLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8998A8',
    marginBottom: 5,
  },

  orderId: {
    fontSize: 12,
    fontWeight: '700',
    color: '#17324D',
  },

  statusBadge: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  placedBadge: {
    backgroundColor: '#E8F1FF',
  },

  processingBadge: {
    backgroundColor: '#FFF2D9',
  },

  shippedBadge: {
    backgroundColor: '#E8E5FF',
  },

  deliveredBadge: {
    backgroundColor: '#E2F7EB',
  },

  cancelledBadge: {
    backgroundColor: '#FCE8E8',
  },

  orderDate: {
    fontSize: 12,
    color: '#7A8998',
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: '#EDF1F5',
    marginVertical: 14,
  },

  itemsHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#17324D',
    marginBottom: 10,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  itemDetails: {
    flex: 1,
    marginRight: 10,
  },

  itemName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#263B50',
  },

  itemQuantity: {
    fontSize: 11,
    color: '#8998A8',
    marginTop: 4,
  },

  itemPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#263B50',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#53677B',
  },

  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0877C9',
  },

  paymentMethod: {
    fontSize: 11,
    color: '#7A8998',
    marginTop: 10,
  },

  viewDetails: {
    color: '#0877C9',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: 16,
  },
});
