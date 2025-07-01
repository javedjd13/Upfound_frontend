import { createSlice } from "@reduxjs/toolkit";
import { s } from "framer-motion/client";

const initialState = {
  userType: localStorage.getItem("userType")
    ? JSON.parse(localStorage.getItem("userType"))
    : "jobseeker",

  // user: "jobseeker",
  sidebarOpen: false,
  companyTab: "popular",
};

// totalItems : localStorage.getItem("totalItems") ? JSON.parse(localStorage.getItem("totalItems")) : 0 ,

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

    setUserType(state, value) {
      state.userType = value.payload;
    },
    // setLoading(state, value) {
    //   state.loading = value.payload;
    // },
    // setSignupData(state, value) {
    //   state.signupData = value.payload;
    // },
  },
});

export const { setSidebarOpen, setCompanyTab, setUserType } = handleSlice.actions;

export default handleSlice.reducer;
