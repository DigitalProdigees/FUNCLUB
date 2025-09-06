/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {Colors, Icons, Images, Metrix, NavigationService} from '../../config';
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

const AddNewEvent = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState('');
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [date, setDate] = useState(false);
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
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [endDate, setEndDate] = useState('');
  const [ticketPrice, setTicketPrice] = useState('$');
  const [startDateValue, setStartDateValue] = useState(null);
  const [endDateValue, setEndDateValue] = useState(null);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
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
  const isCreateDisabled = isPastDateSelected || isEndBeforeStart;
  return (
    <View style={gStyle.imgBg}>
      <Header back={true} title={'Add New Event'} right={<BellIcon />} />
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
              <DottedCard
                onPress={() => NavigationService.navigate('A')}
                cardStyle={{
                  justifyContent: 'center',
                  paddingVertical: Metrix.VerticalSize(20),
                  marginTop: Metrix.VerticalSize(10),
                  alignItems: 'center',
                }}
                children={
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <TouchableOpacity
                      onPress={() => {}}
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
                buttonText={'Tap to add the location'}
                textStyle={{fontWeight: 'bold'}}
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
                buttonText={'Time Zone'}
                textStyle={{fontWeight: 'bold'}}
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
                    btnStyle={{backgroundColor: Colors.secondary}}
                    textStyle={{color: Colors.white}}
                    buttonText={startTime ? startTime : 'Select Time'}
                    onPress={() => setStartdate1(true)}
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
                    btnStyle={{backgroundColor: Colors.secondary}}
                    textStyle={{color: Colors.white}}
                    buttonText={endTime ? endTime : 'Select Time'}
                    onPress={() => setDate(true)}
                  />
                </View>
              </View>
              <View style={{marginTop: Metrix.VerticalSize(20)}}>
                <Button
                  preIcon={
                    <Icons.AntDesign name={'sharealt'} color={Colors.white} />
                  }
                  btnStyle={{backgroundColor: Colors.secondary}}
                  textStyle={{color: Colors.white}}
                  buttonText={'  Invite Friends'}
                  onPress={() => NavigationService.navigate('')}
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
                  buttonText={'Create Event'}
                  disabled={isCreateDisabled}
                  btnStyle={isCreateDisabled ? {opacity: 0.6} : {}}
                  onPress={() => NavigationService.navigate('')}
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
                        setShowSubCategoryModal(true);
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
                  setShowCategoryModal(false);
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

      {/* Start Time Picker */}
      <CustomModal
        show={showStartPicker}
        onCloseModal={() => setShowStartPicker(false)}
        title={'Select Start Time'}>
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
            onPress={() => setShowStartPicker(false)}
            btnStyle={{width: '60%'}}
          />
        </View>
      </CustomModal>

      {/* End Time Picker */}

      <View
        style={{
          alignItems: 'center',
          paddingBottom: Metrix.VerticalSize(10),
        }}>
        {showStartDatePicker && (
          <DateTimePicker
            value={startDateValue || new Date()}
            mode="date"
            display="spinner"
            minimumDate={todayMidnight}
            onChange={(event, selectedDate) => {
              setShowStartDatePicker(false);
              if (selectedDate) {
                // normalize to today if user selected a past date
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
                // if end is set and became < start, auto-fix to start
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
        )}
        {showEndDatePicker && (
          <DateTimePicker
            value={endDateValue || new Date()}
            mode="date"
            display="spinner"
            minimumDate={startDateValue || undefined}
            onChange={(event, selectedDate) => {
              setShowEndDatePicker(false);
              if (selectedDate) {
                // enforce end >= start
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
        )}
        {date && (
          <DateTimePicker
            value={endTimeDate}
            mode="time"
            is24Hour={false}
            display="spinner"
            onChange={(event, selectedTime) => {
              setDate(false);
              if (selectedTime) {
                setEndTimeDate(selectedTime);
                setEndTime(moment(selectedTime).format('hh:mm A'));
                setDate(false);
              }
            }}
          />
        )}
        {startdate1 && (
          <DateTimePicker
            value={startTimeDate}
            mode="time"
            is24Hour={false}
            display="spinner"
            onChange={(event, selectedTime) => {
              setStartdate1(false);
              if (selectedTime) {
                setStartTimeDate(selectedTime);
                setStartTime(moment(selectedTime).format('hh:mm A'));
                setStartdate1(false);
              }
            }}
          />
        )}
      </View>
    </View>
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
