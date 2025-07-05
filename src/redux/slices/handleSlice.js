import { createSlice } from "@reduxjs/toolkit";


const initialState = {


  // user: "jobseeker",
  sidebarOpen: false,
  companyTab: "popular",
  companyFormData: null,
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

    setCompanyFormData(state, value){
      state.companyFormData = value.payload;
    }
  
    // setLoading(state, value) {
    //   state.loading = value.payload;
    // },
    // setSignupData(state, value) {
    //   state.signupData = value.payload;
    // },
  },
});

export const { setSidebarOpen, setCompanyTab, setCompanyFormData } = handleSlice.actions;

export default handleSlice.reducer;
