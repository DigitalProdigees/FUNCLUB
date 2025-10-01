import { FlatList, ScrollView, StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react';
import gStyle from '../styles';
import { Button, DottedCard, TextField } from '../../components';
import { AppData, Colors, Icons, Metrix, NavigationService } from '../../config';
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
          <Text style={styles.headerTitle}>Purchase History</Text>
        </View>
      </View>
     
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

        
    </SafeAreaView>
  );
}

export default PurchaseHistory;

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