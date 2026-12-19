
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

import {
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';

import { db } from '../../firebase';
import { styles } from './DealerOrdersStyles';
import OrderDetailsScreen from '../OrderDetailsScreen';

export default function DealerOrdersScreen({ user, onBack }) {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!user?.uid) {
      setIsLoading(false);
      return;
    }

    const ordersQuery = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        const orderList = snapshot.docs
          .map((document) => ({
            id: document.id,
            ...document.data(),
          }))
          .filter((order) => order.role === 'Dealer');

        orderList.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0;
          const dateB = b.createdAt?.toMillis?.() || 0;

          return dateB - dateA;
        });

        setOrders(orderList);
        setIsLoading(false);
      },
      (error) => {
        console.log('Dealer Orders Error:', error);

        setIsLoading(false);

        Alert.alert(
          'Unable to Load Orders',
          'Please check your internet connection and try again.'
        );
      }
    );

    return unsubscribe;
  }, [user?.uid]);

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

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatAmount = (amount) => {
    return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':
        return styles.deliveredBadge;

      case 'Cancelled':
        return styles.cancelledBadge;

      case 'Shipped':
        return styles.shippedBadge;

      case 'Processing':
        return styles.processingBadge;

      default:
        return styles.placedBadge;
    }
  };

  if (selectedOrder) {
    return (
      <OrderDetailsScreen
        order={selectedOrder}
        onBack={() => setSelectedOrder(null)}
      />
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <Text style={styles.headerTitle}>My Orders</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <Text style={styles.heading}>Dealer Order History</Text>

          <Text style={styles.subtitle}>
            Track your wholesale orders and delivery status.
          </Text>
        </View>

        <Text style={styles.sectionHeading}>
          Your Orders ({orders.length})
        </Text>

        {isLoading && (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#0877C9" />

            <Text style={styles.messageText}>
              Loading your orders...
            </Text>
          </View>
        )}

        {!isLoading && orders.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>

            <Text style={styles.emptyTitle}>
              No Dealer Orders Yet
            </Text>

            <Text style={styles.emptyDescription}>
              Your wholesale orders will appear here after
              you place your first bulk order.
            </Text>
          </View>
        )}

        {!isLoading && orders.map((order) => (
          <Pressable
            key={order.id}
            style={styles.orderCard}
            onPress={() => setSelectedOrder(order)}
          >
            <View style={styles.orderHeader}>
              <View style={styles.orderIdContainer}>
                <Text style={styles.orderLabel}>ORDER ID</Text>

                <Text style={styles.orderId} numberOfLines={1}>
                  {order.id}
                </Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  getStatusStyle(order.orderStatus),
                ]}
              >
                <Text style={styles.statusText}>
                  {order.orderStatus || 'Placed'}
                </Text>
              </View>
            </View>

            <Text style={styles.orderDate}>
              Ordered on {formatDate(order.createdAt)}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.itemsHeading}>
              Products ({(order.items || []).length})
            </Text>

            {(order.items || []).map((item, index) => (
              <View
                key={`${order.id}-${index}`}
                style={styles.itemRow}
              >
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>
                    {item.productName || 'Product'}
                  </Text>

                  <Text style={styles.itemQuantity}>
                    Quantity: {item.quantity || 0}
                  </Text>
                </View>

                <Text style={styles.itemPrice}>
                  {formatAmount(
                    item.itemTotal ??
                    (item.price || 0) * (item.quantity || 0)
                  )}
                </Text>
              </View>
            ))}

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>

              <Text style={styles.totalAmount}>
                {formatAmount(order.totalAmount)}
              </Text>
            </View>

            <Text style={styles.paymentMethod}>
              Payment: {
                order.paymentMethod === 'COD'
                  ? 'Cash on Delivery'
                  : order.paymentMethod || 'Not specified'
              }
            </Text>

            <Text style={styles.viewDetails}>
              VIEW ORDER DETAILS →
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
