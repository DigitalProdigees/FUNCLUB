import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  StatusBar,
  SafeAreaView,
  Alert,
  Linking,
} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Colors, Images, Metrix, NavigationService, auth} from '../../config';
import {
  emailValidityCheck,
  fonts,
  ToastError,
  ToastSuccess,
} from '../../config/Constants';
import {AuthScreensTitle, Button, Header, TextField} from '../../components';
import Toast from 'react-native-toast-message';
import {useDispatch} from 'react-redux';
import {AuthMiddleware} from '../../redux/Middlewares';
import {sendPasswordResetEmail, fetchSignInMethodsForEmail} from 'firebase/auth';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const openGmail = () => {
    console.log('📱 Opening Gmail app from ForgotPassword');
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

  const confirm = async () => {
    console.log('🔍 ForgotPassword: Starting confirm process');
    console.log('📧 Email input:', email);
    
    if (!email) {
      console.log('❌ Email validation failed: Email is required');
      return Toast.show(ToastError('Email is required'));
    }

    if (!emailValidityCheck(email)) {
      console.log('❌ Email validation failed: Invalid email format');
      return Toast.show(ToastError('Please Enter the valid Email!'));
    }

    try {
      setLoading(true);
      const normalizedEmail = email.toLowerCase();
      console.log('🔍 Checking if email is registered in Firebase:', normalizedEmail);
      
      // Check if email is registered in Firebase
      const signInMethods = await fetchSignInMethodsForEmail(auth, normalizedEmail);
      console.log('📋 Sign-in methods found:', signInMethods);
      console.log('📊 Number of sign-in methods:', signInMethods.length);
      
      if (signInMethods.length === 0) {
        // Email is not registered
        console.log('❌ Email not registered in Firebase');
        Toast.show(ToastError('No account found with this email address'));
        setLoading(false);
        return;
      }

      console.log('✅ Email is registered, proceeding to send password reset email');
      
      // Email is registered, send password reset email
      console.log('📤 Sending password reset email to:', normalizedEmail);
      await sendPasswordResetEmail(auth, normalizedEmail);
      console.log('✅ Password reset email sent successfully');
      
      // Navigate to ForgotPasswordLinkSent screen
      console.log('🧭 Navigating to ForgotPasswordLinkSent screen');
      NavigationService.navigate('ForgotPasswordLinkSent', {
        email: email,
      });
      
      // Show alert with Gmail option
      console.log('📱 Scheduling alert to show in 500ms');
      setTimeout(() => {
        console.log('📱 Showing email sent alert');
        showEmailSentAlert(email);
      }, 500);
      
    } catch (error) {
      console.log('❌ Password reset error occurred:');
      console.log('Error code:', error.code);
      console.log('Error message:', error.message);
      console.log('Full error object:', error);
      
      let errorMessage = 'Failed to send reset email';
      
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
      
      console.log('📱 Showing error toast:', errorMessage);
      Toast.show(ToastError(errorMessage));
    } finally {
      console.log('🏁 Setting loading to false');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={gStyle.safeAreaImgBg}>
      <StatusBar backgroundColor={Colors.appBgColor} />
      <Header back={true} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Metrix.VerticalSize(70),
            }}>
            <AuthScreensTitle
              title={'Forgot Password?'}
              description={'Please enter your Email Address'}
            />
          </View>
          <View style={{marginTop: Metrix.VerticalSize(40)}}>
            <View style={{}}>
              <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
                Email Address
              </Text>
              <TextField
                value={email}
                onChangeText={text => setEmail(text)}
                placeholder={'johnmarston@gmail.com'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>

            <View style={gStyle.marginTop20}>
              <Button 
                buttonText={loading ? 'Sending...' : 'Confirm'} 
                onPress={confirm}
                disabled={loading}
              />
            </View>
            {/* <View style={{ marginTop: Metrix.VerticalSize(10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: Colors.secondary, fontFamily: fonts.Medium, color: Colors.textLightColor }}>Expires In 3:20</Text>

              <TouchableOpacity>
                <Text style={{ color: Colors.primary, fontFamily: fonts.Medium }}>Resend Code</Text>
              </TouchableOpacity>
            </View> */}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  loginTextContainer: {
    marginBottom: Metrix.VerticalSize(20),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgetPassword: {flexDirection: 'row', justifyContent: 'flex-end'},
  textInputCont: {
    marginVertical: Metrix.VerticalSize(15),
    height: Metrix.VerticalSize(48),
  },
  otpTextInputStyle: {
    backgroundColor: Colors.secondary,
    borderRadius: 10,
    color: Colors.white,
    height: Metrix.VerticalSize(55),
    width: Metrix.HorizontalSize(50),
    marginHorizontal: Metrix.HorizontalSize(5),
    borderWidth: 1,
    borderColor: Colors.lighGray,
  },
  registerContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginVertical: Metrix.VerticalSize(20),
  },
  orContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    backgroundColor: Colors.darkGray,
    height: Metrix.VerticalSize(1),
    width: '45%',
  },
  or: {
    fontFamily: fonts.Regular,
    marginHorizontal: Metrix.HorizontalSize(10),
  },
  socialContainer: {
    marginVertical: Metrix.VerticalSize(20),
  },
});
