/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
/* eslint-disable react-hooks/exhaustive-deps */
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
import {Header, TextField} from '../../components';
import {Colors, Icons, Metrix, NavigationService} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';

const EventPreview = () => {
  const route = useRoute();
  const [eventData, setEventData] = useState(null);

  const [eventName, setEventName] = useState('');
  const [description, setDescription] = useState('');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [eventType, setEventType] = useState('');
  const [ticketPrice, setTicketPrice] = useState('66');
  const [imageUrl, setImageUrl] = useState(
    'https://loremflickr.com/cache/resized/65535_53788209569_a2eb2a2e34_320_240_nofilter.jpg',
  );

  useEffect(() => {
    const e = route?.params?.event;
    console.log('EventPreview received event data:', e);
    if (e) {
      setEventData(e); // Store the full event data
      setEventName(e?.name || '');
      setDescription(e?.description || '');
      setVenue(e?.location || e?.venue || '');
      setDate(e?.startDate || e?.date || '');
      setTime(e?.startTime || e?.time || '');
      setEventType(e?.eventType || e?.type || '');
      setTicketPrice(String(e?.ticketPrice || e?.price || '66'));
      setImageUrl(e?.imageUrl || e?.image || imageUrl);
    } else {
      console.log('No event data received in EventPreview');
    }
  }, [route]);
  
  const handleEditPress = () => {
    console.log('Edit icon clicked!');
    console.log('EventData state:', eventData);
    console.log('Route params:', route?.params);
    
    // Use eventData from state, or fallback to route params
    const dataToEdit = eventData || route?.params?.event;
    
    if (dataToEdit) {
      console.log('Edit icon pressed in EventPreview, navigating to AddNewEvent with data:', dataToEdit);
      NavigationService.navigate('AddNewEvent', {
        editMode: true,
        eventData: dataToEdit,
      });
    } else {
      console.log('No event data available to edit!');
    }
  };

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <Header
        back={true}
        title={eventName || 'Event Name'}
        right={
          <TouchableOpacity
            onPress={handleEditPress}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              height: Metrix.VerticalSize(35),
              width: Metrix.VerticalSize(35),
              borderRadius: 30,
              backgroundColor: Colors.primary,
            }}>
            <Icons.FontAwesome
              name={'pencil-square-o'}
              size={Metrix.customFontSize(20)}
              color={Colors.white}
            />
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
          paddingBottom: Metrix.VerticalSize(100),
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
              value={venue}
              onChangeText={text => setVenue(text)}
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
          paddingHorizontal: Metrix.HorizontalSize(29),
          position: 'absolute',
          bottom: Metrix.VerticalSize(30),
          width: '100%',
          zIndex: 10,
        }}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => NavigationService.navigate('Checkout', {eventData: eventData || {
            name: eventName,
            description,
            location: venue,
            date,
            time,
            eventType,
            price: ticketPrice,
            imageUrl
          }})}
          style={{
            borderRadius: 16,
            paddingHorizontal: Metrix.HorizontalSize(8),
            paddingVertical: Metrix.VerticalSize(8),
            backgroundColor: Colors.primary,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View
            style={{
              backgroundColor: Colors.secondary,
              borderRadius: 12,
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
              color: Colors.black,
              fontFamily: fonts.Bold,
              fontSize: Metrix.customFontSize(16),
            }}>
            Purchase Ticket
          </Text>
          <View
            style={{
              backgroundColor: Colors.secondary,
              borderRadius: 12,
              justifyContent: 'center',
              alignItems: 'center',
              height: Metrix.VerticalSize(60),
              width: Metrix.VerticalSize(60),
            }}>
            <Icons.AntDesign
              name={'shoppingcart'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default EventPreview;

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
