
import { useState } from 'react';
import { db } from '../firebase';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';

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

// Replace this after deploying your backend on Render
const API_URL = 'https://califncowaterapp-52wb.onrender.com';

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
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const saveOrder = async (method, paymentStatus, paymentLinkId = null) => {
    const orderItems = cartItems.map((item) => ({
      productId: item.id,
      productName: item.name,
      category: item.category,
      price: item.price,
      quantity: item.quantity,
      itemTotal: item.price * item.quantity,
    }));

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
      subtotal,
      deliveryCharge: 0,
      totalAmount: subtotal,

      paymentMethod: method,
      paymentStatus,
      paymentLinkId,
      orderStatus: 'Placed',
      createdAt: serverTimestamp(),
    };

    const orderRef = await addDoc(
      collection(db, 'orders'),
      orderData
    );

    Alert.alert(
      'Order Placed Successfully!',
      `Your order ID is:\n${orderRef.id}`,
      [{ text: 'OK', onPress: onOrderPlaced }]
    );
  };

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add products before placing your order.');
      return;
    }

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !state.trim() ||
      !pincode.trim()
    ) {
      Alert.alert('Missing Details', 'Please fill in all delivery address fields.');
      return;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      Alert.alert('Invalid Phone Number', 'Enter a valid 10-digit phone number.');
      return;
    }

    if (!/^\d{6}$/.test(pincode.trim())) {
      Alert.alert('Invalid PIN Code', 'Enter a valid 6-digit PIN code.');
      return;
    }

    if (!user?.uid) {
      Alert.alert('Error', 'Please log in again.');
      return;
    }

    if (isPlacingOrder) return;

    try {
      setIsPlacingOrder(true);

      // Cash on Delivery
      if (paymentMethod === 'COD') {
        await saveOrder('COD', 'Pending');
        return;
      }

      // Create Razorpay payment link through backend
      const createResponse = await fetch(
        `${API_URL}/create-payment-link`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: Math.round(subtotal * 100),
            name: fullName.trim(),
            phone: phone.trim(),
            email: user.email || '',
          }),
        }
      );

      const paymentData = await createResponse.json();

      if (!createResponse.ok) {
        throw new Error(paymentData.error || 'Unable to start payment.');
      }

      // Open Razorpay hosted checkout
      await WebBrowser.openBrowserAsync(paymentData.paymentUrl);

      // Check payment status from secure backend
      let paymentSuccessful = false;

      for (let attempt = 0; attempt < 15; attempt++) {
        await wait(2000);

        const verifyResponse = await fetch(
          `${API_URL}/verify-payment/${paymentData.paymentLinkId}`
        );

        const verifyData = await verifyResponse.json();

        if (!verifyResponse.ok) {
          throw new Error(verifyData.error || 'Payment verification failed.');
        }

        if (verifyData.paid) {
          paymentSuccessful = true;
          break;
        }

        if (
          ['cancelled', 'expired'].includes(verifyData.status)
        ) {
          break;
        }
      }

      if (!paymentSuccessful) {
        Alert.alert(
          'Payment Not Confirmed',
          'Your payment was not confirmed. If you completed payment, check its status before trying again.'
        );
        return;
      }

      // Save order only after backend confirms payment
      await saveOrder(
        'Razorpay',
        'Paid',
        paymentData.paymentLinkId
      );

    } catch (error) {
      console.log('Checkout Error:', error);
      Alert.alert(
        'Checkout Error',
        error.message || 'Unable to complete checkout.'
      );
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Delivery Address</Text>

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

        <Text style={styles.sectionTitle}>Payment Method</Text>

        <Pressable
          onPress={() => setPaymentMethod('COD')}
          style={[
            styles.paymentCard,
            {
              borderWidth: 1,
              borderColor: paymentMethod === 'COD' ? '#0284c7' : '#e2e8f0',
              marginBottom: 10,
            },
          ]}
        >
          <Text style={styles.paymentIcon}>💵</Text>
          <View style={styles.paymentInfo}>
            <Text style={styles.paymentTitle}>Cash on Delivery</Text>
            <Text style={styles.paymentDescription}>Pay when your order arrives.</Text>
          </View>
          <Text style={styles.selectedText}>
            {paymentMethod === 'COD' ? '✓' : '○'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setPaymentMethod('Razorpay')}
          style={[
            styles.paymentCard,
            {
              borderWidth: 1,
              borderColor: paymentMethod === 'Razorpay' ? '#0284c7' : '#e2e8f0',
            },
          ]}
        >
          <Text style={styles.paymentIcon}>💳</Text>
          <View style={styles.paymentInfo}>
            <Text style={styles.paymentTitle}>Pay Online</Text>
            <Text style={styles.paymentDescription}>
              UPI, cards and net banking · Test Mode
            </Text>
          </View>
          <Text style={styles.selectedText}>
            {paymentMethod === 'Razorpay' ? '✓' : '○'}
          </Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Order Summary</Text>

        <View style={styles.summaryCard}>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.summaryRow}>
              <Text style={styles.productName}>
                {item.name} × {item.quantity}
              </Text>
              <Text style={styles.productPrice}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </Text>
            </View>
          ))}

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery</Text>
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
              ? 'Please wait...'
              : paymentMethod === 'COD'
                ? `Place Order · ₹${subtotal.toLocaleString('en-IN')}`
                : `Pay ₹${subtotal.toLocaleString('en-IN')}`}
          </Text>
        </Pressable>

        <Text style={styles.footerText}>
          Your order will be confirmed after payment verification.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
