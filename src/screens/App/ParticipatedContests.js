import {
  FlatList,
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
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5}}>
                  <Text style={{color: Colors.white, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(14), flex: 1}}>
                    {contest.contestName || contest.name || 'Contest Name'}
                  </Text>
                
                </View>
                
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5}}>
                  <Text style={{color: Colors.lighGray, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(10)}}>
                    Description: {contest.description ? (contest.description.length > 30 ? contest.description.substring(0, 30) + '...' : contest.description) : 'N/A'}
                  </Text>
                
                </View>
                
               
                
                <Text style={{color: Colors.lighGray, fontFamily: fonts.Light, fontSize: Metrix.customFontSize(10)}}>
                  Entry ID: {contest.participationId || 'N/A'}
                </Text>
                {contest.participationDate && (
                    <Text style={{
                      color: Colors.primary,
                      fontFamily: fonts.Medium,
                      fontSize: Metrix.customFontSize(10),
                      marginTop: 5
                    }}>
                      Participated: {new Date(contest.participationDate).toLocaleDateString()}
                    </Text>
                  
                  )}
                    <Text style={{
                    color: contest.status === 'submitted' ? Colors.primary : Colors.lighGray,
                    fontFamily: fonts.Medium,
                    fontSize: Metrix.customFontSize(10),
                    marginTop: 5
                  }}>
                    Status: {contest.status?.toUpperCase() || 'SUBMITTED'}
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

const ParticipatedContests = () => {
  const [participatedContests, setParticipatedContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector(state => state?.AuthReducer?.user);

  // Fetch user's participated contests from Firebase
  const fetchParticipatedContests = async () => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching participated contests for user:', user.uid);
      
      // Query participated contests by userId
      const participatedContestsRef = ref(db, `participatedContests/${user.uid}/contests`);
      
      const snapshot = await get(participatedContestsRef);
      const fetchedContests = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('Participated contests data:', data);
        
        // Convert object to array and add the key as id
        Object.keys(data).forEach((key) => {
          fetchedContests.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by participationDate descending (newest first)
        fetchedContests.sort((a, b) => {
          const dateA = new Date(a.participationDate || 0);
          const dateB = new Date(b.participationDate || 0);
          return dateB - dateA;
        });
        
        console.log('Fetched participated contests:', fetchedContests.length);
      } else {
        console.log('No participated contests found for this user');
      }
      
      setParticipatedContests(fetchedContests);
    } catch (error) {
      console.error('Error fetching participated contests:', error);
      console.error('Error details:', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Set up real-time listener
  useEffect(() => {
    if (!user?.uid) {
      setParticipatedContests([]);
      setLoading(false);
      return;
    }

    const participatedContestsRef = ref(db, `participatedContests/${user.uid}/contests`);
    
    const unsubscribe = onValue(participatedContestsRef, (snapshot) => {
      const fetchedContests = [];
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        
        Object.keys(data).forEach((key) => {
          fetchedContests.push({
            id: key,
            ...data[key]
          });
        });
        
        // Sort by participationDate descending (newest first)
        fetchedContests.sort((a, b) => {
          const dateA = new Date(a.participationDate || 0);
          const dateB = new Date(b.participationDate || 0);
          return dateB - dateA;
        });
      }
      
      setParticipatedContests(fetchedContests);
      setLoading(false);
    }, (error) => {
      console.error('Real-time listener error:', error);
      setParticipatedContests([]);
      setLoading(false);
    });

    return () => {
      off(participatedContestsRef, 'value', unsubscribe);
    };
  }, [user?.uid]);

  // Fetch contests when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchParticipatedContests();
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
            My Contest Participations
          </Text>
          <Text
            style={{
              color: Colors.lighGray,
              fontSize: Metrix.customFontSize(12),
              fontFamily: fonts.Light,
              marginTop: 5,
            }}>
            View and track your contest entries
          </Text>
        </View>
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
          <Text style={styles.headerTitle}>Participated Contests</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading your participations...</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: Metrix.HorizontalSize(20),
            paddingBottom: Metrix.VerticalSize(20),
          }}
          ListHeaderComponent={renderHeader}
          data={participatedContests}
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
                No Contest Participations Yet
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Light,
                  color: Colors.lighGray,
                  fontSize: Metrix.customFontSize(14),
                  textAlign: 'center',
                  marginTop: 10,
                }}>
                Participate in your first contest to see it here!
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default ParticipatedContests;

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
});
