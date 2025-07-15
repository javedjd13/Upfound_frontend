import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const locationApi = createApi({
  reducerPath: "locationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://countriesnow.space/api/v0.1/countries/cities",
  }),
  endpoints: (builder) => ({
    getCities: builder.mutation({
      query: (country) => ({
        method: "POST",
        body: country,
      }),
    }),
  }),
});

export const { useGetCitiesMutation} = locationApi;
