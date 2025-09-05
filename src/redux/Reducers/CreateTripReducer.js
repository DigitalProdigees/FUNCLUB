import { Images, NavigationService } from "../../config";
import {
  SET_APPROXIMATION_COST,
  SET_NOTES,
  SET_NUMBER_OF_TRAVELLERS,
  SET_TRIP_COVER_IMAGE,
  SET_TRIP_DATE,
  SET_TRIP_DAYS_PLAN,
  SET_TRIP_LOCATION,
  SET_TRIP_TYPE,
  CLEAR_DATA
} from "../Constants";

const initialState = {
  tripDate: null,
  tripLocation: null,
  daysPlan: [null, null, null],
  tripType: null,
  coverImage: null,
  approximationCost: "",
  numberOfTravellers: "",
  addANote: "",
  data: [
    {
      id: '8',
      name: 'Write About Trip',
      image: Images.notes,
      bwImage: Images.notesbw,
      modalType: 'Add A Note',
      data: null,
    },
    {
        id: '1',
        name: 'When Is Your Trip?',
        image: Images.calendar,
        bwImage: Images.calendarbw,
        data: null,
        onPress: ()=>NavigationService.navigate('WhenIsYourTrip')
    },
    {
        id: '2',
        name: 'Add Location',
        image: Images.flightLocation,
        bwImage: Images.flightbw,
        modalType: 'Add Location',
        data: null,
    },
    {
        id: '3',
        name: 'Days Plan',
        image: Images.description,
        bwImage: Images.descbw,
        data: null,
        onPress: ()=>NavigationService.navigate('DaysPlan')

    },
    {
        id: '4',
        name: 'Trip Type',
        modalType: 'Trip Type',
        image: Images.userCreateTrip,
        bwImage: Images.userbw,
        data: null,

    },
    {
        id: '5',
        name: 'Images',
        image: Images.upload,
        bwImage: Images.uploadbw,
        modalType: 'Upload Images',
        data: null,
    },
    {
        id: '6',
        name: 'Approximate Cost',
        modalType: 'Approximate Cost',
        image: Images.cash,
        bwImage: Images.cashbw,
        data: null,
    },
    {
        id: '7',
        name: 'Number of Travellers',
        modalType: 'Number Of Travelers',
        image: Images.addButton,
        bwImage: Images.addBw,
        data: null,
    },
   
  ]
 
};

export default function CreateTripReducer(state = initialState, action) {
  let myData = [...state?.data];
  switch (action.type) {

    case SET_NOTES:
      myData[0].data = action?.payload;
      state = {
        ...state,
        data: [...myData],
      };
      break;

    case SET_TRIP_DATE:
      myData[1].data = action?.payload;
      state = {
        ...state,
        data: [...myData],
      };
      break;
    case SET_TRIP_LOCATION:
      myData[2].data = action?.payload;
      
      state = {
        ...state,
        data: [...myData],
      };
      break;
    case SET_TRIP_DAYS_PLAN:
      myData[3].data = action?.payload;
      state = {
        ...state,
        data: [...myData],
      };
      break;
    case SET_TRIP_TYPE:
      myData[4].data = action?.payload;
      state = {
        ...state,
        data: [...myData],
      };
      break;
    case SET_TRIP_COVER_IMAGE:
      myData[5].data=action?.payload
      state = {
        ...state, 
        data: [...myData],
      };
      break;
    case SET_APPROXIMATION_COST:
      myData[6].data = action?.payload;
      state = {
        ...state,
        approximationCost: action?.payload,
      };
      break;
    case SET_NUMBER_OF_TRAVELLERS:
      myData[7].data = action?.payload;
      state = {
        ...state,
       data: [...myData]
      };
      break;
   

    case CLEAR_DATA:
      state = {
        ...state,
        data: initialState?.data?.map(val=>({...val,data: null})),
      };
      break;

    default:
      break;
  }
  return state;
}
