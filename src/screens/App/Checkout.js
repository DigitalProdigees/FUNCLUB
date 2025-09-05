import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, Header, TextField } from '../../components';
import { Colors, Icons, Metrix } from '../../config';
import { fonts } from '../../config/Constants';

const Checkout = () => {   

    const [index,setIndex] = useState(0);
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [phone,setPhone] = useState('');

  return (
    <View style={gStyle.container}>
      <Header back={true} title={"Checkout"} />
      <View
        style={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          marginTop: Metrix.VerticalSize(50),
        }}>
                <Text style={{color: Colors.white, marginBottom: Metrix.VerticalSize(10), textAlign: 'center', fontFamily: fonts.Light}}>{!index ? 'Fill Your Details' : "Get your Ticket"}</Text>
            
        <View
          style={{height: 5, borderRadius: 5, backgroundColor: '#FF9B9B7D'}}>
          <View
            style={{
              height: 5,
              borderRadius: 5,
              width: (index + 1) * 50 + '%',
              backgroundColor: Colors.primary,
            }}
          />
        </View>
       
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
        }}
        style={styles.mainContainer}
      >


        {
            !index ? (
                <View style={{marginVertical: Metrix.VerticalSize(10)}}>
        <View style={{}}>
                <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>Full Name</Text>
                <TextField 
                  value={name}
                  onChangeText={text=>setName(text)}
                  placeholder={'John Martin'}
                  style={{marginTop: Metrix.VerticalSize(10)}}
                />
              </View>


              <View style={{marginTop: Metrix.VerticalSize(10)}}>
                <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>Email Address</Text>
                <TextField 
                  value={email}
                  onChangeText={text=>setEmail(text)}
                  placeholder={'johnmarston@gmail.com'}
                  style={{marginTop: Metrix.VerticalSize(10)}}
                />
              </View>


              <View style={{marginTop: Metrix.VerticalSize(10)}}>
                <Text style={{color: Colors.primary, fontFamily: fonts.Light}}>Phone</Text>
                <TextField 
                  value={phone}
                  onChangeText={text=>setPhone(text)}
                  placeholder={'+190242343'}
                  style={{marginTop: Metrix.VerticalSize(10)}}
                />
              </View>
        </View>
            ) : (
                <View style={{marginVertical: Metrix.VerticalSize(10)}}>
                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <View style={{width: '48%'}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>Name of Event</Text>
                        <View style={{padding: Metrix.VerticalSize(5), marginTop: Metrix.VerticalSize(5), paddingHorizontal: Metrix.HorizontalSize(10), borderStyle: 'dashed', borderRadius: 8, borderWidth: 1, borderColor: Colors.lighGray}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>Bridal Party</Text>
                        
                        </View>
                    </View>
                    <View style={{width: '48%'}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>Vanue</Text>
                        <View style={{padding: Metrix.VerticalSize(5), marginTop: Metrix.VerticalSize(5), paddingHorizontal: Metrix.HorizontalSize(10), borderStyle: 'dashed', borderRadius: 8, borderWidth: 1, borderColor: Colors.lighGray}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>CB8</Text>
                        
                        </View>
                    </View>
                  </View>

                  <View style={{flexDirection: 'row', marginTop: Metrix.VerticalSize(10), justifyContent: 'space-between', alignItems: 'center'}}>
                    <View style={{width: '48%'}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>Date & Time</Text>
                        <View style={{padding: Metrix.VerticalSize(5), marginTop: Metrix.VerticalSize(5), paddingHorizontal: Metrix.HorizontalSize(10), borderStyle: 'dashed', borderRadius: 8, borderWidth: 1, borderColor: Colors.lighGray}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>12 Feb 2024</Text>
                        
                        </View>
                    </View>
                    <View style={{width: '48%'}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>Event Type</Text>
                        <View style={{padding: Metrix.VerticalSize(5), marginTop: Metrix.VerticalSize(5), paddingHorizontal: Metrix.HorizontalSize(10), borderStyle: 'dashed', borderRadius: 8, borderWidth: 1, borderColor: Colors.lighGray}}>
                            <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>Private</Text>
                        
                        </View>
                    </View>
                  </View>

                  <View style={{marginVertical: Metrix.VerticalSize(20)}}>
                    <Text style={{color: Colors.white, fontSize: Metrix.customFontSize(18), textAlign: 'center', fontFamily: fonts.Bold}}>Ticket</Text>
                    <TouchableOpacity style={{paddingVertical: Metrix.VerticalSize(15), marginTop: Metrix.VerticalSize(5), backgroundColor: Colors.secondary, paddingHorizontal: Metrix.HorizontalSize(10), borderStyle: 'dashed', borderRadius: 8, borderWidth: 1, borderColor: Colors.white}}>
                            <Text style={{color: Colors.white, textAlign: 'center', fontFamily: fonts.Bold}}>TID: 54946541651654984 {'    '} <Icons.Feather name={'copy'} size={Metrix.customFontSize(18)}  color={Colors.white} /> </Text>
                    </TouchableOpacity>
                  </View>
                </View>
            )
        }
        
      </ScrollView>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20), position: 'absolute', bottom: Metrix.VerticalSize(30), width: '100%', zIndex: 10, marginTop: Metrix.VerticalSize(30)}}>
          <Button buttonText={'Pay Now'} onPress={()=>setIndex(1)} />
      </View>
    </View>
  );
}

export default Checkout;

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