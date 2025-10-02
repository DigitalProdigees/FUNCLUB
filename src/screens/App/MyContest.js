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
import {DottedCard, Header} from '../../components';
import {ref, get, onValue, off} from 'firebase/database';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

// Function to generate random TID
const generateRandomTID = () => {
  return Math.floor(Math.random() * 1000000000000).toString();
};

// Contest data will be fetched from Firebase realtime database

const ContestCard = ({contest}) => {
  if (!contest) return null;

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
        onPress={() => {}} // Disable card press
        children={
          <View style={{}}>
            <View
              style={{
                paddingHorizontal: Metrix.HorizontalSize(-10),
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}>
              <View style={{flex: 1, marginRight: Metrix.HorizontalSize(10)}}>
                <Text style={{color: Colors.white, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(14)}}>
                  {contest.contestName || 'Contest Name'}
                </Text>
                <Text style={{color: Colors.lighGray, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(10)}}>
                  TID: {contest.tid || 'N/A'}
                </Text>
                {contest.description && (
                  <Text style={{
                    color: Colors.lighGray, 
                    fontFamily: fonts.Light, 
                    fontSize: Metrix.customFontSize(9),
                    marginTop: 2,
                    flexWrap: 'wrap'
                  }}>
                    {contest.description.length > 50 ? contest.description.substring(0, 50) + '...' : contest.description}
                  </Text>
                )}
                <Text style={{
                  color: contest.status === 'active' ? Colors.primary : Colors.lighGray, 
                  fontFamily: fonts.Medium,
                  fontSize: Metrix.customFontSize(10),
                  marginTop: 2
                }}>
                  Status: {contest.status?.toUpperCase() || 'ACTIVE'}
                </Text>
              </View>

              <TouchableOpacity
                onPress={handleViewDetails}
                style={{alignSelf: 'flex-start'}}>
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

const MyContest = () => {
  const [userContests, setUserContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector(state => state?.AuthReducer?.user);

  // Fetch user's contests from Firebase
  const fetchUserContests = async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching contests for user:', user.uid);
      
      // Query contests by userId
      const contestsRef = ref(db, `Contests/${user.uid}`);
      
      const snapshot = await get(contestsRef);
      const fetchedContests = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('Contests data:', data);
        
        // Convert object to array and add the key as id
        Object.keys(data).forEach((key) => {
          fetchedContests.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by createdAt descending (newest first)
        fetchedContests.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
        
        console.log('Fetched contests:', fetchedContests.length);
      } else {
        console.log('No contests found for this user');
      }
      
      setUserContests(fetchedContests);
    } catch (error) {
      console.error('Error fetching contests:', error);
      console.error('Error details:', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Set up real-time listener
  useEffect(() => {
    if (!user?.uid) {
      setUserContests([]);
      setLoading(false);
      return;
    }

    const contestsRef = ref(db, `Contests/${user.uid}`);
    
    const unsubscribe = onValue(contestsRef, (snapshot) => {
      const fetchedContests = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        
        Object.keys(data).forEach((key) => {
          fetchedContests.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by createdAt descending (newest first)
        fetchedContests.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
      }
      
      setUserContests(fetchedContests);
      setLoading(false);
    }, (error) => {
      console.error('Real-time listener error:', error);
      setUserContests([]);
      setLoading(false);
    });

    return () => {
      off(contestsRef, 'value', unsubscribe);
    };
  }, [user?.uid]);

  // Fetch contests when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchUserContests();
    }, [user?.uid])
  );

  const renderHeader = () => (
    <View style={{marginVertical: Metrix.VerticalSize(20)}}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
        <View style={{flex: 1}}>
          <Text
            style={{
              color: Colors.white,
              fontSize: Metrix.customFontSize(18),
              fontFamily: fonts.Medium,
            }}>
            My Created Contests
          </Text>
          <Text
            style={{
              color: Colors.lighGray,
              fontSize: Metrix.customFontSize(12),
              fontFamily: fonts.Light,
              marginTop: 5,
            }}>
            Manage and track your contest entries
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => NavigationService.navigate('EnterContest')}
          style={styles.createButton}>
          <Icons.Entypo
            name={'plus'}
            size={Metrix.customFontSize(16)}
            color={Colors.black}
          />
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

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
          <Text style={styles.headerTitle}>My Contests</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading your contests...</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingBottom: Metrix.VerticalSize(20),
          }}
          ListHeaderComponent={renderHeader}
          data={userContests}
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
                No Contests Created Yet
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Light,
                  color: Colors.lighGray,
                  fontSize: Metrix.customFontSize(14),
                  textAlign: 'center',
                  marginTop: 10,
                }}>
                Create your first contest to get started!
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default MyContest;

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(100),
  },
  loadingText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(16),
    color: Colors.white,
    marginTop: Metrix.VerticalSize(20),
    textAlign: 'center',
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Metrix.HorizontalSize(12),
    paddingVertical: Metrix.VerticalSize(8),
    borderRadius: 8,
  },
  createButtonText: {
    fontFamily: fonts.Medium,
    fontSize: Metrix.customFontSize(12),
    color: Colors.black,
    marginLeft: 4,
  },
});
