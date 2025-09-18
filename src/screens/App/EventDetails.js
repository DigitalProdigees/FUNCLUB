/* eslint-disable react-native/no-inline-styles */
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import gStyle from '../styles';
import {Button, Header, TextField} from '../../components';
import {AppData, Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';

const EventDetails = () => {
  const route = useRoute();

  const [eventName, setEventName] = useState('');
  const [description, setDescription] = useState('');
  const [vanue, setVanue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [eventType, setEventType] = useState('');
  const [ticketPrice, setTicketPrice] = useState('66');
  const [imageUrl, setImageUrl] = useState(
    'https://loremflickr.com/cache/resized/65535_53788209569_a2eb2a2e34_320_240_nofilter.jpg',
  );

  useEffect(() => {
    const e = route?.params?.event;
    if (e) {
      setEventName(e?.name || '');
      setDescription(e?.description || '');
      setVanue(e?.venue || '');
      setDate(e?.date || '');
      setTime(e?.time || '');
      setEventType(e?.type || '');
      setTicketPrice(String(e?.price ?? '66'));
      setImageUrl(e?.image || imageUrl);
    }
  }, [route]);

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <Header
        back={true}
        title={eventName || 'Event Name'}
        right={
          <TouchableOpacity
            onPress={() => {}}
            style={{
              height: Metrix.VerticalSize(36),
              width: Metrix.VerticalSize(36),
              borderRadius: 36,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: Colors.white,
            }}>
            <Icons.FontAwesome
              name={'pencil'}
              size={Metrix.customFontSize(16)}
              color={Colors.black}
            />
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
          paddingBottom: Metrix.VerticalSize(70),
        }}
        style={styles.mainContainer}>
        <View
          style={{
            marginTop: Metrix.VerticalSize(10),
            borderRadius: 20,
            borderWidth: 1,
            borderColor: Colors.primary,
            borderStyle: 'dashed',
          }}>
          <Image
            resizeMode={'stretch'}
            source={{uri: imageUrl}}
            style={{height: Metrix.VerticalSize(180), borderRadius: 20}}
          />
        </View>

        <View style={{paddingHorizontal: Metrix.HorizontalSize(10)}}>
          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Name of Event
            </Text>
            <TextField
              value={eventName}
              onChangeText={text => setEventName(text)}
              placeholder={'Bridal Party'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                borderColor: Colors.lighGray,
                borderWidth: 1,
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Venue
            </Text>
            <TextField
              value={vanue}
              onChangeText={text => setVanue(text)}
              placeholder={'CB8'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                borderColor: Colors.lighGray,
                borderWidth: 1,
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Date
            </Text>
            <TextField
              value={date}
              onChangeText={text => setDate(text)}
              placeholder={'12 FEB'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                borderColor: Colors.lighGray,
                borderWidth: 1,
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Time
            </Text>
            <TextField
              value={time}
              onChangeText={text => setTime(text)}
              placeholder={'04:51 pm'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                borderColor: Colors.lighGray,
                borderWidth: 1,
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Event Type
            </Text>
            <TextField
              value={eventType}
              onChangeText={text => setEventType(text)}
              placeholder={'Private'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                borderColor: Colors.lighGray,
                borderWidth: 1,
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
              Description
            </Text>
            <TextField
              value={description}
              onChangeText={text => setDescription(text)}
              multiline={true}
              placeholder={'Testing'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                borderColor: Colors.lighGray,
                borderWidth: 1,
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
                height: Metrix.VerticalSize(100),
              }}
            />
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(75),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
          marginTop: Metrix.VerticalSize(30),
        }}>
        <View
          style={{
            borderRadius: 12,
            paddingHorizontal: Metrix.HorizontalSize(8),
            paddingVertical: Metrix.VerticalSize(8),
            backgroundColor: Colors.secondary,
            borderWidth: 1,
            borderStyle: 'dashed',
            borderColor: Colors.primary,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: Colors.primary,
              borderRadius: 8,
              justifyContent: 'center',
              alignItems: 'center',
              height: Metrix.VerticalSize(60),
              width: Metrix.VerticalSize(60),
            }}>
            <Text
              style={{
                color: Colors.white,
                fontFamily: fonts.Bold,
                fontSize: Metrix.customFontSize(18),
              }}>
              ${ticketPrice}
            </Text>
          </View>
          <Text
            style={{
              color: Colors.white,
              fontFamily: fonts.Bold,
              left: 25,
              fontSize: 15,
            }}>
            Ticket Price
          </Text>
          <View style={{width: Metrix.VerticalSize(60)}} />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EventDetails;

const styles = StyleSheet.create({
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
