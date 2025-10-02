/* eslint-disable prettier/prettier */
import {StyleSheet, Text, TouchableOpacity, View, SafeAreaView} from 'react-native';
import React, {useState} from 'react';
import gStyle from '../styles';
import {TextField} from '../../components';
import {Colors, Metrix, NavigationService, Icons} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';

const CheckoutStepThree = () => {
  const route = useRoute();
  const [holderName, setHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expire, setExpire] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  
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

      {/* Progress bar: step 3 of 4 */}
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          marginTop: Metrix.VerticalSize(20),
        }}>
        <Text
          style={{
            color: Colors.white,
            textAlign: 'center',
            fontFamily: fonts.Light,
          }}>
          Complete Payment
        </Text>
        <View
          style={{
            height: 6,
            borderRadius: 6,
            backgroundColor: '#868686',
            marginTop: 10,
          }}>
          <View
            style={{
              height: 6,
              borderRadius: 6,
              width: '75%',
              backgroundColor: Colors.white,
            }}
          />
        </View>
      </View>

      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
        }}>
        <Text style={styles.label}>Card Holder Name</Text>
        <TextField
          placeholder="Priscilla Burch"
          value={holderName}
          onChangeText={setHolderName}
          placeholderTextColor="#C9C9C9"
          style={styles.inputDashed}
        />

        <Text style={styles.label}>Card Number</Text>
        <TextField
          value={''}
          placeholder="1234-5678-9101-1121"
          placeholderTextColor="#C9C9C9"
          onChangeText={setCardNumber}
          keyboardType={'number-pad'}
          style={styles.inputDashed}
        />

        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Expire Date</Text>
            <TextField
              value={expire}
              placeholder="12/34"
              placeholderTextColor="#C9C9C9"
              onChangeText={setExpire}
              keyboardType={'numbers-and-punctuation'}
              style={styles.inputDashed}
            />
          </View>
          <View style={styles.col}>
            <Text style={styles.label}>CVV</Text>
            <TextField
              value={cvv}
              placeholder="123"
              placeholderTextColor="#C9C9C9"
              onChangeText={setCvv}
              keyboardType={'number-pad'}
              style={styles.inputDashed}
            />
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setSaveCard(!saveCard)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: Metrix.VerticalSize(10),
          }}>
          <View
            style={{
              height: Metrix.VerticalSize(18),
              width: Metrix.VerticalSize(18),
              borderRadius: 3,
              borderColor: Colors.white,
              backgroundColor: saveCard ? Colors.primary : '#868686',
              marginRight: 8,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {saveCard ? (
              <Icons.MaterialIcons
                name={'check'}
                size={Metrix.customFontSize(14)}
                color={'white'}
              />
            ) : null}
          </View>
          <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
            Save card details
          </Text>
        </TouchableOpacity>
      </View>

      {/* Fixed bottom total + pay button */}
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View>
            <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>
              Total
            </Text>
            <Text
              style={{
                color: Colors.white,
                fontFamily: fonts.Bold,
                fontSize: Metrix.customFontSize(32),
              }}>
              $66
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => NavigationService.navigate('CheckoutStepFour', {eventData})}
            style={{
              borderRadius: 16,
              paddingVertical: Metrix.VerticalSize(16),
              paddingHorizontal: Metrix.HorizontalSize(24),
              backgroundColor: Colors.primary,
              alignItems: 'center',
            }}>
            <Text style={{color: Colors.black, fontFamily: fonts.Bold}}>
              Pay & Confirm
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutStepThree;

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
  label: {
    color: Colors.white,
    fontFamily: fonts.Medium,
    marginTop: Metrix.VerticalSize(14),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  col: {
    width: '48%',
  },
  inputDashed: {
    marginTop: Metrix.VerticalSize(10),
    borderColor: Colors.white,
    borderWidth: 1,
    backgroundColor: 'transparent',
    borderRadius: 16,
  },
});
