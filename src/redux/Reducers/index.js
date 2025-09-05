import {combineReducers} from 'redux';
import AuthReducer from './AuthReducer';
import LoaderReducer from './LoaderReducer';
import CreateTripReducer from './CreateTripReducer';
import {persistStore, persistReducer} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const RootReducer = combineReducers({
  AuthReducer: persistReducer(persistConfig, AuthReducer),
  LoaderReducer,
  CreateTripReducer
});

export default RootReducer;
