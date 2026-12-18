
import { StyleSheet } from 'react-native';

export const checkoutStyles = StyleSheet.create({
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
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  backText: {
    fontSize: 34,
    color: '#123B63',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#123B63',
  },

  headerSpace: {
    width: 40,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 35,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#123B63',
    marginBottom: 12,
    marginTop: 10,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    backgroundColor: '#F5F8FC',
    borderWidth: 1,
    borderColor: '#DCE6F0',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: '#123B63',
  },

  addressInput: {
    height: 85,
  },

  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#1677C8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },

  paymentIcon: {
    fontSize: 27,
    marginRight: 12,
  },

  paymentInfo: {
    flex: 1,
  },

  paymentTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#123B63',
  },

  paymentDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },

  selectedText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1677C8',
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  productName: {
    flex: 1,
    fontSize: 13,
    color: '#475569',
    marginRight: 10,
  },

  productPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#123B63',
  },

  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },

  freeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#16834A',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 8,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#123B63',
  },

  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1677C8',
  },

  placeOrderButton: {
    backgroundColor: '#1677C8',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  placeOrderText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#64748B',
    marginTop: 14,
  },
});
