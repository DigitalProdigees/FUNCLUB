import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, DottedCard, Header, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix } from '../../config';
import { fonts } from '../../config/Constants';

const userBadges = [
  {
    id: 1,
    name:'Public Figure',
    color: 'yellow'
  },
  {
    id: 2,
    name:'Celebrity',
    color: '#14FF00'

  },
  {
    id: 3,
    name: "Active FunCluber",
    color: 'yellow'
  }
]

const Badges = () => {   
  return (
    <View style={gStyle.container}>
      <Header back={true} title={"Badges"} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(40),
        }}
        style={styles.mainContainer}
      >

<Text style={{color: Colors.white, fontFamily: fonts.Light}}>Verified Badges</Text>

        <View style={{marginVertical: Metrix.VerticalSize(10)}}>
          {
            userBadges?.map(val=>(
              <View style={{marginVertical: Metrix.VerticalSize(10)}} key={val?.id?.toString()}>
              <DottedCard 
                  cardStyle={{borderColor: val?.color, backgroundColor: 'transparent' }}
                  children={
                      <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                          <Icons.MaterialIcons name={'verified'} color={ val?.color} size={Metrix.customFontSize(16)} />
                          <Text style={{color:  val?.color, fontFamily: fonts.Medium}}>{'   '}{val?.name}</Text>
                      </View>
                  }
              />

                </View>
            ))
          }
        </View>
        
      </ScrollView>
    </View>
  );
}

export default Badges;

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