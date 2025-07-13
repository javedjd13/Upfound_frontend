
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import handleReducer from "./slices/handleSlice";
import profileReducer from './slices/profileSlice'
import companyFormReducer   from './slices/companyFormSlice'
import jobReducer from './slices/jobSlice'
import { Apiservices } from "./api-service";

export const rootReducers = combineReducers({
  auth: authReducer,
  handle: handleReducer,
  profile: profileReducer,
  companyForm : companyFormReducer,
  job: jobReducer,
  [Apiservices.reducerPath]: Apiservices.reducer,
});
