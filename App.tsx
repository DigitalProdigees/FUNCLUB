/* eslint-disable prettier/prettier */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { Persistor, Store } from './src/redux';
import Toast from 'react-native-toast-message';
import AppNavigation from './AppNavigation.js';
import SplashScreen from './src/screens/SplashScreen/Splash.js';
import { auth } from './src/config';
import { onAuthStateChanged } from 'firebase/auth';
import { AuthAction } from './src/redux/Actions';

const App = () => {
  const [show, setShow] = useState(true);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    // Show splash screen for 3 seconds
    setTimeout(() => {
      setShow(false);
    }, 3000);
  }, []);

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in - sync with Redux
        const token = await user.getIdToken();
        Store.dispatch(
          AuthAction.Signin({
            uid: user.uid,
            email: user.email,
            username: user.email?.split('@')[0] || 'User',
            token: token,
          })
        );
      } else {
        // User is signed out - clear Redux
        Store.dispatch(AuthAction.ClearRedux());
      }
      // Auth state is ready
      setAuthReady(true);
    });

    return unsubscribe; // Cleanup listener on unmount
  }, []);

  // Show splash screen
  if (show) {
    return <SplashScreen />;
  }

  // Show small loader while checking auth state
  if (!authReady) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FE6301" />
      </View>
    );
  }

  // Show app navigation
  return (
    <View style={styles.container}>
      <Provider store={Store}>
        <PersistGate loading={null} persistor={Persistor}>
          {
            Platform.OS === 'ios' ? (
              <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
                <AppNavigation />
              </KeyboardAvoidingView>
            ) : <AppNavigation />
          }
        </PersistGate>
      </Provider>
      <Toast />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E14', // Match app's dark background (Colors.appBgColor)
  },
});
