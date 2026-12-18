
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StatusBar,
} from 'react-native';

import { productDetailsStyles as styles } from './ProductDetailsStyles';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Purifiers':
      return '💧';
    case 'Dispensers':
      return '🚰';
    case 'Pumps':
      return '⚙️';
    case 'Filters':
      return '🧰';
    case 'Spares':
      return '🔧';
    default:
      return '📦';
  }
};

export default function ProductDetailsScreen({
  product,
  onBack,
  onAddToCart,
}) {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((current) => current + 1);
    }
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleAddToCart = () => {
    if (product.stock > 0 && onAddToCart) {
      onAddToCart(product, quantity);
    }
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={onBack}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <Text style={styles.headerTitle}>
            Product Details
          </Text>
        </View>

        {/* Product Image Placeholder */}
        <View style={styles.imageContainer}>
          <Text style={styles.productIcon}>
            {getCategoryIcon(product.category)}
          </Text>

          <Text style={styles.imageLabel}>
            Product Image
          </Text>
        </View>

        {/* Product Information */}
        <View style={styles.detailsContainer}>
          <Text style={styles.category}>
            {product.category}
          </Text>

          <Text style={styles.productName}>
            {product.name}
          </Text>

          <Text style={styles.description}>
            {product.description}
          </Text>

          <Text style={styles.price}>
            ₹{product.price.toLocaleString('en-IN')}
          </Text>

          <Text style={styles.stock}>
            {isOutOfStock
              ? 'Out of Stock'
              : `${product.stock} items available`}
          </Text>

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <Text style={styles.quantityLabel}>
              Quantity
            </Text>

            <View style={styles.quantityControls}>
              <Pressable
                style={styles.quantityButton}
                onPress={decreaseQuantity}
                disabled={quantity <= 1}
              >
                <Text style={styles.quantityButtonText}>
                  −
                </Text>
              </Pressable>

              <Text style={styles.quantityValue}>
                {quantity}
              </Text>

              <Pressable
                style={styles.quantityButton}
                onPress={increaseQuantity}
                disabled={quantity >= product.stock}
              >
                <Text style={styles.quantityButtonText}>
                  +
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Add to Cart */}
          <Pressable
            style={[
              styles.addToCartButton,
              isOutOfStock && styles.disabledButton,
            ]}
            onPress={handleAddToCart}
            disabled={isOutOfStock}
          >
            <Text style={styles.addToCartText}>
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
