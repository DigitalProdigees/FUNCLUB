/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import gStyle from '../styles';
import {Colors, Icons, Images, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';

const ProgressBar = ({step = 2, total = 4, label = 'Complete Payment'}) => {
  const width = (step / total) * 100 + '%';
  return (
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
        {label}
      </Text>
      <View style={{height: 6, borderRadius: 6, backgroundColor: '#868686'}}>
        <View
          style={{
            height: 6,
            borderRadius: 6,
            width,
            backgroundColor: Colors.white,
          }}
        />
      </View>
    </View>
  );
};

const BankCard = ({selected = false}) => {
  return (
    <View
      style={{
        borderRadius: 18,
        padding: Metrix.VerticalSize(18),
        marginVertical: Metrix.VerticalSize(10),
        backgroundColor: selected ? Colors.primary : Colors.appBgColor,
        borderWidth: selected ? 0 : 1,
        borderColor: Colors.primary,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            source={Images.mastercard}
            style={{height: 28, width: 44, marginRight: 12}}
          />
          <View>
            <Text
              style={{
                color: Colors.white,
                fontSize: Metrix.customFontSize(19),
                fontFamily: fonts.Medium,
              }}>
              1234 **** **** 0279
            </Text>
            <View style={{flexDirection: 'row', marginTop: 4}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>
                Scotia Bank
              </Text>
              <Text
                style={{
                  color: Colors.white,
                  marginLeft: 20,
                  fontFamily: fonts.Medium,
                }}>
                02/27
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            height: 18,
            width: 18,
            borderRadius: 7,
            borderWidth: selected ? 0 : 2,
            borderColor: Colors.white,
            backgroundColor: selected ? 'transparent' : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {selected ? (
            <Image
              source={Images.selected}
              style={{height: 24, width: 24, borderRadius: 6}}
              resizeMode={'contain'}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
};

const ActionRow = ({title, filled = false, onPress}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        borderRadius: 18,
        paddingVertical: Metrix.VerticalSize(18),
        paddingHorizontal: Metrix.HorizontalSize(18),
        marginVertical: Metrix.VerticalSize(10),
        backgroundColor: filled ? Colors.primary : 'transparent',
        borderWidth: filled ? 0 : 1,
        borderColor: Colors.primary,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text
          style={{
            color: Colors.white,
            fontFamily: fonts.Medium,
            fontSize: Metrix.customFontSize(16),
          }}>
          {title}
        </Text>
        <Icons.AntDesign name={'pluscircleo'} size={18} color={Colors.white} />
      </View>
    </TouchableOpacity>
  );
};

const CheckoutStepTwo = () => {
  const route = useRoute();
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

      <ProgressBar step={2} total={4} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
          paddingBottom: Metrix.VerticalSize(120),
        }}
        style={styles.mainContainer}>
        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(22),
            fontFamily: fonts.Medium,
            marginBottom: Metrix.VerticalSize(10),
            marginTop: 30,
          }}>
          Existing Bank Account
        </Text>

        <BankCard selected={true} />
        <BankCard selected={false} />

        <ActionRow title={'Add Bank'} filled={true} onPress={() => {}} />

        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(22),
            fontFamily: fonts.Medium,
            marginTop: Metrix.VerticalSize(10),
            marginBottom: Metrix.VerticalSize(10),
          }}>
          Connect Stripe
        </Text>

        <ActionRow title={'Connect'} filled={false} onPress={() => {}} />
      </ScrollView>

      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
        }}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => NavigationService.navigate('CheckoutStepThree', {eventData})}
          style={{
            borderRadius: 16,
            paddingVertical: Metrix.VerticalSize(16),
            backgroundColor: Colors.primary,
            alignItems: 'center',
          }}>
          <Text style={{color: Colors.black, fontFamily: fonts.Bold}}>Pay</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutStepTwo;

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
});
