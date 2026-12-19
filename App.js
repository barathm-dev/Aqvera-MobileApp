
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { styles } from './styles';

import CustomerHomeScreen from './screens/CustomerHomeScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';

import ServiceBookingScreen from './screens/ServiceBookingScreen';

import DealerHomeScreen from './screens/Dealer/DealerHomeScreen';
import DealerBulkOrderScreen from './screens/Dealer/DealerBulkOrderScreen';
import DealerCartScreen from './screens/Dealer/DealerCartScreen';
import DealerOrdersScreen from './screens/Dealer/DealerOrdersScreen';

import {
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

import { doc, setDoc, getDoc } from 'firebase/firestore';

import { auth, db } from './firebase';

export default function App() {
  const [role, setRole] = useState('Customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isRegistering, setIsRegistering] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const [loggedInUser, setLoggedInUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isServiceBookingOpen, setIsServiceBookingOpen] = useState(false);

  const [dealerCartItems, setDealerCartItems] = useState([]);
  const [isDealerBulkOpen, setIsDealerBulkOpen] = useState(false);
  const [isDealerCartOpen, setIsDealerCartOpen] = useState(false);
  const [isDealerOrdersOpen, setIsDealerOrdersOpen] = useState(false);

  const handleAddToDealerCart = (product, quantity) => {
    setDealerCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + quantity,
                  Number(item.stock || 0)
                ),
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity,
        },
      ];
    });
  };

  const handleUpdateDealerQuantity = (productId, newQuantity) => {
    setDealerCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(newQuantity, Number(item.stock || 0))
              ),
            }
          : item
      )
    );
  };

  const handleRemoveDealerItem = (productId) => {
    setDealerCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert(
        'Missing Details',
        'Please enter your email and password.'
      );
      return;
    }

    try {
      setIsLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = userCredential.user;

      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await signOut(auth);
        Alert.alert('Error', 'User profile not found.');
        return;
      }

      const userData = userSnap.data();

      if (userData.role !== role) {
        await signOut(auth);
        Alert.alert(
          'Role Mismatch',
          `This account is registered as ${userData.role}. Please select the correct role.`
        );
        return;
      }

      if (userData.role === 'Dealer') {
        if (userData.status === 'Rejected') {
          await signOut(auth);

          Alert.alert(
            'Application Rejected',
            'Your dealer registration has been rejected. Please contact the administrator.'
          );
          return;
        }

        if (userData.status !== 'Approved') {
          await signOut(auth);

          Alert.alert(
            'Approval Pending',
            'Your dealer account is waiting for admin approval.'
          );
          return;
        }
      }

      if (
        userData.role === 'Customer' ||
        userData.role === 'Dealer'
      ) {
        setLoggedInUser({
          ...userData,
          uid: user.uid,
        });
        return;
      }

      Alert.alert(
        'Login Successful',
        `Welcome, ${userData.fullName}!`
      );
    } catch (error) {
      console.log('Login Error:', error.code, error.message);

      let message = 'Something went wrong. Please try again.';

      if (error.code === 'auth/invalid-credential') {
        message = 'Incorrect email or password.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Please enter a valid email address.';
      } else if (error.code === 'auth/network-request-failed') {
        message = 'Network error. Please check your internet connection.';
      } else if (error.code === 'permission-denied') {
        message = 'Unable to access your profile. Please contact support.';
      }

      Alert.alert('Login Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);

      setLoggedInUser(null);
      setSelectedProduct(null);
      setIsServiceBookingOpen(false);
    } catch (error) {
      Alert.alert('Logout Failed', error.message);
    }
  };

  const handleAddToCart = (product, quantity) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + quantity,
                  item.stock
                ),
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity,
        },
      ];
    });

    setSelectedProduct(null);

    Alert.alert(
      'Added to Cart',
      `${quantity} x ${product.name} added successfully.`
    );
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(newQuantity, item.stock)
              ),
            }
          : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const handleRegister = async () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert(
        'Missing Details',
        'Please fill in all required fields.'
      );
      return;
    }

    if (role === 'Dealer' && !businessName.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter your business name.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Password Error',
        'Passwords do not match.'
      );
      return;
    }

    if (isLoading) {
      return;
    }

    setIsLoading(true);

    let createdUser = null;

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

      const user = userCredential.user;
      createdUser = user;

      const userProfile = {
        uid: user.uid,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role,
        createdAt: new Date(),
      };

      if (role === 'Dealer') {
        userProfile.businessName = businessName.trim();
        userProfile.status = 'Pending';
      }

      await setDoc(
        doc(db, 'users', user.uid),
        userProfile
      );

      Alert.alert(
        'Registration Successful',
        `Your ${role} account has been created successfully!`
      );
    } catch (error) {
      if (createdUser) {
        try {
          await deleteUser(createdUser);
        } catch (cleanupError) {
          console.log(
            'Account cleanup error:',
            cleanupError.message
          );
        }
      }

      let errorMessage = 'Something went wrong. Please try again.';

      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already registered.';
          break;

        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;

        case 'auth/weak-password':
          errorMessage = 'Password should contain at least 6 characters.';
          break;

        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection.';
          break;

        case 'permission-denied':
        case 'firestore/permission-denied':
          errorMessage = 'Firestore permission denied. Please check your security rules.';
          break;

        default:
          errorMessage = error.message;
      }

      Alert.alert('Registration Failed', errorMessage);

      console.log(
        'Registration error:',
        error.code,
        error.message
      );
    } finally {
      setIsLoading(false);
    }
  };

  // DEALER CART
  if (loggedInUser?.role === 'Dealer' && isDealerCartOpen) {
    return (
      <DealerCartScreen
        user={loggedInUser}
        cartItems={dealerCartItems}
        onBack={() => setIsDealerCartOpen(false)}
        onUpdateQuantity={handleUpdateDealerQuantity}
        onRemoveItem={handleRemoveDealerItem}
        onOrderPlaced={() => {
          setDealerCartItems([]);
          setIsDealerCartOpen(false);
        }}
      />
    );
  }

  // DEALER PRODUCT CATALOGUE
  if (loggedInUser?.role === 'Dealer' && isDealerBulkOpen) {
    return (
      <DealerBulkOrderScreen
        onBack={() => setIsDealerBulkOpen(false)}
        onAddToCart={handleAddToDealerCart}
        onCartPress={() => setIsDealerCartOpen(true)}
        cartCount={dealerCartItems.reduce(
          (total, item) => total + item.quantity,
          0
        )}
      />
    );
  }

  // DEALER ORDER HISTORY
  if (loggedInUser?.role === 'Dealer' && isDealerOrdersOpen) {
    return (
      <DealerOrdersScreen
        user={loggedInUser}
        onBack={() => setIsDealerOrdersOpen(false)}
      />
    );
  }

  // DEALER DASHBOARD
  if (loggedInUser?.role === 'Dealer') {
    return (
      <DealerHomeScreen
        user={loggedInUser}
        onBulkOrderPress={() => setIsDealerBulkOpen(true)}
        onOrdersPress={() => setIsDealerOrdersOpen(true)}
        onLogout={handleLogout}
      />
    );
  }

  // CUSTOMER SERVICE BOOKING
  if (loggedInUser && isServiceBookingOpen) {
    return (
      <ServiceBookingScreen
        user={loggedInUser}
        onBack={() => setIsServiceBookingOpen(false)}
      />
    );
  }

  // CUSTOMER PRODUCT DETAILS
  if (loggedInUser && selectedProduct) {
    return (
      <ProductDetailsScreen
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    );
  }

  // CUSTOMER CHECKOUT
  if (loggedInUser && isCheckoutOpen) {
    return (
      <CheckoutScreen
        user={loggedInUser}
        cartItems={cartItems}
        onBack={() => {
          setIsCheckoutOpen(false);
          setIsCartOpen(true);
        }}
        onOrderPlaced={() => {
          setCartItems([]);
          setIsCheckoutOpen(false);
          setIsCartOpen(false);
        }}
      />
    );
  }

  // CUSTOMER ORDER HISTORY
  if (loggedInUser && isOrdersOpen) {
    return (
      <OrdersScreen
        user={loggedInUser}
        onBack={() => setIsOrdersOpen(false)}
      />
    );
  }

  // CUSTOMER PROFILE
  if (loggedInUser && isProfileOpen) {
    return (
      <ProfileScreen
        user={loggedInUser}
        onBack={() => setIsProfileOpen(false)}
        onLogout={handleLogout}
      />
    );
  }

  // CUSTOMER CART
  if (loggedInUser && isCartOpen) {
    return (
      <CartScreen
        cartItems={cartItems}
        onBack={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />
    );
  }

  // CUSTOMER HOME
  if (loggedInUser) {
    return (
      <CustomerHomeScreen
        user={loggedInUser}
        onLogout={handleLogout}
        onProductPress={setSelectedProduct}
        onCartPress={() => setIsCartOpen(true)}
        onOrdersPress={() => setIsOrdersOpen(true)}
        onProfilePress={() => setIsProfileOpen(true)}
        onServiceBookingPress={() => setIsServiceBookingOpen(true)}
        cartCount={cartItems.reduce(
          (total, item) => total + item.quantity,
          0
        )}
      />
    );
  }

  // LOGIN AND REGISTRATION
  return (
    <SafeAreaProvider>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <StatusBar style="dark" />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>AQVERA</Text>
            <Text style={styles.tagline}>
              Pure Water. Healthy Life.
            </Text>
          </View>

          <View style={styles.headingContainer}>
            <Text style={styles.title}>
              {isRegistering ? 'Create Account' : 'Welcome Back!'}
            </Text>

            <Text style={styles.subtitle}>
              {isRegistering
                ? 'Enter your details to create an account.'
                : 'Please select your account type to continue.'}
            </Text>
          </View>

          <View style={styles.roleContainer}>
            <Pressable
              style={[
                styles.roleButton,
                role === 'Customer' && styles.selectedRole,
              ]}
              onPress={() => setRole('Customer')}
            >
              <Text style={styles.roleIcon}>👤</Text>

              <Text
                style={[
                  styles.roleText,
                  role === 'Customer' && styles.selectedRoleText,
                ]}
              >
                Customer
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.roleButton,
                role === 'Dealer' && styles.selectedRole,
              ]}
              onPress={() => setRole('Dealer')}
            >
              <Text style={styles.roleIcon}>🏪</Text>

              <Text
                style={[
                  styles.roleText,
                  role === 'Dealer' && styles.selectedRoleText,
                ]}
              >
                Dealer
              </Text>
            </Pressable>
          </View>

          {isRegistering && (
            <>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Full Name</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Phone Number</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your phone number"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>

              {role === 'Dealer' && (
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Business Name</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your business name"
                    value={businessName}
                    onChangeText={setBusinessName}
                  />
                </View>
              )}
            </>
          )}

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeText}>
                  {showPassword ? '🙈' : '👁️'}
                </Text>
              </Pressable>
            </View>
          </View>

          {isRegistering && (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>

              <TextInput
                style={styles.input}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
            </View>
          )}

          <Pressable
            style={[
              styles.loginButton,
              isLoading && styles.disabledButton,
            ]}
            onPress={isRegistering ? handleRegister : handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading
                ? 'Creating Account...'
                : isRegistering
                  ? 'Create Account'
                  : `Login as ${role}`}
            </Text>
          </Pressable>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              {isRegistering
                ? 'Already have an account?'
                : "Don't have an account?"}
            </Text>

            <Pressable
              onPress={() => setIsRegistering(!isRegistering)}
            >
              <Text style={styles.registerLink}>
                {isRegistering ? ' Login' : ' Create Account'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaProvider>
  );
}
