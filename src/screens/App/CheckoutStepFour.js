/* eslint-disable prettier/prettier */
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import gStyle from '../styles';
import {Colors, Metrix, NavigationService, Icons, db} from '../../config';
import {fonts} from '../../config/Constants';
import {useRoute} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {ref, push, set} from 'firebase/database';
import Toast from 'react-native-toast-message';

const DashedBox = ({label, value}) => (
  <View style={{width: '48%', marginVertical: Metrix.VerticalSize(10)}}>
    <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>{label}</Text>
    <View
      style={{
        padding: Metrix.VerticalSize(8),
        marginTop: Metrix.VerticalSize(6),
        paddingHorizontal: Metrix.HorizontalSize(12),
        borderStyle: 'dashed',
        borderRadius: 12,
        borderWidth: 1,
        paddingVertical: 9,
        borderColor: Colors.lighGray,
      }}>
      <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
        {value}
      </Text>
    </View>
  </View>
);

const CheckoutStepFour = () => {
  const route = useRoute();
  const [bookingCompleted, setBookingCompleted] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const currentUser = useSelector(state => state?.AuthReducer?.user);
  
  // Get event data from route params
  const eventData = route?.params?.eventData;

  // Generate random TID
  const generateRandomTID = () => {
    return Math.floor(Math.random() * 1000000000000).toString();
  };

  // Auto-complete booking when screen loads
  useEffect(() => {
    const autoCompleteBooking = async () => {
      if (!currentUser?.uid) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'User not authenticated. Please login again.',
        });
        return;
      }

      if (!eventData) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Event data not found.',
        });
        return;
      }

      try {
        const booking = {
          ...eventData,
          bookingDate: new Date().toISOString(),
          bookingId: generateRandomTID(),
          userId: currentUser.uid,
          userEmail: currentUser.email,
          status: 'confirmed',
          paymentStatus: 'completed',
          tid: generateRandomTID(),
        };

        // Save to user's booked events
        const userBookedEventsRef = ref(db, `bookedEvents/${currentUser.uid}/events`);
        const newBookingRef = push(userBookedEventsRef, booking);

        console.log('Event booked successfully with ID:', newBookingRef.key);
        setBookingData(booking);
        setBookingCompleted(true);

        // Show success toast with event details
        Toast.show({
          type: 'success',
          text1: 'Booking Completed!',
          text2: `${eventData.name || eventData.eventName} at ${eventData.location || eventData.venue} on ${eventData.date || eventData.startDate}`,
          visibilityTime: 4000,
        });

      } catch (error) {
        console.error('Error booking event:', error);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Failed to book event. Please try again.',
        });
      }
    };

    autoCompleteBooking();
  }, [currentUser?.uid, eventData]);

  const handleDownloadPDF = () => {
    // Handle PDF download logic here
    Toast.show({
      type: 'info',
      text1: 'Download',
      text2: 'PDF download feature coming soon!',
    });
  };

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
            textAlign: 'center',
            fontFamily: fonts.Light,
          }}>
          Get your Ticket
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
              width: '100%',
              backgroundColor: Colors.white,
            }}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
          paddingBottom: Metrix.VerticalSize(120),
        }}
        style={styles.mainContainer}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: Metrix.VerticalSize(10),
          }}>
          <DashedBox label={'Name of Event'} value={eventData?.name || eventData?.eventName || 'Event Name'} />
          <DashedBox label={'Venue'} value={eventData?.location || eventData?.venue || 'Venue'} />
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <DashedBox label={'Date & Time'} value={eventData?.date || eventData?.startDate || 'Date'} />
          <DashedBox label={'Event Type'} value={eventData?.eventType || eventData?.type || 'Event Type'} />
        </View>

        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(22),
            textAlign: 'center',
            fontFamily: fonts.Bold,
            marginTop: Metrix.VerticalSize(10),
          }}>
          Ticket
        </Text>

        <View
          style={{
            paddingVertical: Metrix.VerticalSize(16),
            marginTop: Metrix.VerticalSize(10),
            backgroundColor: Colors.secondary,
            paddingHorizontal: Metrix.HorizontalSize(12),
            borderStyle: 'dashed',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: Colors.white,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: Colors.white,
              fontFamily: fonts.Bold,
              fontSize: Metrix.customFontSize(16),
              left: '310%',
            }}>
            TID: {bookingData?.tid || 'Generating...'}
          </Text>
          <Icons.Feather
            name={'copy'}
            size={Metrix.customFontSize(20)}
            color={Colors.white}
          />
        </View>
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
          onPress={handleDownloadPDF}
          style={{
            borderRadius: 16,
            paddingVertical: Metrix.VerticalSize(16),
            backgroundColor: Colors.primary,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
          }}>
          <Icons.Feather
            name={'download'}
            size={Metrix.customFontSize(18)}
            color={Colors.black}
          />
          <Text
            style={{
              color: Colors.black,
              fontFamily: fonts.Bold,
              marginLeft: 8,
            }}>
            Download PDF
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutStepFour;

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
