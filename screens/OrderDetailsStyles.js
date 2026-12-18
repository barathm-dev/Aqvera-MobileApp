
import { StyleSheet } from 'react-native';

export const orderDetailsStyles = StyleSheet.create({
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
    padding: 18,
    paddingBottom: 35,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5EDF5',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#17324D',
    marginBottom: 17,
  },

  label: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 5,
  },

  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 15,
  },

  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusBadge: {
    backgroundColor: '#E7F5ED',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  statusText: {
    color: '#238653',
    fontSize: 12,
    fontWeight: '700',
  },

  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 17,
  },

  productDetails: {
    flex: 1,
    paddingRight: 10,
  },

  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },

  productCategory: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 4,
  },

  productQuantity: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 7,
  },

  unitPrice: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },

  productTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#17324D',
  },

  divider: {
    height: 1,
    backgroundColor: '#E9EFF5',
    marginVertical: 14,
  },

  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 7,
  },

  amountLabel: {
    fontSize: 13,
    color: '#64748B',
    flex: 1,
  },

  amountValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'right',
  },

  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#17324D',
  },

  totalValue: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0877C9',
  },

  customerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },

  addressText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 21,
  },

  phoneText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginTop: 12,
  },
});
