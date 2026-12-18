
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

import { homeStyles as styles } from './CustomerHomeStyles';

const categories = [
  { name: 'Purifiers', icon: '💧' },
  { name: 'Dispensers', icon: '🚰' },
  { name: 'Pumps', icon: '⚙️' },
  { name: 'Filters', icon: '🧰' },
  { name: 'Spares', icon: '🔧' },
];

const sampleProducts = [
  {
    id: '1',
    name: 'RO Water Purifier',
    description: 'Advanced water purification',
    price: 8999,
    category: 'Purifiers',
    image: '💧',
  },
  {
    id: '2',
    name: 'Water Dispenser',
    description: 'Hot and cold water',
    price: 4499,
    category: 'Dispensers',
    image: '🚰',
  },
  {
    id: '3',
    name: 'Booster Pump',
    description: 'High pressure pump',
    price: 1299,
    category: 'Pumps',
    image: '⚙️',
  },
  {
    id: '4',
    name: 'RO Filter Set',
    description: 'Replacement filter set',
    price: 999,
    category: 'Filters',
    image: '🧰',
  },
  {
    id: '5',
    name: 'Purifier Spare Kit',
    description: 'Essential spare parts',
    price: 599,
    category: 'Spares',
    image: '🔧',
  },
];

export default function CustomerHomeScreen({ user, onLogout }) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = sampleProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleNavigation = (screen) => {
    if (screen === 'Home') {
      return;
    }

    Alert.alert(
      screen,
      `${screen} screen will be developed next.`
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5FAFF" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>AQVERA</Text>

          <Pressable
            style={styles.headerButton}
            onPress={() => handleNavigation('Cart')}
          >
            <Text style={styles.navIcon}>🛒</Text>
          </Pressable>
        </View>

        {/* Customer Greeting */}
        <Text style={styles.greetingLabel}>
          GOOD TO SEE YOU
        </Text>

        <Text style={styles.greeting}>
          Hello, {user?.fullName?.split(' ')[0] || 'Customer'}! 👋
        </Text>

        <Text style={styles.subtitle}>
          Find the right water solution for your home.
        </Text>

        {/* Search */}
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

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Shop by Category
          </Text>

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
              onPress={() =>
                setSelectedCategory(category.name)
              }
            >
              <View style={styles.categoryIconContainer}>
                <Text style={styles.categoryIcon}>
                  {category.icon}
                </Text>
              </View>

              <Text style={styles.categoryName}>
                {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Promotional Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTag}>
            BETTER WATER STARTS HERE
          </Text>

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

        {/* Featured Products */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Featured Products
          </Text>

          <Pressable onPress={() => setSelectedCategory('All')}>
            <Text style={styles.seeAll}>View all</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.productScroll}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Pressable
                key={product.id}
                style={styles.productCard}
                onPress={() =>
                  Alert.alert(
                    product.name,
                    'Product details will be available in the next step.'
                  )
                }
              >
                <View style={styles.productImage}>
                  <Text style={styles.productEmoji}>
                    {product.image}
                  </Text>
                </View>

                <Text style={styles.productName}>
                  {product.name}
                </Text>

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

      {/* Bottom Navigation */}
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

        <Pressable
          style={styles.navItem}
          onPress={onLogout}
        >
          <Text style={styles.navIcon}>↪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
}
