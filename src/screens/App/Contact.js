import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, Header, TextField } from '../../components';
import { AppData, Colors, Metrix } from '../../config';
import { fonts } from '../../config/Constants';

const Contact = () => {
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [message,setMessage] = useState('');
  return (
    <View style={gStyle.container}>
      <Header back={true} title={"Contact Us"} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
        }}
        style={styles.mainContainer}
      >
        <View style={{paddingHorizontal: Metrix.HorizontalSize(10)}}>
              <View style={{marginTop: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Name</Text>
                    <TextField 
                    value={name}
                    onChangeText={text=>setName(text)}
                    placeholder={'John Martin'}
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
                    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Message</Text>
                    <TextField 
                    value={email}
                    multiline={true}
                    onChangeText={text=>setEmail(text)}
                    placeholder={'Your Message'}
                    style={{marginTop: Metrix.VerticalSize(10), height: Metrix.VerticalSize(100)}}
                    />
                </View>

              
        </View>
        
      </ScrollView>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
            <Button buttonText={'Submit'} />
        </View>
    </View>
  );
}

export default Contact;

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