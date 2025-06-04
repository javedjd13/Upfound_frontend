import { combineReducers } from "@reduxjs/toolkit";
import handleReducer from '../slices/handleSlice'
import startupReducer from '../slices/startupSlice'

const rootReducer = combineReducers({
  handle: handleReducer,
  startup: startupReducer,
});

export default rootReducer;
