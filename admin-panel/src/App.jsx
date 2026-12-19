
import { useState } from 'react';

import {
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

import { auth } from './firebase';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [loggedInAdmin, setLoggedInAdmin] = useState(null);

  const handleLogin = async (email, password) => {
    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const tokenResult = await userCredential.user.getIdTokenResult(true);

      if (tokenResult.claims.admin !== true) {
        await signOut(auth);
        alert('Access denied. This account is not an administrator.');
        return;
      }

      setLoggedInAdmin(userCredential.user);
    } catch (error) {
      console.error('Admin Login Error:', error);
      alert('Login failed. Please check your email and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setLoggedInAdmin(null);
    } catch (error) {
      console.error('Admin Logout Error:', error);
      alert('Unable to log out. Please try again.');
    }
  };

  if (loggedInAdmin) {
    return (
      <Dashboard
        admin={loggedInAdmin}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <Login
      onLogin={handleLogin}
      loading={loading}
    />
  );
}
