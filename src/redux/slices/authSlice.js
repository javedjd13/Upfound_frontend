import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  userType: null,
  newUser: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload;
    },
    setUserType(state, action) {
      state.userType = action.payload;
    },
    setNewUser(state, action) {
      state.newUser = action.payload;
    },
    signout(state) {
      state.token = null;
      state.userType = null;
      state.newUser = false;
      //   state.user = null;
    },
  },
});

export const { setToken, signout, setUserType , setNewUser } = authSlice.actions;
export default authSlice.reducer;
