
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  Pressable,
  ScrollView,
} from 'react-native';

import { orderDetailsStyles as styles } from './OrderDetailsStyles';

export default function OrderDetailsScreen({ order, onBack }) {
  const formatAmount = (amount) => {
    return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) {
      return 'Date unavailable';
    }

    const date = timestamp.toDate
      ? timestamp.toDate()
      : new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
      return 'Date unavailable';
    }

    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const address = order.deliveryAddress || {};

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Order Details</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Order Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Order Information</Text>

          <Text style={styles.label}>Order ID</Text>
          <Text style={styles.value}>{order.id}</Text>

          <Text style={styles.label}>Order Date</Text>
          <Text style={styles.value}>
            {formatDate(order.createdAt)}
          </Text>

          <View style={styles.statusContainer}>
            <Text style={styles.label}>Order Status</Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {order.orderStatus || 'Placed'}
              </Text>
            </View>
          </View>
        </View>

        {/* Products */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Purchased Products</Text>

          {(order.items || []).map((item, index) => (
            <View
              key={`${order.id}-${index}`}
              style={styles.productRow}
            >
              <View style={styles.productDetails}>
                <Text style={styles.productName}>
                  {item.productName || 'Product'}
                </Text>

                <Text style={styles.productCategory}>
                  {item.category || 'Product'}
                </Text>

                <Text style={styles.productQuantity}>
                  Quantity: {item.quantity || 0}
                </Text>

                <Text style={styles.unitPrice}>
                  Unit price: {formatAmount(item.price)}
                </Text>
              </View>

              <Text style={styles.productTotal}>
                {formatAmount(
                  item.itemTotal ??
                  (item.price || 0) * (item.quantity || 0)
                )}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Subtotal</Text>
            <Text style={styles.amountValue}>
              {formatAmount(order.subtotal)}
            </Text>
          </View>

          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Delivery Charge</Text>
            <Text style={styles.amountValue}>
              {formatAmount(order.deliveryCharge)}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.amountRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>
              {formatAmount(order.totalAmount)}
            </Text>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>

          <Text style={styles.customerName}>
            {order.customerName || 'Customer'}
          </Text>

          <Text style={styles.addressText}>
            {address.address || 'Address unavailable'}
          </Text>

          <Text style={styles.addressText}>
            {[address.city, address.state, address.pincode]
              .filter(Boolean)
              .join(', ')}
          </Text>

          <Text style={styles.addressText}>
            {address.country || 'India'}
          </Text>

          <Text style={styles.phoneText}>
            Phone: {order.phone || 'Not available'}
          </Text>
        </View>

        {/* Payment Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Information</Text>

          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Payment Method</Text>
            <Text style={styles.amountValue}>
              {order.paymentMethod === 'COD'
                ? 'Cash on Delivery'
                : order.paymentMethod || 'Not specified'}
            </Text>
          </View>

          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Payment Status</Text>
            <Text style={styles.amountValue}>
              {order.paymentStatus || 'Pending'}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
