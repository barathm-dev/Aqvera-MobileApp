
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.logoContainer}>
        <Text style={styles.logo}>CALIFNCO</Text>
        <Text style={styles.tagline}>
          Pure Water. Healthy Life.
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Welcome to Califnco
        </Text>

        <Text style={styles.description}>
          Discover quality water purifiers,
          filters and accessories for your home.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => alert('Welcome to Califnco!')}
        >
          <Text style={styles.buttonText}>
            Get Started
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 80,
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

  content: {
    width: '100%',
    alignItems: 'center',
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#12304A',
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 23,
  },

  button: {
    backgroundColor: '#0877C9',
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 35,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
