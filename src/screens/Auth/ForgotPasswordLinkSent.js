/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Alert,
  Linking,
} from 'react-native';
import gStyle from '../styles';
import {Header} from '../../components';
import {Colors, Images, Metrix, NavigationService, auth} from '../../config';
import {fonts, maskEmail, ToastError} from '../../config/Constants';
import {sendPasswordResetEmail} from 'firebase/auth';
import Toast from 'react-native-toast-message';

const ForgotPasswordLinkSent = ({route}) => {
  const email = route?.params?.email ?? '';
  const [loading, setLoading] = useState(false);

  console.log('🎬 ForgotPasswordLinkSent: Component initialized');
  console.log('📧 Email from route params:', email);
  console.log('📋 Route object:', route);

  const openGmail = () => {
    console.log('📱 Opening Gmail app');
    const gmailUrl = 'googlegmail://co';
    const webUrl = 'https://mail.google.com';
    
    Linking.canOpenURL(gmailUrl).then(supported => {
      console.log('📱 Gmail app support check:', supported);
      if (supported) {
        console.log('📱 Opening Gmail app');
        Linking.openURL(gmailUrl);
      } else {
        console.log('📱 Gmail app not available, opening web version');
        Linking.openURL(webUrl);
      }
    }).catch(error => {
      console.log('❌ Error checking Gmail app support:', error);
    });
  };

  const showEmailSentAlert = (email) => {
    console.log('📱 Showing email sent alert for email:', email);
    Alert.alert(
      'Reset Password Email Sent',
      `Reset password email sent to ${email}`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => console.log('📱 User clicked Cancel in alert'),
        },
        {
          text: 'Go to Gmail',
          onPress: () => {
            console.log('📱 User clicked Go to Gmail in alert');
            openGmail();
          },
        },
      ],
      { cancelable: false }
    );
  };

  const handleResendLink = async () => {
    console.log('🔄 ForgotPasswordLinkSent: Starting resend process');
    console.log('📧 Email from route params:', email);
    
    if (!email) {
      console.log('❌ No email found in route params');
      Toast.show(ToastError('Email not found'));
      return;
    }

    try {
      setLoading(true);
      const normalizedEmail = email.toLowerCase();
      console.log('📤 Resending password reset email to:', normalizedEmail);
      
      await sendPasswordResetEmail(auth, normalizedEmail);
      console.log('✅ Resend password reset email sent successfully');
      
      console.log('📱 Showing email sent alert for resend');
      showEmailSentAlert(email);
    } catch (error) {
      console.log('❌ Resend password reset error occurred:');
      console.log('Error code:', error.code);
      console.log('Error message:', error.message);
      console.log('Full error object:', error);
      
      let errorMessage = 'Failed to resend reset email';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email address';
        console.log('🔍 Error: User not found in Firebase');
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address';
        console.log('🔍 Error: Invalid email format');
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many requests. Please try again later';
        console.log('🔍 Error: Too many requests made');
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = 'Network error. Please check your connection';
        console.log('🔍 Error: Network request failed');
      }
      
      console.log('📱 Showing error toast for resend:', errorMessage);
      Toast.show(ToastError(errorMessage));
    } finally {
      console.log('🏁 Resend process complete, setting loading to false');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={gStyle.imgBg}>

      <StatusBar backgroundColor={Colors.appBgColor} />
      <Header back={true} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={Images.link}
            resizeMode={'contain'}
            style={{
              height: Metrix.VerticalSize(120),
              width: Metrix.VerticalSize(120),
            }}
          />
          <Text
            style={{
              color: Colors.primary,
              fontFamily: fonts.Medium,
              fontSize: Metrix.customFontSize(36),
              marginTop: Metrix.VerticalSize(20),
            }}>
            Forget Password
          </Text>
          <Text
            style={{
              color: Colors.white,
              fontFamily: fonts.Light,
              textAlign: 'center',
              marginTop: Metrix.VerticalSize(15),
              fontSize: Metrix.customFontSize(16),
            }}>
            We already sent a code to your email {maskEmail(email)}.
          </Text>
          <Text
            onPress={handleResendLink}
            style={{
              color: Colors.primary,
              fontFamily: fonts.Medium,
              textAlign: 'center',
              marginTop: Metrix.VerticalSize(10),
              fontSize: Metrix.customFontSize(16),
              opacity: loading ? 0.5 : 1,
            }}>
            {loading ? 'Sending...' : 'Click to resend link'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPasswordLinkSent;

const styles = StyleSheet.create({});
