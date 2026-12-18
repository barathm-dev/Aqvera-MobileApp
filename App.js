
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import {
  StyleSheet,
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

  const handleLogin = async () => {
  if (!email.trim() || !password) {
    Alert.alert('Missing Details', 'Please enter your email and password.');
    return;
  }

  try {
    setIsLoading(true);

    // 1. Verify email and password with Firebase
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    const user = userCredential.user;

    // 2. Get the user's profile from Firestore
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await signOut(auth);
      Alert.alert('Error', 'User profile not found.');
      return;
    }

    const userData = userSnap.data();

    // 3. Check whether the selected role matches the registered role
    if (userData.role !== role) {
      await signOut(auth);
      Alert.alert(
        'Role Mismatch',
        `This account is registered as ${userData.role}. Please select the correct role.`
      );
      return;
    }

    // 4. Check dealer approval status
    if (userData.role === 'Dealer' && userData.status !== 'Approved') {
      await signOut(auth);
      Alert.alert(
        'Approval Pending',
        'Your dealer account is waiting for admin approval.'
      );
      return;
    }

    // 5. Successful login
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
  const handleRegister = async () => {
    // 1. Check required fields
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

    // 2. Check dealer business name
    if (role === 'Dealer' && !businessName.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter your business name.'
      );
      return;
    }

    // 3. Check password match
    if (password !== confirmPassword) {
      Alert.alert(
        'Password Error',
        'Passwords do not match.'
      );
      return;
    }

    // 4. Prevent repeated registration attempts
    if (isLoading) {
      return;
    }

    setIsLoading(true);

    let createdUser = null;

    try {
      // 5. Create account in Firebase Authentication
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

      const user = userCredential.user;
      createdUser = user;

      // 6. Prepare the user profile
      const userProfile = {
        uid: user.uid,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role: role,
        createdAt: new Date(),
      };

      // 7. Add dealer-specific information
      if (role === 'Dealer') {
        userProfile.businessName = businessName.trim();
        userProfile.status = 'Pending';
      }

      // 8. Save profile in Cloud Firestore
      await setDoc(
        doc(db, 'users', user.uid),
        userProfile
      );

      // 9. Show success message
      Alert.alert(
        'Registration Successful',
        `Your ${role} account has been created successfully!`
      );

    } catch (error) {
      // 10. Remove the newly created Auth account
      // if saving the Firestore profile failed.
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

      // 11. Display understandable error messages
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

      console.log('Registration error:', error.code, error.message);

    } finally {
      // 12. Allow registration button to be used again
      setIsLoading(false);
    }
  };

  return (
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
          <Text style={styles.logo}>CALIFNCO</Text>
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 45,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0877C9',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
  headingContainer: {
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#12304A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  roleButton: {
    flex: 1,
    padding: 18,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  selectedRole: {
    borderColor: '#0877C9',
    backgroundColor: '#E5F3FF',
    borderWidth: 2,
  },
  roleIcon: {
    fontSize: 25,
    marginBottom: 8,
  },
  roleText: {
    fontSize: 15,
    color: '#64748B',
    fontWeight: '500',
  },
  selectedRoleText: {
    color: '#0877C9',
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#12304A',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 15,
  },
  eyeButton: {
    paddingHorizontal: 15,
  },
  eyeText: {
    fontSize: 20,
  },
  loginButton: {
    backgroundColor: '#0877C9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  registerText: {
    color: '#64748B',
    fontSize: 14,
  },
  registerLink: {
    color: '#0877C9',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
