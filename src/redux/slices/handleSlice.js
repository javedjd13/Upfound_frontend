import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: false,
 companyTab: "popular",
};

const handleSlice = createSlice({
  name: "handle",
  initialState: initialState,
  reducers: {
    // setToken(state, value) {
    //   state.token = value.payload;
    // },
    setSidebarOpen(state, value) {
      state.sidebarOpen = value.payload;
    },

    setCompanyTab(state, value) {
      state.companyTab = value.payload;
    },
    // setLoading(state, value) {
    //   state.loading = value.payload;
    // },
    // setSignupData(state, value) {
    //   state.signupData = value.payload;
    // },
  },
});

export const { setSidebarOpen , setCompanyTab} = handleSlice.actions;

export default handleSlice.reducer;
