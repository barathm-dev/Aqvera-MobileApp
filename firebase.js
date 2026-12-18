
import { initializeApp } from 'firebase/app';
import {
  initializeAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCwDuDSsgcnSXclJKz6Ai_JHcwmp-s01cA",
  authDomain: "califncowaterapp-79716.firebaseapp.com",
  projectId: "califncowaterapp-79716",
  storageBucket: "califncowaterapp-79716.firebasestorage.app",
  messagingSenderId: "1017237484817",
  appId: "1:1017237484817:web:7c27ab283080c4fb7f08b0"
};


const app = initializeApp(firebaseConfig);


export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
