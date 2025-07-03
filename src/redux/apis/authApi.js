import { Apiservices } from "../api-service";

export const authApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (userData) => ({
        url: "/auth/login",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),
    loginWithGoogle: builder.mutation({
      query: ({ token, role }) => ({
        url: "/auth/google",
        method: "POST",
        body: { token, role },
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),
    signoutUser: builder.mutation({
      query: () => ({
        url: "/auth/sign-out",
        method: "POST",
      }),
      meta: { addAuth: true },
    }),
  }),
});

export const { useLoginUserMutation, useLoginWithGoogleMutation , useSignoutUserMutation} = authApi;
