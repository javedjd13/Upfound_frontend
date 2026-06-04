import { createSlice } from "@reduxjs/toolkit";


const initialState = {


  // user: "jobseeker",
  sidebarOpen: false,
  companyTab: "popular",
  createFormData : null,
  isEditing : false,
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

    setCreateFormData(state , value){
      state.createFormData = value.payload;
    },

    setIsEditing(state, value){
      state.isEditing = value.payload
    }
  
    // setLoading(state, value) {
    //   state.loading = value.payload;
    // },
    // setSignupData(state, value) {
    //   state.signupData = value.payload;
    // },
  },
});

export const { setSidebarOpen, setCompanyTab , setCreateFormData, setIsEditing } = handleSlice.actions;

export default handleSlice.reducer;
