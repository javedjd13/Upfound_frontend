//Here we have to write save startup logic
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  appliedJob : null,
  companyData : null,
};

const startupSlice = createSlice({
  name: "startup",
  initialState: initialState,
  reducers: {
    // setToken(state, value) {
    //   state.token = value.payload;
    // },
    setApplyJob(state, value) {
      state.appliedJob = value.payload;
    },
    setCompanyData(state, value) {
      state.companyData = value.payload;
    },

    // setLoading(state, value) {
    //   state.loading = value.payload;
    // },
    // setSignupData(state, value) {
    //   state.signupData = value.payload;
    // },
  },
});

export const { setApplyJob , setCompanyData} = startupSlice.actions;

export default startupSlice.reducer;
