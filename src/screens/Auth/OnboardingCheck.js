import React, {useEffect, useState} from 'react';
import {View, ActivityIndicator} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationService} from '../../config';
import {Colors, Metrix} from '../../config';

const OnboardingCheck = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const onboardingCompleted = await AsyncStorage.getItem('onboarding_completed');
      
      if (onboardingCompleted === 'true') {
        // User has seen onboarding before, go directly to login
        NavigationService.navigate('Login');
      } else {
        // User hasn't seen onboarding, show it
        NavigationService.navigate('AppIntroSlider');
      }
    } catch (error) {
      console.log('Error checking onboarding status:', error);
      // If there's an error, default to showing onboarding
      NavigationService.navigate('AppIntroSlider');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.appBgColor,
        }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return null;
};

export default OnboardingCheck;