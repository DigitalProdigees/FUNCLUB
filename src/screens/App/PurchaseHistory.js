import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, DottedCard, Header, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix } from '../../config';
import { fonts } from '../../config/Constants';

  
    // id: '1',
    // name: 'Beyonce Event',
    // tId: '156516516516',
    // date: '03/12/24'

    const HistoryCard = ({data}) => {
      return(
        <View style={{marginVertical: Metrix.VerticalSize(10)}}>
        <DottedCard 
            cardStyle={{borderColor: Colors.white, backgroundColor: 'transparent' }}
            children={
              <View>

                <View style={{paddingHorizontal: Metrix.HorizontalSize(-10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Text style={{color:  Colors.white, fontFamily: fonts.Light}}>Beyonce Event</Text>
                    <Text style={{color:  Colors.primary, fontFamily: fonts.Medium}}>$40</Text>
                </View>
                <View style={{paddingHorizontal: Metrix.HorizontalSize(-10), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                  <Text style={{color:  Colors.lighGray, fontFamily: fonts.Light}}>TID: 156516516516</Text>
                  <Text style={{color:  Colors.lighGray, fontFamily: fonts.Medium}}>03/12/24</Text>
                </View>
              </View>
            }
        />
        </View>
      )
    }
  

const PurchaseHistory = () => {   
  return (
    <View style={gStyle.container}>
      <Header back={true} title={"Purchase History"} />
     
     <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}> 
          <View style={{marginVertical: Metrix.VerticalSize(10)}}>
              
          <FlatList
              data={[1, 2, 3, 4, 5]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item, index }) => <HistoryCard data={item} />}
              keyExtractor={item => item?.toString()}
              ListEmptyComponent={
                <Text style={{ fontFamily: fonts.Bold, color: Colors.white, fontSize: Metrix.customFontSize(22) }}>
                  No Data Found
                </Text>
              }
            />

              
            
          </View>
     </View>

        
    </View>
  );
}

export default PurchaseHistory;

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