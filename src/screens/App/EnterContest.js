import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, SafeAreaView, Alert, Platform } from 'react-native'
import React, { useState, useEffect } from 'react';
import gStyle from '../styles';
import { Button, TextField, CustomModal } from '../../components';
import { AppData, Colors, Icons, Metrix, NavigationService, db } from '../../config';
import { fonts } from '../../config/Constants';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { ref, set, push } from 'firebase/database';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { useRoute } from '@react-navigation/native';


const EnterContest = () => {
  const route = useRoute();
  
  const [contestName,setContestName] = useState('');
  const [description,setDescription] = useState('');
  const [winningPrize,setWinningPrize] = useState('');
  const [dateTime,setDateTime] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [showDateTimeModal, setShowDateTimeModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  // Get route params
  const contestData = route?.params?.contestData;
  const viewMode = route?.params?.viewMode || false;

  // Get current user from Redux store
  const currentUser = useSelector(state => state?.AuthReducer?.user);

  // Pre-fill form data if contestData is provided
  useEffect(() => {
    if (contestData) {
      setContestName(contestData.contestName || '');
      setDescription(contestData.description || '');
      setWinningPrize(contestData.winningPrize || '');
      setDateTime(contestData.dateTime || '');
      
      // Parse dates if available
      if (contestData.selectedDate) {
        setSelectedDate(new Date(contestData.selectedDate));
      }
      if (contestData.selectedTime) {
        setSelectedTime(new Date(contestData.selectedTime));
      }
    }
  }, [contestData]);

  // Check if all required fields are filled
  const isFormValid = () => {
    return contestName.trim() !== '' && 
           description.trim() !== '' && 
           winningPrize.trim() !== '' && 
           dateTime.trim() !== '';
  };

  // Save contest data to Firebase Realtime Database
  const saveContestData = async () => {
    if (!currentUser?.uid) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'User not authenticated. Please login again.',
      });
      return;
    }

    try {
      setIsLoading(true);

      // Generate random TID
      const generateRandomTID = () => {
        return Math.floor(Math.random() * 1000000000000).toString();
      };

      const contestData = {
        contestName: contestName.trim(),
        description: description.trim(),
        winningPrize: winningPrize.trim(),
        dateTime: dateTime.trim(),
        selectedDate: selectedDate.toISOString(),
        selectedTime: selectedTime.toISOString(),
        hasImage: selectedImage ? true : false, // Just track if image was selected
        tid: generateRandomTID(), // Add random TID
        createdAt: new Date().toISOString(),
        userId: currentUser.uid,
        userEmail: currentUser.email,
        status: 'active',
      };

      // Create a reference to the contests node for this user
      const userContestsRef = ref(db, `Contests/${currentUser.uid}`);
      
      // Push the new contest data to user's contests (this will generate a unique key)
      const newUserContestRef = push(userContestsRef, contestData);

      // Also save to global contests node for public viewing
      const globalContestsRef = ref(db, 'AllContests');
      const globalContestData = {
        ...contestData,
        contestId: newUserContestRef.key, // Store reference to original contest
        originalUserId: currentUser.uid, // Store original creator's UID
      };
      const newGlobalContestRef = push(globalContestsRef, globalContestData);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Contest entry saved successfully!',
      });

      // Navigate to Contests screen
      NavigationService.navigate('Contests');

    } catch (error) {
      console.error('Error saving contest data:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to save contest data. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const selectImage = async () => {
    try {
      // Request permission
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Permission to access camera roll is required!');
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error) {
      console.log('ImagePicker Error: ', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const formatDate = (date) => {
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setSelectedDate(selectedDate);
      const formattedDate = formatDate(selectedDate);
      const formattedTime = formatTime(selectedTime);
      setDateTime(`${formattedDate} | ${formattedTime}`);
    }
  };

  const handleTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setSelectedTime(selectedTime);
      const formattedDate = formatDate(selectedDate);
      const formattedTime = formatTime(selectedTime);
      setDateTime(`${formattedDate} | ${formattedTime}`);
    }
  };

  const openDatePicker = () => {
    setShowDateTimeModal(false);
    setShowDateModal(true);
  };

  const openTimePicker = () => {
    setShowDateTimeModal(false);
    setShowTimeModal(true);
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
          <Text style={styles.headerTitle}>Contest Name</Text>
        </View>
      </View>
    
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
          paddingBottom: Metrix.VerticalSize(70),
        }}
        style={styles.mainContainer}
      >
      <TouchableOpacity 
        onPress={!viewMode ? selectImage : null}
        style={[styles.imageUploadContainer, viewMode && styles.disabledButton]}
        activeOpacity={viewMode ? 1 : 0.8}
        disabled={viewMode}
      >
        {selectedImage ? (
          <Image
            resizeMode={'cover'}
            source={{uri: selectedImage.uri}}
            style={styles.selectedImage}
          />
        ) : (
          <View style={styles.uploadPlaceholder}>
            <Icons.AntDesign 
              name={'camera'} 
              size={Metrix.customFontSize(40)} 
              color={Colors.primary} 
            />
            <Text style={styles.uploadText}>Tap to upload image</Text>
      </View>
        )}
      </TouchableOpacity>
        
        <View style={{}}>
              <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Contest Name</Text>
                    <TextField 
                    value={contestName}
                    onChangeText={viewMode ? null : text=>setContestName(text)}
                    placeholder={'Bridal Party'}
                    style={[
                      {marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'},
                      viewMode && {backgroundColor: 'rgba(255,255,255,0.1)', opacity: 0.6}
                    ]}
                    disable={!viewMode}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Description</Text>
                    <TextField 
                    value={description}
                    multiline={true}
                    onChangeText={viewMode ? null : text=>setDescription(text)}
                    placeholder={'Description here'}
                    style={[
                      {marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed', height: Metrix.VerticalSize(100)},
                      viewMode && {backgroundColor: 'rgba(255,255,255,0.1)', opacity: 0.6}
                    ]}
                    disable={!viewMode}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Winning Prize</Text>
                    <TextField 
                    value={winningPrize}
                    onChangeText={viewMode ? null : text=>setWinningPrize(text)}
                    placeholder={'$50,000'}
                    style={[
                      {marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'},
                      viewMode && {backgroundColor: 'rgba(255,255,255,0.1)', opacity: 0.6}
                    ]}
                    disable={!viewMode}
                    />
                </View>


                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Date & Time</Text>
                    <TouchableOpacity 
                      onPress={() => !viewMode && setShowDateTimeModal(true)}
                      style={[styles.dateTimeButton, viewMode && styles.disabledButton]}
                      disabled={viewMode}
                    >
                      <Text style={[
                        styles.dateTimeText,
                        !dateTime && styles.placeholderText
                      ]}>
                        {dateTime || '12 FEB, 2024 | 04:51 pm'}
                      </Text>
                      
                    </TouchableOpacity>
                </View>

                {!viewMode && (
                  <TouchableOpacity 
                    style={{justifyContent: 'center', marginTop: Metrix.VerticalSize(15), paddingVertical: Metrix.VerticalSize(10), borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: Colors.primary, borderStyle: 'dashed',}}
                    onPress={() => setShowRulesModal(true)}
                  >
                     <View style={styles.rulesButtonContent}>
                       <Image 
                         source={require('../../assets/checkbox.png')} 
                         style={styles.checkboxIcon}
                         resizeMode="contain"
                       />
                       <Text style={{color: Colors.primary, fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(14), marginLeft: Metrix.HorizontalSize(8)}}>Read All Rules to Enter</Text>
                     </View>
                  </TouchableOpacity>
                )}
        </View>
        
      </ScrollView>
        {!viewMode && (
          <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
              <TouchableOpacity 
                style={[
                  styles.enterContestButton,
                  (!isFormValid() || isLoading) && styles.disabledButton
                ]}
                onPress={() => {
                  if (isFormValid() && !isLoading) {
                    saveContestData();
                  }
                }}
                disabled={!isFormValid() || isLoading}
                activeOpacity={isFormValid() && !isLoading ? 0.8 : 1}
              >
                <Text style={[
                  styles.enterContestButtonText,
                  (!isFormValid() || isLoading) && styles.disabledButtonText
                ]}>
                  {isLoading ? 'Saving...' : 'Enter The Contest'}
                </Text>
              </TouchableOpacity>
          </View>
        )}

        {/* Date/Time Selection Modal */}
        <CustomModal
          show={showDateTimeModal}
          onCloseModal={() => setShowDateTimeModal(false)}
        >
          <Text style={{ fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(18), color: Colors.primary, textAlign: 'center',marginTop:20}}>Select Date & Time</Text>

          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.modalOption}
              onPress={openDatePicker}
            >
              <Icons.AntDesign name={'calendar'} size={Metrix.customFontSize(20)} color={Colors.primary} />
              <Text style={styles.modalOptionText}>Select Date</Text>
              <Icons.AntDesign name={'right'} size={Metrix.customFontSize(16)} color={Colors.lighGray} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.modalOption}
              onPress={openTimePicker}
            >
              <Icons.AntDesign name={'clockcircleo'} size={Metrix.customFontSize(20)} color={Colors.primary} />
              <Text style={styles.modalOptionText}>Select Time</Text>
              <Icons.AntDesign name={'right'} size={Metrix.customFontSize(16)} color={Colors.lighGray} />
            </TouchableOpacity>
          </View>
        </CustomModal>

        {/* Date Picker Modal */}
        <CustomModal
          show={showDateModal}
          onCloseModal={() => setShowDateModal(false)}
        >
                              <Text style={{ fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(18), color: Colors.primary, textAlign: 'center',marginTop:20}}>Select Date</Text>

          <View style={styles.pickerModalContent}>
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              style={styles.dateTimePicker}
            />
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => {
                setShowDateModal(false);
                setShowDateTimeModal(true);
              }}
            >
              <Text style={styles.confirmButtonText}>Confirm Date</Text>
            </TouchableOpacity>
          </View>
        </CustomModal>

        {/* Time Picker Modal */}
        <CustomModal
          show={showTimeModal}
          onCloseModal={() => setShowTimeModal(false)}
        >
                    <Text style={{ fontFamily: fonts.Medium, fontSize: Metrix.customFontSize(18), color: Colors.primary, textAlign: 'center',marginTop:20}}>Select Time</Text>

          <View style={styles.pickerModalContent}>
            <DateTimePicker
              value={selectedTime}
              mode="time"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleTimeChange}
              style={styles.dateTimePicker}
            />
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => {
                setShowTimeModal(false);
                setShowDateTimeModal(true);
              }}
            >
              <Text style={styles.confirmButtonText}>Confirm Time</Text>
            </TouchableOpacity>
          </View>
        </CustomModal>

        {/* Rules Modal */}
        <CustomModal
          show={showRulesModal}
          onCloseModal={() => setShowRulesModal(false)}
          modalStyle={styles.rulesModalStyle}
        >
          <Text style={styles.rulesModalTitle}>Contest Rules & Guidelines</Text>
          
          <ScrollView style={styles.rulesContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.rulesSectionTitle}>Eligibility Requirements</Text>
            <Text style={styles.rulesText}>
              • Participants must be 18 years or older{'\n'}
              • Must be a legal resident of the United States{'\n'}
              • One entry per person per contest period{'\n'}
              • Employees and immediate family members are not eligible
            </Text>

            <Text style={styles.rulesSectionTitle}>Entry Guidelines</Text>
            <Text style={styles.rulesText}>
              • All entries must be original content{'\n'}
              • No copyrighted material without permission{'\n'}
              • Entries must be submitted before the deadline{'\n'}
              • High-quality images and videos preferred{'\n'}
              • Follow community guidelines and terms of service
            </Text>

            <Text style={styles.rulesSectionTitle}>Prize Information</Text>
            <Text style={styles.rulesText}>
              • Winner will be selected by our judging panel{'\n'}
              • Prize is non-transferable and non-exchangeable{'\n'}
              • Winner will be notified within 7 days of selection{'\n'}
              • Prize must be claimed within 30 days of notification{'\n'}
              • Taxes and fees are the responsibility of the winner
            </Text>

            <Text style={styles.rulesSectionTitle}>Terms & Conditions</Text>
            <Text style={styles.rulesText}>
              • By entering, you agree to all contest rules{'\n'}
              • We reserve the right to modify rules at any time{'\n'}
              • Decisions of the judges are final{'\n'}
              • Contest may be cancelled or modified at our discretion{'\n'}
              • All entries become property of the contest organizers
            </Text>
          </ScrollView>

          <View style={styles.rulesModalButtons}>
            <TouchableOpacity 
              style={styles.understandButton}
              onPress={() => setShowRulesModal(false)}
            >
              <Text style={styles.understandButtonText}>I Understand</Text>
            </TouchableOpacity>
          </View>
        </CustomModal>
    </SafeAreaView>
  );
}

export default EnterContest;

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
    lineHeight: Metrix.VerticalSize(20)
  },
  imageUploadContainer: {
    marginTop: Metrix.VerticalSize(10),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    height: Metrix.VerticalSize(220),
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  selectedImage: {
    height: Metrix.VerticalSize(218),
    width: '100%',
    borderRadius: 20,
  },
  uploadPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadText: {
    color: Colors.primary,
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(14),
    marginTop: Metrix.VerticalSize(10),
  },
  dateTimeButton: {
    marginTop: Metrix.VerticalSize(10),
    borderColor: Colors.lighGray,
    borderWidth: 1,
    backgroundColor: 'transparent',
    borderStyle: 'dashed',
    height: Metrix.VerticalSize(58),
    paddingVertical: Metrix.VerticalSize(15),
    width:'100%',
    padding:5,
    paddingLeft: Metrix.HorizontalSize(20),
paddingRight: Metrix.HorizontalSize(20),
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: Metrix.VerticalSize(50),
  },
  dateTimeText: {
    color: Colors.white,
    fontFamily: fonts.Regular,
    fontSize: Metrix.customFontSize(14),
  },
  placeholderText: {
    color: '#868686',
  },
  modalContent: {
    paddingVertical: Metrix.VerticalSize(20),
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Metrix.VerticalSize(15),
    paddingHorizontal: Metrix.HorizontalSize(20),
    borderBottomWidth: 1,
    borderBottomColor: Colors.lighGray,
  },
  modalOptionText: {
    color: '#000000',
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
    marginLeft: Metrix.HorizontalSize(15),
    flex: 1,
  },
  pickerModalContent: {
    paddingVertical: Metrix.VerticalSize(20),
    alignItems: 'center',
  },
  dateTimePicker: {
    width: '100%',
    height: Metrix.VerticalSize(200),
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Metrix.HorizontalSize(30),
    paddingVertical: Metrix.VerticalSize(12),
    borderRadius: 8,
    marginTop: Metrix.VerticalSize(20),
  },
  confirmButtonText: {
    color: Colors.white,
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
  },
  rulesButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxIcon: {
    width: Metrix.HorizontalSize(19),
    height: Metrix.VerticalSize(19),
  },
  rulesModalStyle: {
    backgroundColor: '#292929',
  },
  rulesModalTitle: {
    fontFamily: fonts.Bold,
    fontSize: Metrix.customFontSize(20),
    color: Colors.white,
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(0),
    marginTop: Metrix.VerticalSize(40),
  },
  rulesContent: {
    maxHeight: Metrix.VerticalSize(400),
    paddingHorizontal: Metrix.HorizontalSize(10),
  },
  rulesSectionTitle: {
    fontFamily: fonts.Bold,
    fontSize: Metrix.customFontSize(16),
    color: Colors.primary,
    marginTop: Metrix.VerticalSize(15),
    marginBottom: Metrix.VerticalSize(8),
  },
  rulesText: {
    fontFamily: fonts.Regular,
    fontSize: Metrix.customFontSize(14),
    color: Colors.white,
    lineHeight: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(10),
  },
  rulesModalButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Metrix.VerticalSize(20),
    paddingBottom: Metrix.VerticalSize(10),
  },
  understandButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Metrix.HorizontalSize(30),
    paddingVertical: Metrix.VerticalSize(12),
    borderRadius: 8,
  },
  understandButtonText: {
    color: Colors.white,
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
  },
  enterContestButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Metrix.VerticalSize(16),
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: Colors.lighGray,
    opacity: 0.6,
  },
  enterContestButtonText: {
    color: Colors.black,
    fontFamily: fonts.Bold,
    fontSize: Metrix.customFontSize(16),
  },
  disabledButtonText: {
    color: Colors.white,
    opacity: 0.7,
  },
});