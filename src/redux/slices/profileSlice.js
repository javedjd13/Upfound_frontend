import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userProfile: null,
  companyProfile: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setUserProfile(state, action) {
      state.userProfile = action.payload;
    },
    setCompanyProfile(state, action) {
      console.log("Set company mei hai redux")
      state.companyProfile = action.payload;
    },
    
    signoutProfile(state ){
      state.companyProfile = null;
      state.userProfile = null
    }
 
  },
});

export const { setUserProfile , setCompanyProfile , signoutProfile } = profileSlice.actions;
export default profileSlice.reducer;
