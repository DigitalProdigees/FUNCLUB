// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Note: Analytics is not fully supported in React Native, so we'll skip it
// import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyCLIUWFLj8kdLyY7JSNhs0zIv2i26FevMk',
  authDomain: 'fanclub-e6f7c.firebaseapp.com',
  projectId: 'fanclub-e6f7c',
  databaseURL: 'https://fanclub-e6f7c-default-rtdb.firebaseio.com',
  storageBucket: 'fanclub-e6f7c.firebasestorage.app',
  messagingSenderId: '578000340095',
  appId: '1:578000340095:web:570a9860b1aa12d0186b4a',
  measurementId: 'G-CRX7RH8VNY',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence for React Native
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Realtime Database
export const db = getDatabase(app);

// Analytics is not fully supported in React Native Expo
// const analytics = getAnalytics(app);

export default app;

