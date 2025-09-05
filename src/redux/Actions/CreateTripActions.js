import React, {Component} from 'react';
import {
  SET_APPROXIMATION_COST,
  SET_NOTES,
  SET_NUMBER_OF_TRAVELLERS,
  SET_TRIP_COVER_IMAGE,
  SET_TRIP_DATE,
  SET_TRIP_DAYS_PLAN,
  SET_TRIP_TYPE,
  SET_TRIP_LOCATION,
  CLEAR_DATA,
} from "../Constants";

export class CreateTripAction extends Component {
  static SetTripDate(payload) {
    return {type: SET_TRIP_DATE, payload};
  }
  static SetTripLocation(payload) {
    return {type: SET_TRIP_LOCATION, payload};
  }
  static SetTripType(payload) {
    return {type: SET_TRIP_TYPE, payload};
  }
  static SetTripDays(payload) {
    return {type: SET_TRIP_DAYS_PLAN, payload};
  }
  static SetNumberOfTravellers(payload) {
    return {type: SET_NUMBER_OF_TRAVELLERS, payload};
  }
  static SetCoverImage(payload) {
    return {type: SET_TRIP_COVER_IMAGE, payload};
  }
  static SetApproximationCost(payload) {
    return {type: SET_APPROXIMATION_COST, payload};
  }
  static SetNotes(payload) {
    return {type: SET_NOTES, payload};
  }
  static ClearData() {
    return {type: CLEAR_DATA};
  }
 
}

export default CreateTripAction;
