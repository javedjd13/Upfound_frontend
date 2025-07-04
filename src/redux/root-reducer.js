
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import handleReducer from "./slices/handleSlice";
import profileReducer from './slices/profileSlice'
import { Apiservices } from "./api-service";

export const rootReducers = combineReducers({
  auth: authReducer,
  handle: handleReducer,
  profile: profileReducer,
  [Apiservices.reducerPath]: Apiservices.reducer,
});
