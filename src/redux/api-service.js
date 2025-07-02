import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BACKEND_API_BASEURL,
  credentials: "include", // ✅ sends cookies / session by default

  prepareHeaders: (headers, { getState }) => {
    // 🚀 Check for explicit flags set by individual endpoints

    if (headers.get("addAuth")) {
      headers.delete("addAuth");

      // ✅ With redux-persist, this will still be populated after refresh
      const token = getState().auth?.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    }

    // ✅ By default: don't set Authorization header at all.
    // This means you'll explicitly enable it on endpoints via addAuth.
    return headers;
  },
});

export const Apiservices = createApi({
  reducerPath: "apiservices", // 🔁 unique slice key in Redux store
  baseQuery,
  tagTypes: ["User", "Company", "Job"], // 🏷️ declare all your data tags here
  endpoints: (builder) => ({}), // 🔧 you'll add actual endpoints in separate modules or here
});
