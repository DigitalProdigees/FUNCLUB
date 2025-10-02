import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {Colors, Icons, Metrix, NavigationService, db} from '../../config';
import gStyle from '../styles';
import {fonts} from '../../config/Constants';
import {DottedCard} from '../../components';
import {ref, get, onValue, off} from 'firebase/database';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const PreviousContestCard = () => {
  return (
    <View
      style={{
        width: Metrix.HorizontalSize(140),
        marginHorizontal: Metrix.HorizontalSize(10),
        padding: Metrix.VerticalSize(10),
        borderRadius: 12,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: Colors.primary,
        backgroundColor: Colors.secondary,
      }}>
      <View style={{width: '100%', height: Metrix.VerticalSize(120)}}>
        <Image
          source={{
            uri: 'https://loremflickr.com/cache/resized/65535_53788209569_a2eb2a2e34_320_240_nofilter.jpg',
          }}
          style={{height: '100%', width: '100%'}}
          resizeMode={'stretch'}
        />
      </View>
      <View style={{marginTop: Metrix.VerticalSize(10)}}>
        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(14),
            fontFamily: fonts.Medium,
          }}>
          Contest Name
        </Text>
        <Text
          style={{
            color: Colors.lighGray,
            fontSize: Metrix.customFontSize(10),
            fontFamily: fonts.Medium,
          }}>
          LA, California
        </Text>
      </View>
    </View>
  );
};

const ContestCard = ({contest}) => {
  if (!contest) return null;

  const handleCardPress = () => {
    NavigationService.navigate('ContestEntryForm', {
      contestData: contest
    });
  };

  const handleViewDetails = () => {
    NavigationService.navigate('EnterContest', {
      contestData: contest,
      viewMode: true
    });
  };

  return (
    <View style={{marginVertical: Metrix.VerticalSize(-10)}}>
      <DottedCard
        cardStyle={{borderColor: Colors.primary, marginBottom: Metrix.VerticalSize(35)}}
        onPress={handleCardPress}
        children={
          <View style={{}}>
            <View
              style={{
                paddingHorizontal: Metrix.HorizontalSize(-10),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View style={{flex: 1, marginRight: Metrix.HorizontalSize(10)}}>
                <Text style={{color: Colors.white, fontFamily: fonts.Light}}>
                  {contest.contestName || 'Contest Name'}
                </Text>
                <Text style={{color: Colors.lighGray, fontFamily: fonts.Light}}>
                  TID: {contest.tid || 'N/A'}
                </Text>
                {contest.description && (
                  <Text style={{
                    color: Colors.lighGray, 
                    fontFamily: fonts.Light, 
                    fontSize: Metrix.customFontSize(9),
                    marginTop: 2,
                  }}>
                    {contest.description.length > 40 ? contest.description.substring(0, 40) + '...' : contest.description}
                  </Text>
                )}
              </View>

              <TouchableOpacity
                onPress={handleViewDetails}>
                <Text
                  style={{
                    color: Colors.primary,
                    fontSize: Metrix.customFontSize(11),
                    textDecorationLine: 'underline',
                    fontFamily: fonts.Medium,
                  }}>
                  View Details
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </View>
  );
};

const Contests = () => {
  const [currentContests, setCurrentContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector(state => state?.AuthReducer?.user);

  // Fetch current contests from global AllContests node
  const fetchCurrentContests = async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      console.log('Fetching current contests...');
      
      // Query global contests
      const allContestsRef = ref(db, 'AllContests');
      
      const snapshot = await get(allContestsRef);
      const fetchedContests = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('All contests data:', data);
        
        // Convert object to array and filter out current user's contests
        Object.keys(data).forEach((key) => {
          const contest = {
            id: key,
            ...data[key]
          };
          
          // Exclude current user's own contests
          if (contest.originalUserId !== user.uid) {
            fetchedContests.push(contest);
          }
        });
        
        // Sort by createdAt descending (newest first)
        fetchedContests.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
        
        console.log('Available contests (excluding user\'s own):', fetchedContests.length);
      } else {
        console.log('No contests found');
      }
      
      setCurrentContests(fetchedContests);
    } catch (error) {
      console.error('Error fetching current contests:', error);
    } finally {
      setLoading(false);
    }
  };

  // Set up real-time listener
  useEffect(() => {
    if (!user?.uid) {
      setCurrentContests([]);
      setLoading(false);
      return;
    }

    const allContestsRef = ref(db, 'AllContests');
    
    const unsubscribe = onValue(allContestsRef, (snapshot) => {
      const fetchedContests = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        
        Object.keys(data).forEach((key) => {
          const contest = {
            id: key,
            ...data[key]
          };
          
          // Exclude current user's own contests
          if (contest.originalUserId !== user.uid) {
            fetchedContests.push(contest);
          }
        });
        
        // Sort by createdAt descending (newest first)
        fetchedContests.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
      }
      
      setCurrentContests(fetchedContests);
      setLoading(false);
    }, (error) => {
      console.error('Real-time listener error:', error);
      setCurrentContests([]);
      setLoading(false);
    });

    return () => {
      off(allContestsRef, 'value', unsubscribe);
    };
  }, [user?.uid]);

  // Fetch contests when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchCurrentContests();
    }, [user?.uid])
  );

  const renderHeader = () => (
    <View style={{marginVertical: Metrix.VerticalSize(20)}}>
      <Text
        style={{
          color: Colors.white,
          fontSize: Metrix.customFontSize(18),
          fontFamily: fonts.Medium,
        }}>
        Previous Contests Winners
      </Text>
      <View style={{marginVertical: Metrix.VerticalSize(10)}}>
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 11, 21]}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({item, index}) => <PreviousContestCard data={item} />}
          keyExtractor={item => item?.toString()}
          ListEmptyComponent={
            <Text
              style={{
                fontFamily: fonts.Bold,
                color: Colors.white,
                fontSize: Metrix.customFontSize(22),
              }}>
              No Data Found
            </Text>
          }
        />
      </View>
      <View style={{marginVertical: Metrix.VerticalSize(20)}}>
        <Text
          style={{
            color: Colors.white,
            fontSize: Metrix.customFontSize(18),
            fontFamily: fonts.Medium,
          }}>
          Current Contests
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={gStyle.safeAreaContainer}>
      <View style={{paddingHorizontal: Metrix.HorizontalSize(20)}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 20,
          }}>
          <TouchableOpacity onPress={() => NavigationService.openDrawer()}>
            <Icons.FontAwesome
              name={'bars'}
              size={Metrix.customFontSize(22)}
              color={Colors.white}
            />
          </TouchableOpacity>
          <View>
            <Text style={styles.titleText}>Contests</Text>
          </View>
          <TouchableOpacity>
            <Icons.FontAwesome
              name={'bell'}
              size={Metrix.customFontSize(22)}
              color={Colors.appBgColor}
            />
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading contests...</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingBottom: Metrix.VerticalSize(20),
          }}
          ListHeaderComponent={renderHeader}
          data={currentContests}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => <ContestCard contest={item} />}
          keyExtractor={item => item?.id?.toString()}
          ListEmptyComponent={
            <View style={{justifyContent: 'center', alignItems: 'center', marginTop: 50}}>
              <Text
                style={{
                  fontFamily: fonts.Bold,
                  color: Colors.white,
                  fontSize: Metrix.customFontSize(22),
                  textAlign: 'center',
                }}>
                No Contests Available
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Light,
                  color: Colors.lighGray,
                  fontSize: Metrix.customFontSize(14),
                  textAlign: 'center',
                  marginTop: 10,
                }}>
                Check back later for new contests!
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default Contests;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(20),
    color: Colors.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Metrix.VerticalSize(100),
  },
  loadingText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
    color: Colors.white,
    marginTop: Metrix.VerticalSize(20),
    textAlign: 'center',
  },
});
