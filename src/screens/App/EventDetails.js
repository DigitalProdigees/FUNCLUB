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
  const [eventData, setEventData] = useState(null);

  const [eventName, setEventName] = useState('');
  const [description, setDescription] = useState('');
  const [vanue, setVanue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [eventType, setEventType] = useState('');
  const [category, setCategory] = useState('');
  const [timeZone, setTimeZone] = useState('');
  const [ticketPrice, setTicketPrice] = useState('0');
  const [imageUrl, setImageUrl] = useState(
    'https://loremflickr.com/cache/resized/65535_53788209569_a2eb2a2e34_320_240_nofilter.jpg',
  );

  useEffect(() => {
    const e = route?.params?.event;
    console.log('Event received in EventDetails:', e);
    if (e) {
      setEventData(e); // Store the full event data for editing
      setEventName(e?.name || '');
      setDescription(e?.description || '');
      setVanue(e?.location || ''); // location from database
      setCategory(e?.category || '');
      setTimeZone(e?.timeZone || '');
      // Combine start and end dates
      const dateString = e?.startDate && e?.endDate 
        ? `${e.startDate} - ${e.endDate}` 
        : (e?.startDate || '');
      setDate(dateString);
      // Combine start and end times
      const timeString = e?.startTime && e?.endTime 
        ? `${e.startTime} - ${e.endTime}` 
        : (e?.startTime || '');
      setTime(timeString);
      setEventType(e?.eventType || '');
      setTicketPrice(String(e?.ticketPrice || '0'));
      // Use imageUrl if available (though we're not storing it)
      if (e?.imageUrl) {
        setImageUrl(e.imageUrl);
      }
    }
  }, [route]);
  
  const handleEditPress = () => {
    console.log('Edit icon clicked in EventDetails!');
    console.log('EventData state:', eventData);
    console.log('EventData.id:', eventData?.id);
    
    // Use eventData from state, or fallback to route params
    const dataToEdit = eventData || route?.params?.event;
    
    if (dataToEdit) {
      console.log('Navigating to AddNewEvent with data:', dataToEdit);
      console.log('Event ID being passed:', dataToEdit.id);
      
      if (!dataToEdit.id) {
        console.error('WARNING: Event ID is missing! Update will fail.');
      }
      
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
            activeOpacity={0.7}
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
              Category
            </Text>
            <TextField
              value={category}
              onChangeText={text => setCategory(text)}
              placeholder={'Concerts'}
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
              Time Zone
            </Text>
            <TextField
              value={timeZone}
              onChangeText={text => setTimeZone(text)}
              placeholder={'GMT-05:00 (Eastern Time)'}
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
