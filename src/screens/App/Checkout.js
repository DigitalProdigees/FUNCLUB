import {ScrollView, StyleSheet, Text, View, SafeAreaView, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {Button, TextField} from '../../components';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';

const Checkout = () => {
  const route = useRoute();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Get event data from route params
  const eventData = route?.params?.eventData;

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      {/* Custom Header with centered title */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => NavigationService.goBack()}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          style={{
            position: 'absolute',
            left: Metrix.HorizontalSize(20),
            zIndex: 10,
            padding: 5,
          }}>
          <View style={gStyle.shadowContainer}>
            <Icons.Entypo
              name={'chevron-thin-left'}
              size={Metrix.customFontSize(14)}
              color={Colors.black}
            />
          </View>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>
      </View>

      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          marginTop: Metrix.VerticalSize(20),
        }}>
        <Text
          style={{
            color: Colors.white,
            marginBottom: Metrix.VerticalSize(10),
            textAlign: 'center',
            fontFamily: fonts.Light,
          }}>
          Fill Your Details
        </Text>

        <View style={{height: 5, borderRadius: 5, backgroundColor: '#868686'}}>
          <View
            style={{
              height: 5,
              borderRadius: 5,
              // 4 total steps → 25% per step. This screen is step 1.
              width: (1 / 4) * 100 + '%',
              backgroundColor: 'white',
            }}
          />
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
        }}
        style={styles.mainContainer}>
        <View style={{marginVertical: Metrix.VerticalSize(10)}}>
          <View style={{}}>
            <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
              Full Name
            </Text>
            <TextField
              value={name}
              onChangeText={text => setName(text)}
              placeholder={'John Martin'}
              style={{marginTop: Metrix.VerticalSize(10)}}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(10)}}>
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

          <View style={{marginTop: Metrix.VerticalSize(10)}}>
            <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>
              Phone
            </Text>
            <TextField
              value={phone}
              onChangeText={text => setPhone(text)}
              placeholder={'+190242343'}
              style={{marginTop: Metrix.VerticalSize(10)}}
            />
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
          marginTop: Metrix.VerticalSize(30),
        }}>
        <Button
          buttonText={'Next'}
          onPress={() => NavigationService.navigate('CheckoutStepTwo', {eventData})}
        />
      </View>
    </SafeAreaView>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(16),
    marginBottom: 20,
    position: 'relative',
  },
  headerTitle: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(24),
    color: Colors.primary,
  },
  mainContainer: {
    marginBottom: Metrix.VerticalSize(40),
    borderRadius: 12,
  },
  textStyle: {
    color: Colors.textLightGray,
    fontSize: Metrix.customFontSize(14),
    fontFamily: fonts.Regular,
    lineHeight: Metrix.VerticalSize(20),
  },
});
