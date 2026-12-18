
import { useState } from 'react';

import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

import { auth } from './firebase';
import Login from './pages/Login';

export default function App() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async (email, password) => {
    try {
      setLoading(true);

      // Sign in using Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Check the secure admin permission
      const tokenResult = await userCredential.user.getIdTokenResult(true);

      if (tokenResult.claims.admin !== true) {
        await signOut(auth);

        alert('Access denied. This account is not an administrator.');
        return;
      }

      alert('Admin login successful!');

      // We'll open the Admin Dashboard here next.
    } catch (error) {
      console.error('Admin Login Error:', error);
      alert('Login failed. Please check your email and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Login
      onLogin={handleLogin}
      loading={loading}
    />
  );
}
