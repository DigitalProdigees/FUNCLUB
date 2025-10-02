import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {Colors, Icons, Metrix, NavigationService, db} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {DottedCard} from '../../components';
import {ref, get, onValue, off} from 'firebase/database';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const EventCard = ({event}) => {
  if (!event) return null;

  const handleViewDetails = () => {
    NavigationService.navigate('EventPreview', {
      eventData: event,
      viewMode: true
    });
  };

  return (
    <View style={{marginVertical: Metrix.VerticalSize(-10)}}>
      <DottedCard
        cardStyle={{borderColor: Colors.primary, marginBottom: Metrix.VerticalSize(35)}}
        onPress={() => {}} // Disable card press
        children={
          <View style={{}}>
            <View
              style={{
                paddingHorizontal: Metrix.HorizontalSize(-10),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}>
                <View style={{flex: 1, marginRight: Metrix.HorizontalSize(10)}}>
                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(14), flex: 1}}>
                      {event.name || 'Event Name'}
                    </Text>
                    {event.bookingDate && (
                      <Text style={{
                        color: Colors.primary,
                        fontFamily: fonts.Medium,
                        fontSize: Metrix.customFontSize(9),
                        marginLeft: 10
                      }}>
                        Booked: {new Date(event.bookingDate).toLocaleDateString()}
                      </Text>
                    )}
                  </View>
                  
                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5}}>
                    <Text style={{color: Colors.lighGray, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(10)}}>
                      Location: {event.location || 'N/A'}
                    </Text>
                    <Text style={{
                      color: event.status === 'confirmed' ? Colors.primary : Colors.lighGray,
                      fontFamily: fonts.Medium,
                      fontSize: Metrix.customFontSize(10),
                      marginLeft: 10
                    }}>
                      Status: {event.status?.toUpperCase() || 'CONFIRMED'}
                    </Text>
                  </View>
                 
                  <Text style={{color: Colors.lighGray, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(10)}}>
                    Price: ${event.ticketPrice || event.price || 'Free'}
                  </Text>
                </View>

            </View>
          </View>
        }
      />
    </View>
  );
};

const BookedEvents = () => {
  const [bookedEvents, setBookedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector(state => state?.AuthReducer?.user);

  // Fetch user's booked events from Firebase
  const fetchBookedEvents = async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching booked events for user:', user.uid);
      
      // Query booked events by userId
      const bookedEventsRef = ref(db, `bookedEvents/${user.uid}/events`);
      
      const snapshot = await get(bookedEventsRef);
      const fetchedEvents = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('Booked events data:', data);
        
        // Convert object to array and add the key as id
        Object.keys(data).forEach((key) => {
          fetchedEvents.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by bookingDate descending (newest first)
        fetchedEvents.sort((a, b) => {
          const dateA = new Date(a.bookingDate || 0);
          const dateB = new Date(b.bookingDate || 0);
          return dateB - dateA;
        });
        
        console.log('Fetched booked events:', fetchedEvents.length);
      } else {
        console.log('No booked events found for this user');
      }
      
      setBookedEvents(fetchedEvents);
    } catch (error) {
      console.error('Error fetching booked events:', error);
      console.error('Error details:', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Set up real-time listener
  useEffect(() => {
    if (!user?.uid) {
      setBookedEvents([]);
      setLoading(false);
      return;
    }

    const bookedEventsRef = ref(db, `bookedEvents/${user.uid}/events`);
    
    const unsubscribe = onValue(bookedEventsRef, (snapshot) => {
      const fetchedEvents = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        
        Object.keys(data).forEach((key) => {
          fetchedEvents.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by bookingDate descending (newest first)
        fetchedEvents.sort((a, b) => {
          const dateA = new Date(a.bookingDate || 0);
          const dateB = new Date(b.bookingDate || 0);
          return dateB - dateA;
        });
      }
      
      setBookedEvents(fetchedEvents);
      setLoading(false);
    }, (error) => {
      console.error('Real-time listener error:', error);
      setBookedEvents([]);
      setLoading(false);
    });

    return () => {
      off(bookedEventsRef, 'value', unsubscribe);
    };
  }, [user?.uid]);

  // Fetch events when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchBookedEvents();
    }, [user?.uid])
  );

  const renderHeader = () => (
    <View style={{marginVertical: Metrix.VerticalSize(20)}}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
        <View style={{flex: 1}}>
          <Text
            style={{
              color: Colors.white,
              fontSize: Metrix.customFontSize(18),
              fontFamily: fonts.Medium,
            }}>
            My Booked Events
          </Text>
          <Text
            style={{
              color: Colors.lighGray,
              fontSize: Metrix.customFontSize(12),
              fontFamily: fonts.Light,
              marginTop: 5,
            }}>
            View and manage your event bookings
          </Text>
        </View>
      </View>
    </View>
  );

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
          <Text style={styles.headerTitle}>Booked Events</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading your bookings...</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingBottom: Metrix.VerticalSize(20),
          }}
          ListHeaderComponent={renderHeader}
          data={bookedEvents}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => <EventCard event={item} />}
          keyExtractor={item => item?.id?.toString()}
          ListEmptyComponent={
            <View style={{justifyContent: 'center', alignItems: 'center', marginTop: 50}}>
              <Text
                style={{
                  fontFamily: fonts.Bold,
                  color: Colors.white,
                  fontSize: Metrix.customFontSize(22),
                  textAlign: 'center',
                }}>
                No Booked Events Yet
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Light,
                  color: Colors.lighGray,
                  fontSize: Metrix.customFontSize(14),
                  textAlign: 'center',
                  marginTop: 10,
                }}>
                Book your first event to see it here!
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default BookedEvents;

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(100),
  },
  loadingText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
    color: Colors.white,
    marginTop: Metrix.VerticalSize(20),
    textAlign: 'center',
  },
});
