/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  Alert,
  Modal,
  Dimensions,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {Colors, Icons, Images, Metrix, NavigationService, db, auth} from '../../config';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {
  DottedCard,
  Header,
  Button,
  TextField,
  CustomModal,
} from '../../components';
import * as ImagePicker from 'expo-image-picker';
import {ref, push, set, update} from 'firebase/database';
import {useSelector} from 'react-redux';
import Toast from 'react-native-toast-message';
import {useRoute} from '@react-navigation/native';

const AddNewEvent = () => {
  const route = useRoute();
  const user = useSelector(state => state?.AuthReducer?.user);
  
  // Edit mode states
  const [editMode, setEditMode] = useState(false);
  const [eventId, setEventId] = useState(null);
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState('');
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [date, setDate] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const categoryGroups = [
    {name: 'Concerts'},
    {name: 'Music Festivals'},
    {
      name: 'Parties',
      subs: ['College', 'House', 'Pool', 'Beach', 'Birthday', 'Wedding'],
    },
    {name: 'Special Event'},
    {name: 'Sporting Event'},
    {name: 'Galas'},
    {name: 'Cultural'},
    {name: 'Carnival'},
    {name: 'Fashion Show'},
  ];
  const [selectedParentIndex, setSelectedParentIndex] = useState(0);
  const [showSubCategoryModal, setShowSubCategoryModal] = useState(false);
  const [subCategoryTitle, setSubCategoryTitle] = useState('');
  const [subCategoryOptions, setSubCategoryOptions] = useState([]);
  const [eventType, setEventType] = useState('Private');
  const [startdate1, setStartdate1] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [startTimeDate, setStartTimeDate] = useState(new Date());
  const [endTimeDate, setEndTimeDate] = useState(new Date());
  const [endDate, setEndDate] = useState('');
  const [ticketPrice, setTicketPrice] = useState('$');
  const [startDateValue, setStartDateValue] = useState(null);
  const [endDateValue, setEndDateValue] = useState(null);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [location, setLocation] = useState('');
  const [tempLocation, setTempLocation] = useState('');
  const [showTimeZoneModal, setShowTimeZoneModal] = useState(false);
  const [selectedTimeZone, setSelectedTimeZone] = useState('');
  const [showInviteFriendsModal, setShowInviteFriendsModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showImagePreview, setShowImagePreview] = useState(false);
  
  const timeZones = [
    'GMT-12:00 (Baker Island)',
    'GMT-11:00 (American Samoa)',
    'GMT-10:00 (Hawaii)',
    'GMT-09:00 (Alaska)',
    'GMT-08:00 (Pacific Time)',
    'GMT-07:00 (Mountain Time)',
    'GMT-06:00 (Central Time)',
    'GMT-05:00 (Eastern Time)',
    'GMT-04:00 (Atlantic Time)',
    'GMT-03:00 (Buenos Aires)',
    'GMT-02:00 (Mid-Atlantic)',
    'GMT-01:00 (Azores)',
    'GMT+00:00 (London)',
    'GMT+01:00 (Paris)',
    'GMT+02:00 (Cairo)',
    'GMT+03:00 (Moscow)',
    'GMT+04:00 (Dubai)',
    'GMT+05:00 (Pakistan)',
    'GMT+05:30 (India)',
    'GMT+06:00 (Bangladesh)',
    'GMT+07:00 (Bangkok)',
    'GMT+08:00 (Singapore)',
    'GMT+09:00 (Tokyo)',
    'GMT+10:00 (Sydney)',
    'GMT+11:00 (New Caledonia)',
    'GMT+12:00 (Fiji)',
  ];
  
  // Load event data when in edit mode
  useEffect(() => {
    if (route.params?.editMode && route.params?.eventData) {
      const event = route.params.eventData;
      console.log('===== EDIT MODE ACTIVATED =====');
      console.log('Loading event for editing:', event);
      console.log('Event ID:', event.id);
      console.log('Event has ID?', !!event.id);
      
      if (!event.id) {
        console.error('❌ CRITICAL: Event ID is missing! Update will not work.');
        Alert.alert('Error', 'Event ID is missing. Cannot edit this event.');
        return;
      }
      
      setEditMode(true);
      setEventId(event.id);
      console.log('✅ Edit mode set to TRUE, Event ID set to:', event.id);
      
      setName(event.name || '');
      setDescription(event.description || '');
      setCategories(event.category || '');
      setEventType(event.eventType || 'Private');
      setLocation(event.location || '');
      setSelectedTimeZone(event.timeZone || '');
      setStartDate(event.startDate || '');
      setStartTime(event.startTime || '');
      setEndDate(event.endDate || '');
      setEndTime(event.endTime || '');
      setTicketPrice(event.ticketPrice ? `$${event.ticketPrice}` : '$');
      
      // Parse dates if available
      if (event.startDate) {
        const parsedStartDate = moment(event.startDate, 'D MMM YY').toDate();
        setStartDateValue(parsedStartDate);
      }
      if (event.endDate) {
        const parsedEndDate = moment(event.endDate, 'D MMM YY').toDate();
        setEndDateValue(parsedEndDate);
      }
      
      // Parse times if available
      if (event.startTime) {
        const parsedStartTime = moment(event.startTime, 'hh:mm A').toDate();
        setStartTimeDate(parsedStartTime);
      }
      if (event.endTime) {
        const parsedEndTime = moment(event.endTime, 'hh:mm A').toDate();
        setEndTimeDate(parsedEndTime);
      }
      
      // Set a placeholder image since we're not storing images
      setSelectedImage({
        uri: 'placeholder',
        name: 'event_banner.jpg',
        type: 'image/jpeg',
      });
    }
  }, [route.params]);
  
  // Handler for bell icon press
  const handleBellPress = () => {
    console.log('Bell icon pressed');
  };
  const BellIcon = () => (
    <TouchableOpacity activeOpacity={0.6} onPress={handleBellPress}>
      <Image
        source={Images.bell}
        style={styles.bellIconImage}
        resizeMode={'contain'}
      />
    </TouchableOpacity>
  );
  const todayMidnight = React.useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const isDateInPast = d => {
    if (!d) {
      return false;
    }
    const cmp = new Date(d);
    cmp.setHours(0, 0, 0, 0);
    return cmp < todayMidnight;
  };
  const normalizeDateToMidnight = d => {
    const nd = new Date(d);
    nd.setHours(0, 0, 0, 0);
    return nd;
  };
  const isPastDateSelected =
    isDateInPast(startDateValue) || isDateInPast(endDateValue);
  const isEndBeforeStart =
    startDateValue && endDateValue
      ? normalizeDateToMidnight(endDateValue) <
        normalizeDateToMidnight(startDateValue)
      : false;
  
  // Check if both dates are selected
  const areBothDatesSelected = startDateValue && endDateValue;
  
  // Check if start and end dates are the same day
  const isSameDay = 
    startDateValue && endDateValue
      ? normalizeDateToMidnight(startDateValue).getTime() === 
        normalizeDateToMidnight(endDateValue).getTime()
      : false;
  
  // Validate end time is after start time when same day
  const isEndTimeAfterStartTime = () => {
    if (!isSameDay || !startTime || !endTime) {
      return true; // No validation needed if different days or times not selected
    }
    return startTimeDate < endTimeDate;
  };
  
  // Check if all required fields are filled
  const isAllFieldsFilled = 
    name.trim() !== '' &&
    categories !== '' &&
    selectedImage !== null &&
    location !== '' &&
    startDate !== '' &&
    startTime !== '' &&
    endDate !== '' &&
    endTime !== '' &&
    ticketPrice !== '$' &&
    ticketPrice.replace('$', '').trim() !== '';
  
  const isCreateDisabled = isPastDateSelected || isEndBeforeStart || !isAllFieldsFilled || !isEndTimeAfterStartTime();
  
  // Handle image selection
  const handleImagePick = async () => {
    try {
      // Request permission
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Please allow access to your photo library to select images.');
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const image = result.assets[0];
        const fileName = image.uri.split('/').pop() || `image_${Date.now()}.jpg`;
        setSelectedImage({
          uri: image.uri,
          name: fileName,
          type: image.type || 'image/jpeg',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to select image');
      console.error('Image picker error:', error);
    }
  };
  
  // Remove selected image
  const handleRemoveImage = () => {
    setSelectedImage(null);
  };
  
  // Create or Update event in Realtime Database
  const handleCreateEvent = async () => {
    if (isCreating) return; // Prevent multiple submissions
    
    try {
      setIsCreating(true);
      
      // Validate user is logged in
      if (!user || !user.uid) {
        Alert.alert('Error', 'You must be logged in to create an event.');
        setIsCreating(false);
        return;
      }
      
      console.log('User ID:', user.uid);
      console.log('User Email:', user.email);
      console.log('Edit mode:', editMode);
      
      // Show loading message
      Toast.show({
        type: 'info',
        text1: editMode ? 'Updating Event' : 'Creating Event',
        text2: 'Please wait...',
      });
      
      // Note: Image is selected but NOT uploaded to storage
      // Image UI is kept for user experience only
      
      // Prepare event data (WITHOUT imageUrl)
      const eventData = {
        name: name.trim(),
        description: description.trim(),
        category: categories,
        eventType: eventType,
        location: location,
        timeZone: selectedTimeZone,
        startDate: startDate,
        startTime: startTime,
        endDate: endDate,
        endTime: endTime,
        ticketPrice: ticketPrice.replace('$', ''),
        userId: user.uid,
        userEmail: user.email || '',
        status: 'active',
      };
      
      if (editMode && eventId) {
        // UPDATE existing event
        console.log('===== UPDATING EXISTING EVENT =====');
        console.log('Edit Mode:', editMode);
        console.log('Event ID:', eventId);
        console.log('Database path: events/' + eventId);
        console.log('Updated data:', JSON.stringify(eventData, null, 2));
        
        const eventRef = ref(db, `Events/${user.uid}/${eventId}`);
        await update(eventRef, {
          ...eventData,
          updatedAt: new Date().toISOString(),
        });
        
        console.log('✅ Event updated successfully in database!');
        
        // Show success message
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Event updated successfully!',
        });
      } else if (editMode && !eventId) {
        console.error('❌ ERROR: Edit mode is TRUE but Event ID is missing!');
        console.log('EditMode:', editMode);
        console.log('EventId:', eventId);
        throw new Error('Cannot update event: Event ID is missing');
      } else {
        // CREATE new event
        console.log('Creating new event...');
        console.log('Event data:', JSON.stringify(eventData, null, 2));
        
        // Save to user's events
        const userEventsRef = ref(db, `Events/${user.uid}`);
        const newUserEventRef = push(userEventsRef);
        await set(newUserEventRef, {
          ...eventData,
          createdAt: new Date().toISOString(),
        });
        
        console.log('Event created with ID:', newUserEventRef.key);
        
        // Also save to global events node for public viewing
        const globalEventsRef = ref(db, 'AllEvents');
        const globalEventData = {
          ...eventData,
          eventId: newUserEventRef.key, // Store reference to original event
          originalUserId: user.uid, // Store original creator's UID
          createdAt: new Date().toISOString(),
        };
        const newGlobalEventRef = push(globalEventsRef, globalEventData);
        
        console.log('Event also saved to global events with ID:', newGlobalEventRef.key);
        
        // Show success message
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Event created successfully!',
        });
      }
      
      // Navigate to MyEvents screen
      setTimeout(() => {
        NavigationService.navigate('MyEvents');
      }, 1000);
      
    } catch (error) {
      console.error('Error saving event:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      
      let errorMessage = editMode 
        ? 'Failed to update event. Please try again.'
        : 'Failed to create event. Please try again.';
      
      if (error.code === 'PERMISSION_DENIED') {
        errorMessage = 'You do not have permission. Please check Database rules.';
      } else if (error.message && error.message.includes('network')) {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setIsCreating(false);
    }
  };
  
  return (
    <SafeAreaView style={gStyle.safeAreaImgBg}>
      <Header back={true} title={editMode ? 'Edit Event' : 'Add New Event'} right={<BellIcon />} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
          <View
            style={{
              marginVertical: Metrix.VerticalSize(20),
              paddingBottom: Metrix.VerticalSize(80),
            }}>
            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Name Of Event
              </Text>
              <TextField
                value={name}
                onChangeText={text => setName(text)}
                placeholder={'Hello World'}
                style={{marginTop: Metrix.VerticalSize(10)}}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Event Description
              </Text>
              <TextField
                multiline={true}
                value={description}
                onChangeText={text => setDescription(text)}
                placeholder={'Type here..'}
                style={{
                  marginTop: Metrix.VerticalSize(10),
                  height: Metrix.VerticalSize(100),
                }}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Categories
              </Text>
              <View style={{marginTop: Metrix.VerticalSize(10)}}>
                <Button
                  btnStyle={{
                    backgroundColor: Colors.secondary,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: Metrix.HorizontalSize(12),
                  }}
                  textStyle={{color: '#868686', fontWeight: '600'}}
                  postIcon={
                    <Icons.Entypo
                      name={'chevron-down'}
                      size={Metrix.customFontSize(18)}
                      color={Colors.white}
                    />
                  }
                  buttonText={categories ? categories : 'Select Category'}
                  onPress={() => setShowCategoryModal(true)}
                />
              </View>
            </View>

            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Type of Event
              </Text>
              <View
                style={{
                  marginTop: Metrix.VerticalSize(5),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={{width: '48%'}}>
                  <Button
                    buttonText={'Private'}
                    onPress={() => setEventType('Private')}
                    textStyle={{color: Colors.white}}
                    btnStyle={{
                      borderWidth: 1,
                      borderColor: Colors.primary,
                      borderStyle: 'dashed',
                      paddingVertical: Metrix.VerticalSize(15),
                      backgroundColor:
                        eventType === 'Private'
                          ? Colors.primary
                          : Colors.secondary,
                    }}
                  />
                </View>
                <View style={{width: '48%'}}>
                  <Button
                    buttonText={'Public'}
                    textStyle={{color: Colors.white}}
                    btnStyle={{
                      borderWidth: 1,
                      borderColor: Colors.primary,
                      borderStyle: 'dashed',
                      paddingVertical: Metrix.VerticalSize(15),
                      backgroundColor:
                        eventType === 'Public'
                          ? Colors.primary
                          : Colors.secondary,
                    }}
                    onPress={() => setEventType('Public')}
                  />
                </View>
              </View>
            </View>

            <View style={{marginVertical: Metrix.VerticalSize(10)}}>
              <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                Event Banner
              </Text>
              {!selectedImage ? (
                <DottedCard
                  onPress={handleImagePick}
                  cardStyle={{
                    justifyContent: 'center',
                    paddingVertical: Metrix.VerticalSize(20),
                    marginTop: Metrix.VerticalSize(10),
                    alignItems: 'center',
                  }}
                  children={
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <TouchableOpacity
                        onPress={handleImagePick}
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: Metrix.VerticalSize(30),
                          width: Metrix.VerticalSize(30),
                          borderRadius: 30,
                          backgroundColor: Colors.primary,
                        }}>
                        <Icons.Entypo
                          name={'folder'}
                          size={Metrix.customFontSize(18)}
                          color={Colors.white}
                        />
                      </TouchableOpacity>
                      <Text
                        style={{color: Colors.white, fontFamily: fonts.Medium}}>
                        {'   '}Attach File (3mb max)
                      </Text>
                    </View>
                  }
                />
              ) : (
                <View
                  style={{
                    marginTop: Metrix.VerticalSize(10),
                    backgroundColor: Colors.secondary,
                    borderRadius: 10,
                    padding: Metrix.VerticalSize(15),
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <TouchableOpacity
                    onPress={() => setShowImagePreview(true)}
                    style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
                    <Icons.Entypo
                      name={'attachment'}
                      size={Metrix.customFontSize(18)}
                      color={Colors.primary}
                    />
                    <Text
                      numberOfLines={1}
                      style={{
                        color: Colors.primary,
                        fontFamily: fonts.Medium,
                        marginLeft: Metrix.HorizontalSize(8),
                        flex: 1,
                      }}>
                      {selectedImage.name}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleRemoveImage}
                    style={{
                      width: Metrix.VerticalSize(24),
                      height: Metrix.VerticalSize(24),
                      borderRadius: 12,
                      backgroundColor: Colors.primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginLeft: Metrix.HorizontalSize(10),
                    }}>
                    <Icons.Entypo
                      name={'cross'}
                      size={Metrix.customFontSize(16)}
                      color={Colors.white}
                    />
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <View style={{marginTop: Metrix.VerticalSize(10)}}>
              <Text
                style={{
                  color: Colors.white,
                  fontFamily: fonts.Light,
                  marginBottom: Metrix.VerticalSize(10),
                }}>
                Event Location
              </Text>
              <Button
                preIcon={
                  <Image
                    source={Images.loca}
                    resizeMode={'contain'}
                    style={{
                      width: Metrix.VerticalSize(30),
                      height: Metrix.VerticalSize(30),
                      marginRight: Metrix.HorizontalSize(6),
                      
                    }}
                  />
                }
                buttonText={location || 'Tap to add the location'}
                textStyle={{fontWeight: 'bold'}}
                onPress={() => {
                  setTempLocation(location);
                  setShowLocationModal(true);
                }}
              />
            </View>
            <View style={{marginTop: Metrix.VerticalSize(10)}}>
              <Text
                style={{
                  color: Colors.white,
                  fontFamily: fonts.Light,
                  marginBottom: Metrix.VerticalSize(10),
                }}>
                Select Time zone
              </Text>
              <Button
                preIcon={
                  <Image
                    source={Images.timeZone}
                    resizeMode={'contain'}
                    style={{
                      width: Metrix.VerticalSize(25),
                      height: Metrix.VerticalSize(25),
                      marginRight: Metrix.HorizontalSize(6),
                    }}
                  />
                }
                buttonText={selectedTimeZone || 'Time Zone'}
                textStyle={{fontWeight: 'bold'}}
                onPress={() => setShowTimeZoneModal(true)}
              />
            </View>

            <View style={{marginTop: Metrix.VerticalSize(20)}}>
              <View
                style={{
                  marginTop: Metrix.VerticalSize(5),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={{width: '48%'}}>
                  <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                    Start Date
                  </Text>
                  <Button
                    btnStyle={{backgroundColor: Colors.secondary}}
                    textStyle={{color: Colors.white}}
                    buttonText={startDate ? startDate : 'Select Date'}
                    onPress={() => setShowStartDatePicker(true)}
                  />
                </View>
                <View style={{width: '48%'}}>
                  <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                    Start Time
                  </Text>
                  <Button
                    btnStyle={{
                      backgroundColor: Colors.secondary,
                      opacity: !areBothDatesSelected ? 0.5 : 1
                    }}
                    textStyle={{color: Colors.white}}
                    buttonText={startTime ? startTime : 'Select Time'}
                    disabled={!areBothDatesSelected}
                    onPress={() => {
                      if (!areBothDatesSelected) {
                        Alert.alert('Select Dates First', 'Please select both start and end dates before selecting time.');
                        return;
                      }
                      setStartdate1(true);
                    }}
                  />
                </View>
              </View>

              <View
                style={{
                  marginTop: Metrix.VerticalSize(5),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View style={{width: '48%'}}>
                  <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                    End Date
                  </Text>
                  <Button
                    btnStyle={{backgroundColor: Colors.secondary}}
                    textStyle={{color: Colors.white}}
                    buttonText={endDate ? endDate : 'Select Date'}
                    onPress={() => setShowEndDatePicker(true)}
                  />
                </View>
                <View style={{width: '48%'}}>
                  <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                    End Time
                  </Text>
                  <Button
                    btnStyle={{
                      backgroundColor: Colors.secondary,
                      opacity: !areBothDatesSelected ? 0.5 : 1
                    }}
                    textStyle={{color: Colors.white}}
                    buttonText={endTime ? endTime : 'Select Time'}
                    disabled={!areBothDatesSelected}
                    onPress={() => {
                      if (!areBothDatesSelected) {
                        Alert.alert('Select Dates First', 'Please select both start and end dates before selecting time.');
                        return;
                      }
                      setDate(true);
                    }}
                  />
                </View>
              </View>
              
              {/* Validation Messages */}
              {!areBothDatesSelected && (startTime || endTime) && (
                <Text style={{
                  color: '#FFA500',
                  fontFamily: fonts.Light,
                  fontSize: Metrix.customFontSize(12),
                  marginTop: Metrix.VerticalSize(5),
                  textAlign: 'center'
                }}>
                  Select both dates before selecting time
                </Text>
              )}
              
              {isSameDay && startTime && endTime && !isEndTimeAfterStartTime() && (
                <Text style={{
                  color: '#FF6B6B',
                  fontFamily: fonts.Light,
                  fontSize: Metrix.customFontSize(12),
                  marginTop: Metrix.VerticalSize(5),
                  textAlign: 'center'
                }}>
                  End time must be after start time for same day events
                </Text>
              )}
              
              <View style={{marginTop: Metrix.VerticalSize(20)}}>
                <Button
                  preIcon={
                    <Icons.AntDesign name={'sharealt'} color={Colors.white} />
                  }
                  btnStyle={{backgroundColor: Colors.secondary}}
                  textStyle={{color: Colors.white}}
                  buttonText={'  Invite Friends'}
                  onPress={() => setShowInviteFriendsModal(true)}
                />
              </View>

              <View style={{marginTop: Metrix.VerticalSize(30)}}>
                <Text
                  style={{
                    color: Colors.white,
                    textAlign: 'center',
                    fontFamily: fonts.Light,
                  }}>
                  Ticket Price
                </Text>
                <TextField
                  centered={true} // Add this prop
                  style={{
                    color: Colors.primary,
                    borderWidth: 1,
                    borderColor: Colors.primary,
                    borderStyle: 'dashed',
                  }}
                  keyboardType={'numeric'}
                  value={ticketPrice}
                  onChangeText={text => {
                    const withoutDollar = (text || '').replace(/\$/g, '');
                    const digitsOnly = withoutDollar.replace(/[^0-9]/g, '');
                    const next = `$${digitsOnly}`;
                    setTicketPrice(next);
                  }}
                />
              </View>

              <View style={{marginTop: Metrix.VerticalSize(30)}}>
                <Button
                  buttonText={
                    isCreating 
                      ? (editMode ? 'Saving...' : 'Creating...') 
                      : (editMode ? 'Save Changes' : 'Create Event')
                  }
                  disabled={isCreateDisabled || isCreating}
                  btnStyle={(isCreateDisabled || isCreating) ? {opacity: 0.6} : {}}
                  onPress={handleCreateEvent}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      {/* Category Dropdown */}
      <CustomModal
        show={showCategoryModal}
        onCloseModal={() => setShowCategoryModal(false)}
        hideHeader={true}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            backgroundColor: '#292929',
          }}>
          <View style={{marginBottom: 20}}>
            <View style={{flexDirection: 'row'}}>
              <View style={{flex: 1, marginRight: Metrix.HorizontalSize(10)}}>
                {categoryGroups.map((grp, idx) => (
                  <TouchableOpacity
                    key={grp.name}
                    onPress={() => {
                      if (grp?.subs && grp.subs.length) {
                        setSelectedParentIndex(idx);
                        setSubCategoryTitle(grp.name);
                        setSubCategoryOptions(grp.subs);
                        setShowCategoryModal(false);
                        setTimeout(() => {
                          setShowSubCategoryModal(true);
                        }, 300);
                      } else {
                        setCategories(grp.name);
                        setShowCategoryModal(false);
                      }
                    }}
                    style={{
                      paddingVertical: Metrix.VerticalSize(16),
                      borderBottomWidth: 1,
                      borderColor: '#424242',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Text style={{fontFamily: fonts.Medium, color: '#868686'}}>
                      {grp.name}
                    </Text>
                    {grp?.subs && grp.subs.length ? (
                      <Icons.Entypo
                        name={'chevron-right'}
                        size={Metrix.customFontSize(18)}
                        color={'#868686'}
                      />
                    ) : null}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>
      </CustomModal>

      {/* Sub Category Picker */}
      <CustomModal
        show={showSubCategoryModal}
        onCloseModal={() => setShowSubCategoryModal(false)}
        hideHeader={true}>
        <View
          style={{
            backgroundColor: '#292929',

            paddingHorizontal: Metrix.HorizontalSize(20),
          }}>
          <View style={{marginBottom: 20}}>
            <Text
              style={{
                color: '#868686',
                marginTop: 20,
                fontFamily: fonts.Medium,
                fontSize: Metrix.customFontSize(20),
                marginBottom: Metrix.VerticalSize(10),
              }}>
              {subCategoryTitle}
            </Text>
            {subCategoryOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                onPress={() => {
                  setCategories(opt);
                  setShowSubCategoryModal(false);
                }}
                style={{
                  paddingVertical: Metrix.VerticalSize(16),
                  borderBottomWidth: 1,
                  borderColor: '#424242',
                }}>
                <Text style={{fontFamily: fonts.Medium, color: '#868686'}}>
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </CustomModal>

      {/* Start Date Picker */}
      <CustomModal
        show={showStartDatePicker}
        onCloseModal={() => setShowStartDatePicker(false)}
        ><Text style={{fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(20), color: Colors.primary, textAlign: 'center',marginTop:20}}> Select Start Date</Text>
        <View
          style={{
            alignItems: 'center',
            paddingBottom: Metrix.VerticalSize(10),
          }}>
          <DateTimePicker
            value={startDateValue || new Date()}
            mode="date"
            display="spinner"
            minimumDate={todayMidnight}
            onChange={(event, selectedDate) => {
              if (selectedDate) {
                let normalizedStart = selectedDate;
                const s = new Date(selectedDate);
                s.setHours(0, 0, 0, 0);
                if (s < todayMidnight) {
                  normalizedStart = todayMidnight;
                }
                setStartDateValue(normalizedStart);
                setStartDate(
                  moment(normalizedStart).format('D MMM YY').toLowerCase(),
                );
                if (endDateValue) {
                  const s2 = new Date(normalizedStart);
                  s2.setHours(0, 0, 0, 0);
                  const e = new Date(endDateValue);
                  e.setHours(0, 0, 0, 0);
                  if (e < s2) {
                    setEndDateValue(normalizedStart);
                    setEndDate(
                      moment(normalizedStart).format('D MMM YY').toLowerCase(),
                    );
                  }
                }
              }
            }}
          />
          <Button
            buttonText={'Done'}
            onPress={() => setShowStartDatePicker(false)}
            btnStyle={{width: '60%'}}
          />
        </View>
      </CustomModal>

      {/* End Date Picker */}
      <CustomModal
        show={showEndDatePicker}
        onCloseModal={() => setShowEndDatePicker(false)}>
          <Text style={{fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(20), color: Colors.primary, textAlign: 'center',marginTop:20}}> Select Start Date</Text>
       
        <View
          style={{
            alignItems: 'center',
            paddingBottom: Metrix.VerticalSize(10),
          }}>
          <DateTimePicker
            value={endDateValue || new Date()}
            mode="date"
            display="spinner"
            minimumDate={startDateValue || undefined}
            onChange={(event, selectedDate) => {
              if (selectedDate) {
                let normalizedSelected = selectedDate;
                if (startDateValue) {
                  const s = new Date(startDateValue);
                  s.setHours(0, 0, 0, 0);
                  const e = new Date(selectedDate);
                  e.setHours(0, 0, 0, 0);
                  if (e < s) {
                    normalizedSelected = startDateValue;
                  }
                }
                setEndDateValue(normalizedSelected);
                setEndDate(
                  moment(normalizedSelected).format('D MMM YY').toLowerCase(),
                );
              }
            }}
          />
          <Button
            buttonText={'Done'}
            onPress={() => setShowEndDatePicker(false)}
            btnStyle={{width: '60%'}}
          />
        </View>
      </CustomModal>

      {/* Start Time Picker - moved from above */}
      <CustomModal
        show={startdate1}
        onCloseModal={() => setStartdate1(false)}
        >
          <Text style={{fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(20), color: Colors.primary, textAlign: 'center',marginTop:20}}> Select Start Time</Text>
       
        <View
          style={{
            alignItems: 'center',
            paddingBottom: Metrix.VerticalSize(10),
          }}>
          <DateTimePicker
            value={startTimeDate}
            mode="time"
            is24Hour={false}
            display="spinner"
            onChange={(event, selectedTime) => {
              if (selectedTime) {
                setStartTimeDate(selectedTime);
                setStartTime(moment(selectedTime).format('hh:mm A'));
              }
            }}
          />
          <Button
            buttonText={'Done'}
            onPress={() => setStartdate1(false)}
            btnStyle={{width: '60%'}}
          />
        </View>
      </CustomModal>

      {/* End Time Picker - moved */}
      <CustomModal
        show={date}
        onCloseModal={() => setDate(false)}
       >
                  <Text style={{fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(20), color: Colors.primary, textAlign: 'center',marginTop:20}}> Select End Time</Text>

        <View
          style={{
            alignItems: 'center',
            paddingBottom: Metrix.VerticalSize(10),
          }}>
          <DateTimePicker
            value={endTimeDate}
            mode="time"
            is24Hour={false}
            display="spinner"
            onChange={(event, selectedTime) => {
              if (selectedTime) {
                // If same day, validate end time is after start time
                if (isSameDay && startTime) {
                  if (selectedTime <= startTimeDate) {
                    Alert.alert(
                      'Invalid Time', 
                      'End time must be after start time when selecting the same date.'
                    );
                    return;
                  }
                }
                setEndTimeDate(selectedTime);
                setEndTime(moment(selectedTime).format('hh:mm A'));
              }
            }}
          />
          <Button
            buttonText={'Done'}
            onPress={() => {
              // Final validation before closing
              if (isSameDay && startTime && endTime) {
                if (endTimeDate <= startTimeDate) {
                  Alert.alert(
                    'Invalid Time', 
                    'End time must be after start time when selecting the same date.'
                  );
                  return;
                }
              }
              setDate(false);
            }}
            btnStyle={{width: '60%'}}
          />
        </View>
      </CustomModal>

      {/* Location Modal */}
      <CustomModal
        show={showLocationModal}
        onCloseModal={() => {
          setShowLocationModal(false);
          setTempLocation('');
        }}
     >
      <View style={{backgroundColor: '#292929'}}>
      <Text style={{fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(20), color: Colors.primary, textAlign: 'center',marginTop:20}}>
        Add Location
      </Text>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingBottom: Metrix.VerticalSize(20),
          }}>
          <TextField
            value={tempLocation}
            onChangeText={text => setTempLocation(text)}
            placeholder={'Enter location address...'}
            style={{marginTop: Metrix.VerticalSize(10),backgroundColor: Colors.white,color: 'black',paddingHorizontal:20}}
          />
          <Button
            buttonText={'Save Location'}
            onPress={() => {
              setLocation(tempLocation);
              setShowLocationModal(false);
            }}
            btnStyle={{marginTop: Metrix.VerticalSize(20)}}
          />
        </View></View>
      </CustomModal>

      {/* Time Zone Modal */}
      <CustomModal
        show={showTimeZoneModal}
        onCloseModal={() => setShowTimeZoneModal(false)}
        hideHeader={true}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            backgroundColor: '#292929',
          }}>
          <View style={{marginBottom: 20}}>
            <Text
              style={{
                color: '#868686',
                marginTop: 20,
                fontFamily: fonts.Medium,
                fontSize: Metrix.customFontSize(20),
                marginBottom: Metrix.VerticalSize(10),
              }}>
              Select Time Zone
            </Text>
            <ScrollView style={{maxHeight: Metrix.VerticalSize(400)}}>
              {timeZones.map(tz => (
                <TouchableOpacity
                  key={tz}
                  onPress={() => {
                    setSelectedTimeZone(tz);
                    setShowTimeZoneModal(false);
                  }}
                  style={{
                    paddingVertical: Metrix.VerticalSize(16),
                    borderBottomWidth: 1,
                    borderColor: '#424242',
                  }}>
                  <Text style={{fontFamily: fonts.Medium, color: '#868686'}}>
                    {tz}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </CustomModal>

      {/* Invite Friends Modal */}
      <CustomModal
        show={showInviteFriendsModal}
        onCloseModal={() => setShowInviteFriendsModal(false)}
        hideHeader={true}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            backgroundColor: '#292929',
            paddingVertical: Metrix.VerticalSize(30),
            minHeight: Metrix.VerticalSize(200),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: Colors.white,
              fontFamily: fonts.Medium,
              fontSize: Metrix.customFontSize(18),
            }}>
            Invite Friends
          </Text>
        </View>
      </CustomModal>

      {/* Image Preview Modal */}
      <Modal
        visible={showImagePreview}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowImagePreview(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.9)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: Metrix.VerticalSize(50),
              right: Metrix.HorizontalSize(20),
              zIndex: 1,
              backgroundColor: Colors.primary,
              width: Metrix.VerticalSize(40),
              height: Metrix.VerticalSize(40),
              borderRadius: 20,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => setShowImagePreview(false)}>
            <Icons.Entypo
              name={'cross'}
              size={Metrix.customFontSize(24)}
              color={Colors.white}
            />
          </TouchableOpacity>
          {selectedImage && (
            <Image
              source={{uri: selectedImage.uri}}
              style={{
                width: Dimensions.get('window').width - Metrix.HorizontalSize(40),
                height: Dimensions.get('window').height * 0.7,
              }}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default AddNewEvent;

const styles = StyleSheet.create({
  bellIconImage: {
    width: Metrix.VerticalSize(29),
    height: Metrix.VerticalSize(29),
  },
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
});
