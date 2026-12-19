import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';

import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { SafeAreaView } from 'react-native-safe-area-context';

import { db } from '../firebase';
import { styles } from './ServiceBookingStyles';

const serviceTypes = [
  'Installation',
  'Repair',
  'Maintenance',
  'Filter Replacement',
];

export default function ServiceBookingScreen({ user, onBack }) {
  const [customerName, setCustomerName] = useState(
    user?.fullName || ''
  );
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('');
  const [serviceType, setServiceType] = useState('Installation');
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleBooking = async () => {
    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !preferredDate.trim()
    ) {
      Alert.alert('Missing Details', 'Please fill in all required fields.');
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Alert.alert('Invalid Phone', 'Enter a valid 10-digit phone number.');
      return;
    }

    setSubmitting(true);

    try {
      await addDoc(collection(db, 'serviceBookings'), {
        userId: user?.uid || user?.id || '',
        customerName: customerName.trim(),
        email: user?.email || '',
        phone: phone.trim(),
        address: address.trim(),
        serviceType,
        preferredDate: preferredDate.trim(),
        description: description.trim(),
        status: 'Pending',
        createdAt: serverTimestamp(),
      });

      Alert.alert(
        'Booking Submitted',
        'Your service request has been submitted successfully.',
        [{ text: 'OK', onPress: onBack }]
      );
    } catch (error) {
      console.log('Service booking error:', error);
      Alert.alert('Error', 'Unable to submit your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5FAFF" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back to Home</Text>
        </Pressable>

        <Text style={styles.heading}>Book a Service</Text>
        <Text style={styles.subtitle}>
          Schedule a service for your water purifier.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Customer Name *</Text>
          <TextInput
            style={styles.input}
            value={customerName}
            onChangeText={setCustomerName}
            placeholder="Enter your name"
          />

          <Text style={styles.label}>Phone Number *</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="10-digit mobile number"
            keyboardType="phone-pad"
            maxLength={10}
          />

          <Text style={styles.label}>Service Address *</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={address}
            onChangeText={setAddress}
            placeholder="Enter complete service address"
            multiline
          />

          <Text style={styles.label}>Service Type *</Text>
          <View style={styles.serviceOptions}>
            {serviceTypes.map((type) => (
              <Pressable
                key={type}
                onPress={() => setServiceType(type)}
                style={[
                  styles.serviceOption,
                  serviceType === type && styles.selectedOption,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    serviceType === type && styles.selectedOptionText,
                  ]}
                >
                  {type}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Preferred Date *</Text>
          <TextInput
            style={styles.input}
            value={preferredDate}
            onChangeText={setPreferredDate}
            placeholder="DD-MM-YYYY"
          />

          <Text style={styles.label}>Additional Details</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the issue, if any"
            multiline
          />

          <Pressable
            style={[
              styles.submitButton,
              submitting && styles.disabledButton,
            ]}
            onPress={handleBooking}
            disabled={submitting}
          >
            <Text style={styles.submitText}>
              {submitting ? 'Submitting...' : 'Submit Service Request'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}