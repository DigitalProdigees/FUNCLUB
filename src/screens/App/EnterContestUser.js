import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, Header, TextField } from '../../components';
import { AppData, Colors, Metrix } from '../../config';
import { fonts } from '../../config/Constants';

const EnterContesUser = () => {
    const [name,setName] = useState('');
    const [lastName,setLastName] = useState('');
    const [email,setEmail] = useState('');
    const [message,setMessage] = useState('');
  return (
    <View style={gStyle.container}>
      <Header back={true} title={"Enter Contest"} />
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
    </View>
  );
}

export default EnterContesUser;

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