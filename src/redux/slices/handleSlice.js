import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: false,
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
    // setLoading(state, value) {
    //   state.loading = value.payload;
    // },
    // setSignupData(state, value) {
    //   state.signupData = value.payload;
    // },
  },
});

export const { setSidebarOpen } = handleSlice.actions;

export default handleSlice.reducer;
