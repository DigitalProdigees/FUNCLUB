import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, SafeAreaView } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix, NavigationService } from '../../config';
import { fonts } from '../../config/Constants';


const EnterContest = () => {
  
  const [contestName,setContestName] = useState('');
  const [description,setDescription] = useState('');
  const [winningPrize,setWinningPrize] = useState('');
  const [dateTime,setDateTime] = useState('');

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
                    value={contestName}
                    onChangeText={text=>setContestName(text)}
                    placeholder={'Bridal Party'}
                    style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Description</Text>
                    <TextField 
                    value={description}
                    multiline={true}
                    onChangeText={text=>setDescription(text)}
                    placeholder={'Description here'}
                    style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed', height: Metrix.VerticalSize(100)}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Winning Prize</Text>
                    <TextField 
                    value={winningPrize}
                    onChangeText={text=>setWinningPrize(text)}
                    placeholder={'$50,000'}
                    style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>


                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Date & Time</Text>
                    <TextField 
                      value={dateTime}
                      onChangeText={text=>setDateTime(text)}
                      placeholder={'12 FEB, 2024 | 04:51 pm'}
                      style={{marginTop: Metrix.VerticalSize(10), borderColor: Colors.lighGray, borderWidth: 1, backgroundColor: 'transparent', borderStyle: 'dashed'}}
                    />
                </View>

                <TouchableOpacity style={{justifyContent: 'center', marginTop: Metrix.VerticalSize(10), paddingVertical: Metrix.VerticalSize(10), borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: Colors.primary, borderStyle: 'dashed',}}>
                   <Text style={{color: Colors.primary, fontFamily: fonts.Medium,  fontSize: Metrix.customFontSize(14)}}><Icons.AntDesign name={'check'} /> {' '} Read All Rules to Enter</Text>
                </TouchableOpacity>
        </View>
        
      </ScrollView>
        <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
            <Button buttonText={'Enter The Contest'} onPress={()=>NavigationService.navigate("EnterContestUser")} />
        </View>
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
  }
});