import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,        // 🔑 normal auth token (can also be used for admin)
  userType: null,     // "JOBSEEKER" | "RECRUITER" | "ADMIN"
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
      state.userType = action.payload; // ✅ now can be ADMIN too
    },
    setNewUser(state, action) {
      state.newUser = action.payload;
    },
    signout(state) {
      state.token = null;
      state.userType = null;
      state.newUser = false;
    },
  },
});

export const { setToken, signout, setUserType, setNewUser } = authSlice.actions;
export default authSlice.reducer;
