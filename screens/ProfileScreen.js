
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  Pressable,
  ScrollView,
} from 'react-native';

import { profileStyles as styles } from './ProfileStyles';

export default function ProfileScreen({
  user,
  onBack,
  onLogout,
}) {
  const fullName = user?.fullName || 'User';
  const email = user?.email || 'Not available';
  const phone = user?.phone || 'Not available';
  const role = user?.role || 'Customer';

  const initial = fullName.charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={{ color: '#1769AA', fontSize: 16 }}>
            ← Back
          </Text>
        </Pressable>

        <Text style={styles.headerTitle}>My Profile</Text>

        <View style={{ width: 45 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>

          <Text style={styles.userName}>{fullName}</Text>
          <Text style={styles.userRole}>{role} Account</Text>
        </View>

        <Text style={styles.sectionTitle}>Personal Information</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Full Name</Text>
          <Text style={styles.infoValue}>{fullName}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Email Address</Text>
          <Text style={styles.infoValue}>{email}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Phone Number</Text>
          <Text style={styles.infoValue}>{phone}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Account Type</Text>
          <Text style={styles.infoValue}>{role}</Text>
        </View>

        <Pressable
          style={styles.logoutButton}
          onPress={onLogout}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
