import { FlatList, ScrollView,TouchableOpacity, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, DottedCard, Header, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix } from '../../config';
import { fonts } from '../../config/Constants';



const ContestCard = () => {
    return(
          <View style={{marginVertical: Metrix.VerticalSize(10)}}>
          <DottedCard 
              cardStyle={{borderColor: Colors.primary}}
              children={
                <View style={{}}>
                  <View style={{paddingHorizontal: Metrix.HorizontalSize(-10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <View>
                      <Text style={{color:  Colors.white, fontFamily: fonts.Medium}}>Event Name</Text>
                      <Text style={{color:  Colors.lighGray, fontFamily: fonts.Light}}>LA, California {'    '} 15 Oct, 2023</Text>
                    </View>
                 
                        <TouchableOpacity onPress={()=>{}} style={{justifyContent: 'center', alignItems: 'center', height: Metrix.VerticalSize(30), width: Metrix.VerticalSize(30), borderRadius: 30, backgroundColor: Colors.primary}}>
                            <Icons.FontAwesome name={'pencil-square-o'} size={Metrix.customFontSize(18)} color={Colors.white} />
                        </TouchableOpacity>
                
                 
                  </View>
                </View>
              }
          />
          </View>
    );
  }

const MyEvents = () => {   
  return (
    <View style={gStyle.container}>
      <Header back={true} title={"My Events"} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: Metrix.HorizontalSize(20),
          paddingVertical: Metrix.VerticalSize(20),
        }}
        style={styles.mainContainer}
      >

    <Text style={{color: Colors.white, fontFamily: fonts.Light}}>Verified Badges</Text>

        <View style={{marginVertical: Metrix.VerticalSize(10)}}>
        <FlatList
                  style={{marginTop: Metrix.VerticalSize(10)}}
                  data={[1, 2, 3, 4, 5]}
                  showsVerticalScrollIndicator={false}
                  renderItem={({ item, index }) => <ContestCard data={item} />}
                  keyExtractor={item => item?.toString()}
                  ListEmptyComponent={
                    <Text style={{ fontFamily: fonts.Bold, color: Colors.white, fontSize: Metrix.customFontSize(22) }}>
                      No Data Found
                    </Text>
                  }
                />
        </View>
        
      </ScrollView>
    </View>
  );
}

export default MyEvents;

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