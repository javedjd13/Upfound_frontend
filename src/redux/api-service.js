import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BACKEND_API_BASEURL,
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
<<<<<<< HEAD
  reducerPath: "apiservices",
  baseQuery,
  tagTypes: ["User", "Company", "Job"],
  endpoints: (builder) => ({}),
=======
  reducerPath: "apiservices", // 🔁 unique slice key
  baseQuery,
  tagTypes: ["User", "Company", "Job"], //  declare all your data tags here
  endpoints: (builder) => ({}), //  add actual endpoints
>>>>>>> 428e2cf522ae3abb97dab187fe809eb6ac0fa00b
});
