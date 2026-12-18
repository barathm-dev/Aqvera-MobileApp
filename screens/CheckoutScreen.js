
import { useState } from 'react';
import { db } from '../firebase';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';

import { checkoutStyles as styles } from './CheckoutStyles';

export default function CheckoutScreen({
  user,
  cartItems,
  onBack,
  onOrderPlaced,
}) {
  const [fullName, setFullName] = useState(user.fullName || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  
const handlePlaceOrder = async () => {
  // 1. Check whether the cart contains products
  if (cartItems.length === 0) {
    Alert.alert('Empty Cart', 'Please add products before placing an order.');
    return;
  }

  // 2. Validate delivery details
  if (
    !fullName.trim() ||
    !phone.trim() ||
    !address.trim() ||
    !city.trim() ||
    !state.trim() ||
    !pincode.trim()
  ) {
    Alert.alert(
      'Missing Details',
      'Please fill in all delivery address fields.'
    );
    return;
  }

  // 3. Validate phone number
  if (!/^\d{10}$/.test(phone.trim())) {
    Alert.alert(
      'Invalid Phone Number',
      'Please enter a valid 10-digit phone number.'
    );
    return;
  }

  // 4. Validate PIN code
  if (!/^\d{6}$/.test(pincode.trim())) {
    Alert.alert(
      'Invalid PIN Code',
      'Please enter a valid 6-digit PIN code.'
    );
    return;
  }

  // 5. Check customer authentication
  if (!user?.uid) {
    Alert.alert('Error', 'Customer information is missing. Please log in again.');
    return;
  }

  // 6. Prevent duplicate submissions
  if (isPlacingOrder) {
    return;
  }

  try {
    setIsPlacingOrder(true);

    // 7. Calculate the order total
    const deliveryCharge = 0;

    const totalAmount = subtotal + deliveryCharge;

    // 8. Prepare product details
    const orderItems = cartItems.map((item) => ({
      productId: item.id,
      productName: item.name,
      category: item.category,
      price: item.price,
      quantity: item.quantity,
      itemTotal: item.price * item.quantity,
    }));

    // 9. Prepare the order document
    const orderData = {
      userId: user.uid,

      customerName: fullName.trim(),
      phone: phone.trim(),

      deliveryAddress: {
        address: address.trim(),
        city: city.trim(),
        state: state.trim(),
        pincode: pincode.trim(),
        country: 'India',
      },

      items: orderItems,

      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      totalAmount: totalAmount,

      paymentMethod: 'COD',
      paymentStatus: 'Pending',
      orderStatus: 'Placed',

      createdAt: serverTimestamp(),
    };

    // 10. Save the order in Firestore
    const orderRef = await addDoc(
      collection(db, 'orders'),
      orderData
    );

    // 11. Show confirmation after successful saving
    Alert.alert(
      'Order Placed Successfully!',
      `Your order ID is:\n${orderRef.id}`,
      [
        {
          text: 'OK',
          onPress: () => {
            onOrderPlaced();
          },
        },
      ]
    );

  } catch (error) {
    console.log('Order Error:', error.code, error.message);

    Alert.alert(
      'Order Failed',
      'Unable to place your order. Please check your internet connection and try again.'
    );

  } finally {
    setIsPlacingOrder(false);
  }
};


  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>
          Checkout
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>
          Delivery Address
        </Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            maxLength={10}
          />

          <Text style={styles.label}>House / Street Address</Text>
          <TextInput
            style={[styles.input, styles.addressInput]}
            placeholder="Enter your complete address"
            value={address}
            onChangeText={setAddress}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your city"
            value={city}
            onChangeText={setCity}
          />

          <Text style={styles.label}>State</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your state"
            value={state}
            onChangeText={setState}
          />

          <Text style={styles.label}>PIN Code</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 6-digit PIN code"
            value={pincode}
            onChangeText={setPincode}
            keyboardType="number-pad"
            maxLength={6}
          />
        </View>

        <Text style={styles.sectionTitle}>
          Payment Method
        </Text>

        <View style={styles.paymentCard}>
          <Text style={styles.paymentIcon}>💵</Text>

          <View style={styles.paymentInfo}>
            <Text style={styles.paymentTitle}>
              Cash on Delivery
            </Text>
            <Text style={styles.paymentDescription}>
              Pay when your order arrives.
            </Text>
          </View>

          <Text style={styles.selectedText}>✓</Text>
        </View>

        <Text style={styles.sectionTitle}>
          Order Summary
        </Text>

        <View style={styles.summaryCard}>
          {cartItems.map((item) => (
            <View
              key={item.id}
              style={styles.summaryRow}
            >
              <Text style={styles.productName}>
                {item.name} × {item.quantity}
              </Text>

              <Text style={styles.productPrice}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </Text>
            </View>
          ))}

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Delivery
            </Text>
            <Text style={styles.freeText}>Free</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>
              ₹{subtotal.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>

       <Pressable
            style={styles.placeOrderButton}
            onPress={handlePlaceOrder}
            disabled={isPlacingOrder}
            >
            <Text style={styles.placeOrderText}>
                {isPlacingOrder
                ? 'Placing Order...'
                : `Place Order · ₹${subtotal.toLocaleString('en-IN')}`}
            </Text>
        </Pressable>

        <Text style={styles.footerText}>
          Your order details will be confirmed before processing.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
