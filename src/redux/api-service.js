import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  // baseUrl: "https://upfound.in/api/v1",
  baseUrl: `${import.meta.env.VITE_BASE_URL}`, // 🔁 base URL for all API requests
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    const userType = getState().auth.userType;
    console.log(
      "userType from api-service:",
      userType,
      token,
      localStorage.getItem("persist:root")
    );

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const Apiservices = createApi({
  reducerPath: "apiservices", // 🔁 unique slice key
  baseQuery,
  tagTypes: ["User", "Company", "Job"], //  declare all your data tags here
  endpoints: (builder) => ({}), //  add actual endpoints
});
