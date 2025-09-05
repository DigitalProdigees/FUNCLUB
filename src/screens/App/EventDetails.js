import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, Header, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix, NavigationService } from '../../config';
import { fonts } from '../../config/Constants';


const EventDetails = () => {
  
  const [eventName,setEventName] = useState('');
  const [description,setDescription] = useState('');
  const [vanue,setVanue] = useState('');
  const [date,setDate] = useState('');
  const [time,setTime] = useState('');
  const [eventType,setEventType] = useState('');

  return (
    <View style={gStyle.container}>
      <Header back={true} title={"Event Name"} />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
          paddingBottom: Metrix.VerticalSize(70),
        }}
        style={styles.mainContainer}
      >
      <View style={{marginTop: Metrix.VerticalSize(10),  borderRadius: 20, borderWidth: 1, borderColor: Colors.primary,   borderStyle: 'dashed',}}>
          <Image
            resizeMode={'stretch'}
            source={{uri: 'https://loremflickr.com/cache/resized/65535_53788209569_a2eb2a2e34_320_240_nofilter.jpg'}}
            style={{height: Metrix.VerticalSize(180), borderRadius: 20, }}
          />
      </View>
        
        <View style={{paddingHorizontal: Metrix.HorizontalSize(10)}}>
              <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Contest Name</Text>
                    <TextField 
                    value={eventName}
                    onChangeText={text=>setEventName(text)}
                    placeholder={'Bridal Party'}
                    style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Description</Text>
                    <TextField 
                    value={vanue}
                    onChangeText={text=>setVanue(text)}
                    placeholder={'Vanue here'}
                    style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Winning Prize</Text>
                    <TextField 
                    value={date}
                    onChangeText={text=>setDate(text)}
                    placeholder={'13 Nov 2024'}
                    style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>


                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Date & Time</Text>
                    <TextField 
                      value={time}
                      onChangeText={text=>setTime(text)}
                      placeholder={'04:51 pm'}
                      style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Date</Text>
                    <TextField 
                      value={eventType}
                      onChangeText={text=>setEventType(text)}
                      placeholder={'04:51 pm'}
                      style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Description</Text>
                    <TextField 
                      value={description}
                      onChangeText={text=>setDescription(text)}
                      multiline={true}
                      placeholder={'Message'}
                      style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed', height:Metrix.VerticalSize(100)}}
                    />
                </View>
        </View>
        
      </ScrollView>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
            <TouchableOpacity onPress={()=>NavigationService.navigate("Checkout")} style={{borderRadius: 12, paddingHorizontal: Metrix.HorizontalSize(5), paddingVertical: Metrix.VerticalSize(5), backgroundColor: Colors.primary, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <View style={{backgroundColor: Colors.secondary, borderRadius: 5, justifyContent: 'center', alignItems: 'center', height: Metrix.VerticalSize(50), width: Metrix.VerticalSize(50)}}>
                        <Text style={{color: Colors.white, fontFamily: fonts.Bold}}>$66</Text>
                    </View>
                    <Text style={{color: Colors.black, fontFamily: fonts.Bold}}>Purchase Ticket</Text>

                    <View style={{backgroundColor: Colors.secondary, borderRadius: 5, justifyContent: 'center', alignItems: 'center', height: Metrix.VerticalSize(50), width: Metrix.VerticalSize(50)}}>
                        <Icons.AntDesign name={'shoppingcart'} size={Metrix.customFontSize(20)} color={Colors.white} />
                    </View>
            </TouchableOpacity>
        </View>
    </View>
  );
}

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
    lineHeight: Metrix.VerticalSize(20)
  }
});