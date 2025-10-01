import { ScrollView, StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix, NavigationService } from '../../config';
import { fonts } from '../../config/Constants';

const EnterContesUser = () => {
    const [name,setName] = useState('');
    const [lastName,setLastName] = useState('');
    const [email,setEmail] = useState('');
    const [message,setMessage] = useState('');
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
          <Text style={styles.headerTitle}>Enter Contest</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
        }}
        style={styles.mainContainer}
      >
        <Text style={{color: Colors.primary, fontSize: Metrix.customFontSize(22), textAlign: 'center', fontFamily: fonts.Bold}}>Beyonce Contest</Text>
        
        <View style={{paddingHorizontal: Metrix.HorizontalSize(10)}}>
              <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Name</Text>
                    <TextField 
                    value={name}
                    onChangeText={text=>setName(text)}
                    placeholder={'John'}
                    style={{marginTop: Metrix.VerticalSize(10)}}
                    />
                </View>
                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Name</Text>
                    <TextField 
                        value={lastName}
                        onChangeText={text=>setLastName(text)}
                        placeholder={'Martin'}
                        style={{marginTop: Metrix.VerticalSize(10)}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Email Address</Text>
                    <TextField 
                    value={email}
                    onChangeText={text=>setEmail(text)}
                    placeholder={'johnmarston@gmail.com'}
                    style={{marginTop: Metrix.VerticalSize(10)}}
                    />
                </View>

                <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Social Media Handle URL</Text>
                    <TextField 
                    value={message}
                    multiline={true}
                    onChangeText={text=>setMessage(text)}
                    placeholder={'Type here'}
                    style={{marginTop: Metrix.VerticalSize(10), height: Metrix.VerticalSize(100)}}
                    />
                </View>

              
        </View>
        
      </ScrollView>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
            <Button buttonText={'Submit Contest'} />
        </View>
    </SafeAreaView>
  );
}

export default EnterContesUser;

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