
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';

import {
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../../firebase';
import { styles } from './DealerCartStyles';

export default function DealerCartScreen({
  user,
  cartItems,
  onBack,
  onUpdateQuantity,
  onRemoveItem,
  onOrderPlaced,
}) {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  const totalAmount = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add products before checkout.');
      return;
    }

    if (
      !address.trim() ||
      !city.trim() ||
      !state.trim() ||
      !pincode.trim()
    ) {
      Alert.alert(
        'Missing Details',
        'Please enter your complete delivery address.'
      );
      return;
    }

    if (!/^\d{6}$/.test(pincode.trim())) {
      Alert.alert('Invalid Pincode', 'Enter a valid 6-digit pincode.');
      return;
    }

    for (const item of cartItems) {
      if (item.quantity > Number(item.stock || 0)) {
        Alert.alert(
          'Insufficient Stock',
          `${item.name} has insufficient available stock.`
        );
        return;
      }
    }

    try {
      setPlacingOrder(true);

      const orderItems = cartItems.map((item) => ({
        productId: item.id,
        productName: item.name,
        category: item.category || '',
        price: Number(item.price),
        quantity: item.quantity,
        itemTotal: Number(item.price) * item.quantity,
      }));

      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        customerName: user.fullName || 'Dealer',
        phone: user.phone || '',
        role: 'Dealer',
        businessName: user.businessName || '',
        deliveryAddress: {
          address: address.trim(),
          city: city.trim(),
          state: state.trim(),
          pincode: pincode.trim(),
          country: 'India',
        },
        items: orderItems,
        subtotal: totalAmount,
        deliveryCharge: 0,
        totalAmount,
        paymentMethod: 'COD',
        paymentStatus: 'Pending',
        orderStatus: 'Placed',
        orderType: 'Dealer Bulk Order',
        createdAt: serverTimestamp(),
      });

      Alert.alert(
        'Order Placed Successfully',
        'Your bulk order has been submitted.',
        [
          {
            text: 'OK',
            onPress: onOrderPlaced,
          },
        ]
      );
    } catch (error) {
      console.log('Dealer order error:', error);

      Alert.alert(
        'Order Failed',
        'Unable to place your order. Please try again.'
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Dealer Cart</Text>

        <View style={{ width: 45 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>Your Wholesale Cart</Text>

        <Text style={styles.subtitle}>
          Review your selected products before placing your order.
        </Text>

        {cartItems.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptyText}>
              Browse wholesale products and add them here.
            </Text>

            <Pressable style={styles.shopButton} onPress={onBack}>
              <Text style={styles.shopButtonText}>Browse Products</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {cartItems.map((item) => (
              <View style={styles.productCard} key={item.id}>
                <Text style={styles.productName}>{item.name}</Text>

                <Text style={styles.productPrice}>
                  ₹{Number(item.price).toLocaleString('en-IN')} / unit
                </Text>

                <View style={styles.quantityRow}>
                  <View style={styles.quantityControls}>
                    <Pressable
                      style={styles.quantityButton}
                      onPress={() => {
                        if (item.quantity > 1) {
                          onUpdateQuantity(item.id, item.quantity - 1);
                        }
                      }}
                    >
                      <Text style={styles.quantityButtonText}>−</Text>
                    </Pressable>

                    <Text style={styles.quantityValue}>
                      {item.quantity}
                    </Text>

                    <Pressable
                      style={styles.quantityButton}
                      onPress={() => {
                        if (item.quantity < Number(item.stock || 0)) {
                          onUpdateQuantity(item.id, item.quantity + 1);
                        } else {
                          Alert.alert(
                            'Stock Limit',
                            'You cannot add more than available stock.'
                          );
                        }
                      }}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </Pressable>
                  </View>

                  <Text style={styles.itemTotal}>
                    ₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}
                  </Text>
                </View>

                <Pressable onPress={() => onRemoveItem(item.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            ))}

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Order Summary</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Products</Text>
                <Text style={styles.summaryValue}>{cartItems.length}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Quantity</Text>
                <Text style={styles.summaryValue}>
                  {cartItems.reduce((total, item) => total + item.quantity, 0)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Grand Total</Text>
                <Text style={styles.totalAmount}>
                  ₹{totalAmount.toLocaleString('en-IN')}
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Delivery Details</Text>

            <Text style={styles.label}>Delivery Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter street, area and building"
              value={address}
              onChangeText={setAddress}
              multiline
            />

            <Text style={styles.label}>City</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter city"
              value={city}
              onChangeText={setCity}
            />

            <Text style={styles.label}>State</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter state"
              value={state}
              onChangeText={setState}
            />

            <Text style={styles.label}>Pincode</Text>
            <TextInput
              style={styles.input}
              placeholder="6-digit pincode"
              value={pincode}
              onChangeText={setPincode}
              keyboardType="number-pad"
              maxLength={6}
            />

            <Pressable
              style={[
                styles.placeOrderButton,
                placingOrder && styles.disabledButton,
              ]}
              onPress={handlePlaceOrder}
              disabled={placingOrder}
            >
              <Text style={styles.placeOrderText}>
                {placingOrder ? 'Placing Order...' : 'Place Bulk Order'}
              </Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
