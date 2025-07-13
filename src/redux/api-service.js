import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BACKEND_API_BASEURL,
  credentials: "include", // ✅ sends cookies / session by default

  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    // console.log("My token: ", token)
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const Apiservices = createApi({
  reducerPath: "apiservices",
  baseQuery,
  tagTypes: ["User", "Company", "Job"],
  endpoints: (builder) => ({}),
});
