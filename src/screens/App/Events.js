import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {Colors, Icons, Images, Metrix, NavigationService, db} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {CustomModal, DottedCard, EventFilterModal} from '../../components';
import {ref, get, onValue, off} from 'firebase/database';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const ContestCard = ({event}) => {
  if (!event) return null;

  const handleCardPress = () => {
    NavigationService.navigate('EventPreview', {event});
  };

  const handleBookPress = () => {
    // Handle booking logic
    console.log('Book event:', event.name);
  };

  return (
    <TouchableOpacity style={{marginVertical: Metrix.VerticalSize(10)}}>
      <DottedCard
        cardStyle={{borderColor: Colors.primary}}
        onPress={handleCardPress}
        children={
          <View style={{}}>
            <View
              style={{
                paddingHorizontal: Metrix.HorizontalSize(-10),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View style={{flex: 1, marginRight: Metrix.HorizontalSize(10)}}>
                <Text style={{color: Colors.white, fontFamily: fonts.Medium}}>
                  {event.name || 'Event Name'}
                </Text>
                <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>
                  {event.location || 'Location'} {'    '} {event.startDate || 'Date'}
                </Text>
               
              </View>

              <TouchableOpacity
                onPress={handleBookPress}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: Metrix.VerticalSize(30),
                  width: Metrix.VerticalSize(30),
                  borderRadius: 30,
                  backgroundColor: Colors.primary,
                }}>
                <Icons.AntDesign
                  name={'shoppingcart'}
                  size={Metrix.customFontSize(18)}
                  color={Colors.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </TouchableOpacity>
  );
};

const Events = () => {
  const [showMapView, setShowMapView] = useState(false);
  const [showModalOpen, setShowModalOpen] = useState(false);
  const [availableEvents, setAvailableEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector(state => state?.AuthReducer?.user);

  const toggleMapView = () => setShowMapView(!showMapView);

  const openModal = () => setShowModalOpen(true);
  const closeModal = () => setShowModalOpen(false);

  // Fetch available events from global AllEvents node
  const fetchAvailableEvents = async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      console.log('Fetching available events...');
      
      // Query global events
      const allEventsRef = ref(db, 'AllEvents');
      
      const snapshot = await get(allEventsRef);
      const fetchedEvents = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('All events data:', data);
        
        // Convert object to array and filter out current user's events
        Object.keys(data).forEach((key) => {
          const event = {
            id: key,
            ...data[key]
          };
          
          // Exclude current user's own events
          if (event.originalUserId !== user.uid) {
            fetchedEvents.push(event);
          }
        });
        
        // Sort by createdAt descending (newest first)
        fetchedEvents.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
        
        console.log('Available events (excluding user\'s own):', fetchedEvents.length);
      } else {
        console.log('No events found');
      }
      
      setAvailableEvents(fetchedEvents);
    } catch (error) {
      console.error('Error fetching available events:', error);
    } finally {
      setLoading(false);
    }
  };

  // Set up real-time listener
  useEffect(() => {
    if (!user?.uid) {
      setAvailableEvents([]);
      setLoading(false);
      return;
    }

    const allEventsRef = ref(db, 'AllEvents');
    
    const unsubscribe = onValue(allEventsRef, (snapshot) => {
      const fetchedEvents = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        
        Object.keys(data).forEach((key) => {
          const event = {
            id: key,
            ...data[key]
          };
          
          // Exclude current user's own events
          if (event.originalUserId !== user.uid) {
            fetchedEvents.push(event);
          }
        });
        
        // Sort by createdAt descending (newest first)
        fetchedEvents.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
      }
      
      setAvailableEvents(fetchedEvents);
      setLoading(false);
    }, (error) => {
      console.error('Real-time listener error:', error);
      setAvailableEvents([]);
      setLoading(false);
    });

    return () => {
      off(allEventsRef, 'value', unsubscribe);
    };
  }, [user?.uid]);

  // Fetch events when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchAvailableEvents();
    }, [user?.uid])
  );

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 20,
          }}>
          <TouchableOpacity onPress={() => NavigationService.openDrawer()}>
            <Icons.FontAwesome
              name={'bars'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View
            style={{
              width: '85%',
            }}>
            <Text style={styles.titleText}>Available Events</Text>
          </View>
        </View>

        <View style={{marginVertical: Metrix.VerticalSize(20)}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <TouchableOpacity
              onPress={openModal}
              style={{
                justifyContent: 'center',
                borderStyle: 'dashed',
                alignItems: 'center',
                borderRadius: 5,
                borderColor: Colors.primary,
                borderWidth: 1,
                backgroundColor: Colors.darkMaroon,

                paddingHorizontal: Metrix.HorizontalSize(25),
              }}>
              <Text
                style={{
                  color: Colors.white,
                  padding: Metrix.VerticalSize(5),
                  fontSize: Metrix.customFontSize(15),
                  fontFamily: fonts.Medium,
                }}>
                Filter
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={toggleMapView}
              style={{
                justifyContent: 'center',
                borderStyle: 'dashed',
                alignItems: 'center',
                borderRadius: 5,
                borderColor: Colors.primary,
                borderWidth: 1,
                backgroundColor: Colors.darkMaroon,
                paddingHorizontal: Metrix.HorizontalSize(20),
              }}>
              <Text
                style={{
                  color: Colors.white,
                  padding: Metrix.VerticalSize(5),
                  fontSize: Metrix.customFontSize(15),
                  fontFamily: fonts.Medium,
                }}>
                {showMapView ? 'List View' : 'Map View'}
              </Text>
            </TouchableOpacity>
          </View>

          {!showMapView && (
            loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.primary} />
                <Text style={styles.loadingText}>Loading events...</Text>
              </View>
            ) : (
              <FlatList
                style={{marginTop: Metrix.VerticalSize(10)}}
                data={availableEvents}
                showsVerticalScrollIndicator={false}
                renderItem={({item, index}) => <ContestCard event={item} />}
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
                      No Events Available
                    </Text>
                    <Text
                      style={{
                        fontFamily: fonts.Light,
                        color: Colors.lighGray,
                        fontSize: Metrix.customFontSize(14),
                        textAlign: 'center',
                        marginTop: 10,
                      }}>
                      Check back later for new events!
                    </Text>
                  </View>
                }
              />
            )
          )}
        </View>
      </View>

      {showMapView && (
        <View
          style={{
            flex: 1,
            marginTop: Metrix.VerticalSize(20),
            width: '100%',
            paddingHorizontal: Metrix.HorizontalSize(-30),
          }}>
          <Image source={Images.map} resizeMode={'contain'} />
        </View>
      )}
      {/** Plus button is now shown in BottomTabs for Events */}

      <CustomModal
        show={showModalOpen}
        title={''}
        onCloseModal={closeModal}
        children={<EventFilterModal />}
      />
    </SafeAreaView>
  );
};

export default Events;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
