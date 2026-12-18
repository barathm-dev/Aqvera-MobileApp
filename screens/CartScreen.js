
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  Alert
} from 'react-native';

import { cartStyles as styles } from './CartStyles';

const getCategoryIcon = (category) => {
  const icons = {
    Purifiers: '💧',
    Dispensers: '🚰',
    Pumps: '⚙️',
    Filters: '🧰',
    Spares: '🔧',
  };

  return icons[category] || '📦';
};

export default function CartScreen({
  cartItems,
  onBack,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleCheckout = () => {
  onCheckout();
};

  return (
   <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>
          My Cart
        </Text>

        <Text style={styles.itemCount}>
          {totalItems} items
        </Text>
      </View>

      {/* Empty Cart */}
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>

          <Text style={styles.emptyTitle}>
            Your Cart is Empty
          </Text>

          <Text style={styles.emptyDescription}>
            You haven't added any products yet.
            Explore our collection and find the right
            water solution for your home.
          </Text>

          <Pressable
            style={styles.continueButton}
            onPress={onBack}
          >
            <Text style={styles.continueButtonText}>
              Continue Shopping
            </Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Cart Products */}
          {cartItems.map((item) => (
            <View
              key={item.id}
              style={styles.cartCard}
            >
              <View style={styles.productImage}>
                <Text style={styles.productEmoji}>
                  {getCategoryIcon(item.category)}
                </Text>
              </View>

              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  {item.name}
                </Text>

                <Text style={styles.productPrice}>
                  ₹{item.price.toLocaleString('en-IN')}
                </Text>

                <View style={styles.quantityRow}>
                  <View style={styles.quantityControls}>
                    <Pressable
                      style={styles.quantityButton}
                      onPress={() =>
                        onUpdateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      <Text style={styles.quantityButtonText}>
                        −
                      </Text>
                    </Pressable>

                    <Text style={styles.quantityValue}>
                      {item.quantity}
                    </Text>

                    <Pressable
                      style={styles.quantityButton}
                      onPress={() =>
                        onUpdateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                    >
                      <Text style={styles.quantityButtonText}>
                        +
                      </Text>
                    </Pressable>
                  </View>

                  <Pressable
                    style={styles.removeButton}
                    onPress={() => onRemoveItem(item.id)}
                  >
                    <Text style={styles.removeText}>
                      Remove
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}

          {/* Order Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>
              Order Summary
            </Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Items ({totalItems})
              </Text>

              <Text style={styles.summaryValue}>
                ₹{subtotal.toLocaleString('en-IN')}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Delivery
              </Text>

              <Text style={styles.summaryValue}>
                Free
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>
                Total
              </Text>

              <Text style={styles.totalValue}>
                ₹{subtotal.toLocaleString('en-IN')}
              </Text>
            </View>

            <Pressable
              style={styles.checkoutButton}
              onPress={handleCheckout}
            >
              <Text style={styles.checkoutButtonText}>
                Proceed to Checkout
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
