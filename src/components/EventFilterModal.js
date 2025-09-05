/* eslint-disable prettier/prettier */
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {Colors, Icons, Metrix} from '../config';
import {Button, TextField} from '.';
import {fonts} from '../config/Constants';

const EventFilterModal = () => {
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [eventType, setEventType] = useState('Private');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  return (
    <View
      style={{
        backgroundColor: Colors.secondary,
        height: Metrix.VerticalSize(400),
      }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingVertical: Metrix.VerticalSize(20),
          }}>
          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white}}>location</Text>
            <TextField
              value={location}
              onChangeText={text => setLocation(text)}
              placeholder={'12 FEB, 2024 | 04:51 pm'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                backgroundColor: Colors.white,
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white}}>Type of Event</Text>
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
                  textStyle={{
                    color: eventType == 'Private' ? Colors.white : 'black',
                  }}
                  onPress={() => setEventType('Private')}
                  btnStyle={{
                    backgroundColor:
                      eventType == 'Private' ? Colors.primary : Colors.white,
                  }}
                />
              </View>
              <View style={{width: '48%'}}>
                <Button
                  buttonText={'Public'}
                  btnStyle={{
                    backgroundColor:
                      eventType == 'Public' ? Colors.primary : Colors.white,
                  }}
                  onPress={() => setEventType('Public')}
                />
              </View>
            </View>
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white}}>Date</Text>
            <TextField
              value={date}
              onChangeText={text => setDate(text)}
              placeholder={'12 FEB, 2024'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                backgroundColor: Colors.white,
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white}}>Price</Text>
            <TextField
              value={price}
              onChangeText={text => setPrice(text)}
              placeholder={'Price'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                backgroundColor: Colors.white,
              }}
            />
          </View>

          <View style={{marginTop: Metrix.VerticalSize(20)}}>
            <Text style={{color: Colors.white}}>Category of Event</Text>
            <TextField
              value={category}
              onChangeText={text => setCategory(text)}
              placeholder={'Price'}
              style={{
                marginTop: Metrix.VerticalSize(10),
                backgroundColor: Colors.white,
              }}
            />
          </View>

          <View style={{marginVertical: Metrix.VerticalSize(30)}}>
            <Button
              buttonText={'Search ->'}
              textStyle={{color: 'white', fontWeight: 'bold'}}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default EventFilterModal;

const styles = StyleSheet.create({});
