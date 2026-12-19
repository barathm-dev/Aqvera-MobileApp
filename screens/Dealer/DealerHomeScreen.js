
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StatusBar,
} from 'react-native';

import { styles } from './DealerHomeStyles';

export default function DealerHomeScreen({
  user,
  onBulkOrderPress,
  onOrdersPress,
  onLogout,
}) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>AQVERA</Text>
            <Text style={styles.tagline}>Dealer Portal</Text>
          </View>

          <Pressable style={styles.logoutButton} onPress={onLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeLabel}>Welcome back,</Text>
          <Text style={styles.welcomeName}>
            {user?.fullName || 'Dealer'}
          </Text>
          <Text style={styles.businessName}>
            {user?.businessName || 'Registered Dealer'}
          </Text>
          <View style={styles.approvedBadge}>
            <Text style={styles.approvedText}>✓ Approved Dealer</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Dealer Services</Text>

        <Pressable
          style={styles.actionCard}
          onPress={onBulkOrderPress}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>📦</Text>
          </View>

          <View style={styles.actionTextContainer}>
            <Text style={styles.actionTitle}>Bulk Ordering</Text>
            <Text style={styles.actionDescription}>
              Browse products and place wholesale orders.
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Pressable
          style={styles.actionCard}
          onPress={onOrdersPress}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>📋</Text>
          </View>

          <View style={styles.actionTextContainer}>
            <Text style={styles.actionTitle}>My Orders</Text>
            <Text style={styles.actionDescription}>
              View your previous orders and their status.
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Dealer Benefits</Text>
          <Text style={styles.infoText}>
            Access wholesale prices and conveniently order AQVERA
            products for your business.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
