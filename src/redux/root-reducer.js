
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import handleReducer from "./slices/handleSlice";
import { Apiservices } from "./api-service";

export const rootReducers = combineReducers({
  auth: authReducer,
  handle: handleReducer,
  [Apiservices.reducerPath]: Apiservices.reducer,
});
