import { Apiservices } from "../api-service";

export const authApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (userData) => ({
        url: "/auth/login",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: ["user"],
    }),
    loginWithGoogle: builder.mutation({
      query: ({ token, role }) => ({
        url: "/auth/google",
        method: "POST",
        body: { token, role },
      }),
      invalidatesTags: ["user"],
    }),
  }),
});

export const { useLoginUserMutation, useLoginWithGoogleMutation } = authApi;
