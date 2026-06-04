// companyFormSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  companyName: "",
  location: "",
  companyStage: "",
  companySize: "",
  workEmail: "",
  companyType: "",
  companySummary: "",
  fundingDetails: "",
  socialLink: ["", "", ""],
};

export const companyFormSlice = createSlice({
  name: "companyForm",
  initialState,
  reducers: {
    setCompanyFormData: (state, action) => {
      return { ...state, ...action.payload };
    },
    resetCompanyFormData: () => initialState,
  },
});

export const { setCompanyFormData, resetCompanyFormData } =
  companyFormSlice.actions;
export default companyFormSlice.reducer;
