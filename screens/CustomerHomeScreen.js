import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';

import { collection, onSnapshot } from 'firebase/firestore';

import { db } from '../firebase';
import { homeStyles as styles } from './CustomerHomeStyles';

const categories = [
  { name: 'Purifiers', icon: '💧' },
  { name: 'Dispensers', icon: '🚰' },
  { name: 'Pumps', icon: '⚙️' },
  { name: 'Filters', icon: '🧰' },
  { name: 'Spares', icon: '🔧' },
];

const getCategoryIcon = (category) => {
  const categoryIcons = {
    Purifiers: '💧',
    Dispensers: '🚰',
    Pumps: '⚙️',
    Filters: '🧰',
    Spares: '🔧',
  };

  return categoryIcons[category] || '📦';
};

export default function CustomerHomeScreen({
  user,
  onLogout,
  onProductPress,
  onCartPress,
  onOrdersPress,
  cartCount,
  onProfilePress,
  onServiceBookingPress,
}) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        const categoryOrder = [
          'Purifiers',
          'Dispensers',
          'Pumps',
          'Filters',
          'Spares',
        ];

        const fetchedProducts = snapshot.docs
          .map((document) => ({
            ...document.data(),
            id: document.id,
          }))
          .filter((product) => product.isActive !== false)
          .sort((a, b) => {
            const categoryDifference =
              categoryOrder.indexOf(a.category) -
              categoryOrder.indexOf(b.category);

            return categoryDifference !== 0
              ? categoryDifference
              : a.id.localeCompare(b.id);
          });

        setProducts(fetchedProducts);
        setLoading(false);
        setError('');
      },
      (firebaseError) => {
        console.log('Product loading error:', firebaseError);
        setError('Unable to load products. Please try again.');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleNavigation = (screen) => {
    if (screen === 'Home') return;

    if (screen === 'Cart') {
      onCartPress?.();
      return;
    }

    if (screen === 'Orders') {
      onOrdersPress?.();
      return;
    }

    if (screen === 'Profile') {
      onProfilePress?.();
      return;
    }

    Alert.alert(screen, `${screen} screen will be developed next.`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5FAFF" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>AQVERA</Text>

          <Pressable
            style={styles.headerButton}
            onPress={() => handleNavigation('Cart')}
          >
            <Text style={styles.navIcon}>
              🛒 {cartCount > 0 ? cartCount : ''}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.greetingLabel}>GOOD TO SEE YOU</Text>

        <Text style={styles.greeting}>
          Hello, {user?.fullName?.split(' ')[0] || 'Customer'}! 👋
        </Text>

        <Text style={styles.subtitle}>
          Find the right water solution for your home.
        </Text>

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search water purifiers..."
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>

          <Pressable onPress={() => setSelectedCategory('All')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {categories.map((category) => (
            <Pressable
              key={category.name}
              style={styles.categoryItem}
              onPress={() => setSelectedCategory(category.name)}
            >
              <View style={styles.categoryIconContainer}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
              </View>

              <Text style={styles.categoryName}>{category.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.banner}>
          <Text style={styles.bannerTag}>BETTER WATER STARTS HERE</Text>

          <Text style={styles.bannerTitle}>
            Pure Water. Better Living.
          </Text>

          <Text style={styles.bannerDescription}>
            Explore reliable water purification solutions
            for your everyday needs.
          </Text>

          <Pressable
            style={styles.bannerButton}
            onPress={() => setSelectedCategory('Purifiers')}
          >
            <Text style={styles.bannerButtonText}>
              EXPLORE PURIFIERS
            </Text>
          </Pressable>
        </View>

        {/* Service Booking */}
        <Pressable
          onPress={onServiceBookingPress}
          style={{
            backgroundColor: '#E4F3FF',
            borderRadius: 14,
            padding: 17,
            marginTop: 20,
            marginBottom: 22,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#0877C9', fontSize: 12, fontWeight: 'bold' }}>
              AQVERA SERVICE
            </Text>

            <Text style={{ color: '#12304A', fontSize: 18, fontWeight: 'bold', marginTop: 5 }}>
              Need purifier service?
            </Text>

            <Text style={{ color: '#64748B', fontSize: 12, marginTop: 5 }}>
              Book installation, repair or maintenance.
            </Text>
          </View>

          <Text style={{ fontSize: 28 }}>🛠️</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>

          <Pressable onPress={() => setSelectedCategory('All')}>
            <Text style={styles.seeAll}>View all</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.productScroll}
        >
          {loading ? (
            <Text style={styles.emptyText}>Loading products...</Text>
          ) : error ? (
            <Text style={styles.emptyText}>{error}</Text>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Pressable
                key={product.id}
                style={styles.productCard}
                onPress={() => onProductPress(product)}
              >
                <View style={styles.productImage}>
                  <Text style={styles.productEmoji}>
                    {getCategoryIcon(product.category)}
                  </Text>
                </View>

                <Text style={styles.productName}>{product.name}</Text>

                <Text style={styles.productDescription}>
                  {product.description}
                </Text>

                <Text style={styles.productPrice}>
                  ₹{product.price.toLocaleString('en-IN')}
                </Text>
              </Pressable>
            ))
          ) : (
            <Text style={styles.emptyText}>
              No matching products found.
            </Text>
          )}
        </ScrollView>
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Cart', icon: '🛒' },
          { name: 'Orders', icon: '▤' },
          { name: 'Profile', icon: '♙' },
        ].map((item) => (
          <Pressable
            key={item.name}
            style={styles.navItem}
            onPress={() => handleNavigation(item.name)}
          >
            <Text
              style={[
                styles.navIcon,
                item.name === 'Home' && { color: '#0877C9' },
              ]}
            >
              {item.icon}
            </Text>

            <Text
              style={[
                styles.navLabel,
                item.name === 'Home' && styles.activeNavLabel,
              ]}
            >
              {item.name}
            </Text>
          </Pressable>
        ))}

        <Pressable style={styles.navItem} onPress={onLogout}>
          <Text style={styles.navIcon}>↪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}