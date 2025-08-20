import { Apiservices } from "../api-service";
import { TAGS } from "../tags";

export const authApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (userData) => ({
        url: "/auth/login",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    loginWithGoogle: builder.mutation({
      query: ({ token, role }) => ({
        url: "/auth/google",
        method: "POST",
        body: { token, role },
      }),
      invalidatesTags: [TAGS.USER],
    }),

    signoutUser: builder.mutation({
      query: () => ({
        url: "/auth/sign-out",
        method: "POST",
      }),
      invalidatesTags: [TAGS.USER],
    }),
  }),
});

export const {
  // useLoginUserMutation,
  useLoginWithGoogleMutation,
  useSignoutUserMutation,
} = authApi;
