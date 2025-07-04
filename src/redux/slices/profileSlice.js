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
      state.companyProfile = action.payload;
    },
 
  },
});

export const { setUserProfile , setCompanyProfile } = profileSlice.actions;
export default profileSlice.reducer;
