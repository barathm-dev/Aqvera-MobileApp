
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

export default function App() {
  const [role, setRole] = useState('Customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Details', 'Please enter email and password.');
      return;
    }

    Alert.alert(
      'Login Preview',
      `Selected role: ${role}\nEmail: ${email}\n\nFirebase login will be added next.`
    );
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
          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>
            Please select your account type to continue.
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

        <Pressable
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>
            Login as {role}
          </Text>
        </Pressable>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>
            Don't have an account?
          </Text>
          <Pressable
            onPress={() =>
              Alert.alert('Registration', 'Registration screen coming next.')
            }
          >
            <Text style={styles.registerLink}> Create Account</Text>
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
  loginButton: {
    backgroundColor: '#0877C9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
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
});
