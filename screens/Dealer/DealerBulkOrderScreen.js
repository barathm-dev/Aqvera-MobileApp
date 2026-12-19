
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase';
import { styles } from './DealerBulkOrderStyles';

export default function DealerBulkOrderScreen({
  onBack,
  onAddToCart,
  onCartPress,
  cartCount,
}) {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);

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

        const productList = snapshot.docs
          .map((item) => ({
            id: item.id,
            ...item.data(),
          }))
          .filter((item) => item.isActive !== false)
          .sort((a, b) => {
            const categoryDifference =
              categoryOrder.indexOf(a.category) -
              categoryOrder.indexOf(b.category);

            return categoryDifference !== 0
              ? categoryDifference
              : a.id.localeCompare(b.id);
          });

        setProducts(productList);
        setLoading(false);
      },
      (error) => {
        console.log('Dealer products error:', error);
        setLoading(false);
        Alert.alert('Error', 'Unable to load products.');
      }
    );

    return unsubscribe;
  }, []);

 const getDealerPrice = (product) => {
  // Use the price manually saved by admin.
  if (
    product.dealerPrice !== null &&
    product.dealerPrice !== undefined &&
    product.dealerPrice !== ''
  ) {
    return Number(product.dealerPrice);
  }

  // Default dealer discount: 40%
  return Math.round(Number(product.price || 0) * 0.6);
};
  const updateQuantity = (productId, value, stock) => {
    const number = parseInt(value, 10);

    setQuantities((current) => ({
      ...current,
      [productId]:
        value === ''
          ? ''
          : Number.isNaN(number)
            ? 0
            : Math.max(0, Math.min(number, Number(stock || 0))),
    }));
  };

  const handleAdd = (product) => {
    const quantity = Number(quantities[product.id] || 0);

    if (quantity <= 0) {
      Alert.alert('Select Quantity', 'Enter a quantity before adding.');
      return;
    }

    if (quantity > Number(product.stock || 0)) {
      Alert.alert('Insufficient Stock', 'Selected quantity exceeds stock.');
      return;
    }

    const dealerProduct = {
      ...product,
      price: getDealerPrice(product),
    };

    onAddToCart(dealerProduct, quantity);

    setQuantities((current) => ({
      ...current,
      [product.id]: 0,
    }));

    Alert.alert(
      'Added to Dealer Cart',
      `${quantity} x ${product.name} added successfully.`
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0879C9" />
          <Text style={styles.loadingText}>Loading products...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Wholesale Products</Text>

        <Pressable onPress={onCartPress} style={styles.cartButton}>
          <Text style={styles.cartButtonText}>
            🛒 {cartCount}
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>Dealer Catalogue</Text>
          <Text style={styles.introText}>
            Choose products and quantities, then add them to your cart.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Available Products ({products.length})
        </Text>

        {products.length === 0 ? (
          <Text style={styles.emptyText}>No products available.</Text>
        ) : (
          products.map((product) => {
            const quantity = quantities[product.id] ?? 0;
            const dealerPrice = getDealerPrice(product);

            return (
              <View style={styles.productCard} key={product.id}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>

                  <Text style={styles.category}>
                    {product.category || 'Product'}
                  </Text>

                  <Text style={styles.price}>
                    ₹{dealerPrice.toLocaleString('en-IN')}
                    <Text style={styles.priceUnit}> / unit</Text>
                  </Text>

                  <Text style={styles.stock}>
                    Available stock: {Number(product.stock || 0)}
                  </Text>
                </View>

                <View style={styles.quantityContainer}>
                  <Text style={styles.quantityLabel}>Quantity</Text>

                  <TextInput
                    style={styles.quantityInput}
                    value={String(quantity)}
                    onChangeText={(value) =>
                      updateQuantity(product.id, value, product.stock)
                    }
                    keyboardType="number-pad"
                    placeholder="0"
                  />

                  <Pressable
                    style={styles.addButton}
                    onPress={() => handleAdd(product)}
                  >
                    <Text style={styles.addButtonText}>Add</Text>
                  </Pressable>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
