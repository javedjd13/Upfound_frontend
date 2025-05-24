import { combineReducers } from "@reduxjs/toolkit";
import handleReducer from '../slices/handleSlice'

const rootReducer = combineReducers({
  handle: handleReducer,
});

export default rootReducer;
