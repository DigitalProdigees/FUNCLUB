import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Metrix, NavigationService } from '../../config';
import { fonts, nameValidityCheck, ToastError } from '../../config/Constants';
import { AuthScreensTitle, Button, Header, TextField } from '../../components';
import Toast from 'react-native-toast-message';
import { useDispatch } from 'react-redux';
import { AuthMiddleware } from '../../redux/Middlewares';

const CompleteYourProfile = ({ route }) => {

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');

  const dispatch = useDispatch();

  const { token } = route?.params;

  const confirm = () => {
    if (!name || !username) {
      return Toast.show(ToastError('All Fields are required'));
    }

    if (!nameValidityCheck(name)) {
      return Toast.show(ToastError('Please enter the correct Name'));
    }

    const profileData = { name, username }
    dispatch(AuthMiddleware.CompleteProfile({ payload: profileData, token }));

  }

  return (
    <SafeAreaView style={gStyle.safeAreaImgBg}>
      <StatusBar backgroundColor={'transparent'} translucent={true} onBackPress={() => NavigationService.resetStack("AuthStack")} />
      <Header back={true} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: Metrix.HorizontalSize(20) }}>
          <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: Metrix.VerticalSize(70) }}>
            <AuthScreensTitle title={'Complete your Profile'} description={'Enter your Name and Username to Complete your Account on FunClub'} />
          </View>
          <View style={{ marginTop: Metrix.VerticalSize(40) }}>
            <View style={{}}>
              <Text style={{ color: Colors.primary, fontFamily: fonts.Light }}>Full Name</Text>
              <TextField
                value={name}
                onChangeText={text => setName(text)}
                placeholder={'John Martin'}
                style={{ marginTop: Metrix.VerticalSize(10) }}
              />
            </View>

            <View style={{ marginTop: Metrix.VerticalSize(10) }}>
              <Text style={{ color: Colors.primary, fontFamily: fonts.Light }}>Username</Text>
              <TextField
                value={username}
                onChangeText={text => setUsername(text)}
                placeholder={'johnmarston'}
                style={{ marginTop: Metrix.VerticalSize(10) }}
              />
            </View>

            <View style={gStyle.marginTop20}>
              <Button
                buttonText={'Confirm'}
                onPress={confirm}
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
  )
}

export default CompleteYourProfile;

const styles = StyleSheet.create({
  loginTextContainer: {
    marginBottom: Metrix.VerticalSize(20),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  forgetPassword: { flexDirection: 'row', justifyContent: 'flex-end' },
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
    alignItems: 'center'
  },
  line: {
    backgroundColor: Colors.darkGray,
    height: Metrix.VerticalSize(1),
    width: '45%'
  },
  or: {
    fontFamily: fonts.Regular,
    marginHorizontal: Metrix.HorizontalSize(10)
  },
  socialContainer: {
    marginVertical: Metrix.VerticalSize(20)
  }
})