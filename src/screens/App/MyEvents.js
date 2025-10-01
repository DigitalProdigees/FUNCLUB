import {FlatList, TouchableOpacity, StyleSheet, Text, View, SafeAreaView, ActivityIndicator} from 'react-native';
import React, {useState, useEffect} from 'react';
import gStyle from '../styles';
import {DottedCard} from '../../components';
import {Colors, Icons, Metrix, NavigationService, db} from '../../config';
import {fonts} from '../../config/Constants';
import {ref, query, orderByChild, equalTo, get} from 'firebase/database';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const ContestCard = ({event}) => {
  if (!event) return null;
  
  const handleCardPress = () => {
    console.log('Card pressed, navigating to EventDetails with event:', event);
    NavigationService.navigate('EventDetails', {event});
  };
  
  const handleIconPress = (e) => {
    // Stop propagation to prevent card press
    e.stopPropagation();
    console.log('Edit icon pressed for event:', event.name);
    // Navigate to AddNewEvent with event data for editing
    NavigationService.navigate('AddNewEvent', {
      editMode: true,
      eventData: event,
    });
  };
  
  return (
    <View style={{marginVertical: Metrix.VerticalSize(10)}}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleCardPress}>
        <DottedCard
          clickable={true}
          cardStyle={{borderColor: Colors.primary}}
          children={
            <View
              style={{
                paddingHorizontal: Metrix.HorizontalSize(-10),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <Text 
                  style={{
                    color: Colors.white, 
                    fontFamily: fonts.Medium,
                    fontSize: Metrix.customFontSize(16),
                    marginBottom: Metrix.VerticalSize(5),
                  }}
                  numberOfLines={1}>
                  {event.name || 'Untitled Event'}
                </Text>
                
                {/* Location and Date on same line */}
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <Text
                    style={{
                      color: Colors.lighGray, 
                      fontFamily: fonts.Light,
                      fontSize: Metrix.customFontSize(13),
                      flex: 1,
                    }}
                    numberOfLines={1}>
                    {event.location || 'No location'}
                  </Text>
                  
                  <View style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Text
                      style={{
                        color: Colors.primary, 
                        fontFamily: fonts.Medium,
                        fontSize: Metrix.customFontSize(13),
                        marginRight:'40%'
                      }}>
                      {event.startDate || 'No date'}
                    </Text>
                  </View>
                </View>
              </View>
              
              <TouchableOpacity
                onPress={handleIconPress}
                activeOpacity={0.7}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: Metrix.VerticalSize(30),
                  width: Metrix.VerticalSize(30),
                  borderRadius: 30,
                  backgroundColor: Colors.primary,
                  marginLeft: Metrix.HorizontalSize(10),
                }}>
                <Icons.FontAwesome
                  name={'pencil-square-o'}
                  size={Metrix.customFontSize(18)}
                  color={Colors.white}
                />
              </TouchableOpacity>
            </View>
          }
        />
      </TouchableOpacity>
    </View>
  );
};

const MyEvents = () => {
  const user = useSelector(state => state?.AuthReducer?.user);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Fetch user's events from Realtime Database
  useEffect(() => {
    fetchUserEvents();
  }, []);
  
  // Refresh events when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      console.log('MyEvents screen focused - refreshing events...');
      fetchUserEvents();
    }, [])
  );
  
  const fetchUserEvents = async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching events for user:', user.uid);
      
      // Query events by userId
      const eventsRef = ref(db, 'events');
      const eventsQuery = query(eventsRef, orderByChild('userId'), equalTo(user.uid));
      
      const snapshot = await get(eventsQuery);
      const fetchedEvents = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('Events data:', data);
        
        // Convert object to array and add the key as id
        Object.keys(data).forEach((key) => {
          fetchedEvents.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by createdAt descending (newest first)
        fetchedEvents.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
        
        console.log('Fetched events:', fetchedEvents.length);
      } else {
        console.log('No events found for this user');
      }
      
      setEvents(fetchedEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      console.error('Error details:', error.message);
    } finally {
      setLoading(false);
    }
  };
  
  const renderHeader = () => (
    <View
      style={{
        paddingHorizontal: Metrix.HorizontalSize(20),
        paddingTop: Metrix.VerticalSize(20),
      }}>
     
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
          <Text style={styles.headerTitle}>My Events</Text>
        </View>
      </View>

      {loading ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{color: Colors.white, marginTop: 10, fontFamily: fonts.Medium}}>
            Loading events...
          </Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingVertical: Metrix.VerticalSize(20),
          }}
          ListHeaderComponent={renderHeader}
          style={styles.mainContainer}
          data={events}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => <ContestCard event={item} />}
          keyExtractor={item => item?.id || item?.toString()}
          ListEmptyComponent={
            <View style={{alignItems: 'center', marginTop: Metrix.VerticalSize(40)}}>
              <Text
                style={{
                  fontFamily: fonts.Medium,
                  color: Colors.white,
                  fontSize: Metrix.customFontSize(18),
                  textAlign: 'center',
                }}>
                No Events Found
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Light,
                  color: Colors.lighGray,
                  fontSize: Metrix.customFontSize(14),
                  marginTop: Metrix.VerticalSize(10),
                  textAlign: 'center',
                }}>
                Create your first event to see it here
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default MyEvents;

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
