import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "https://upfound.click/api/v1",
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;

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
