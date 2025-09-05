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
} from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { Persistor, Store } from './src/redux';
import Toast from 'react-native-toast-message';
import AppNavigation from './AppNavigation.js';
import SplashScreen from './src/screens/SplashScreen/Splash.js';

const App = () => {
  const [show, setShow] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setShow(false);
    }, 3000);

  }, []);
  if (show) {
    return <SplashScreen />;
  }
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
    backgroundColor: '#fff',
  },
});
