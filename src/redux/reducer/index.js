// import { combineReducers } from "@reduxjs/toolkit";
import { configureStore } from "@reduxjs/toolkit";
import handleReducer from '../slices/handleSlice'




export const store = configureStore({
  reducer: {
    handle: handleReducer
  },
});

// const rootReducer = combineReducers({
//   handle: handleReducer,

// });

// export default rootReducer;
