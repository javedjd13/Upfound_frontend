import { Apiservices } from "../api-service";
import { TAGS } from "../tags";

export const profileApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    //recruiter  profile api

    createRecruiterProfile: builder.mutation({
      query: (profileData) => ({
        url: "/recruiter/profile",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    getRecruiterProfile: builder.query({
      query: () => "/recruiter/profile",
      providesTags: [TAGS.USER],
    }),

    updateRecruiterProfile: builder.mutation({
      query: (updatedData) => ({
        url: "/recruiter/profile",
        method: "PUT",
        body: updatedData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    // // jobeeker profile api

    // createJobseekerProfile: builder.mutation({
    //   query: (profileData) => ({
    //     url: "/user/profile",
    //     method: "POST",
    //     body: profileData,
    //   }),
    //   invalidatesTags: [TAGS.USER],
    // }),

    // addJobseekerResume: builder.mutation({
    //   query: (formData) => ({
    //     url: "/user/resume",
    //     method: "POST",
    //     body: formData,
    //   }),
    //   invalidatesTags: [TAGS.USER],
    // }),

    // addJobseekerPreferences: builder.mutation({
    //   query: (preferenceData) => ({
    //     url: "/user/preferences",
    //     method: "POST",
    //     body: preferenceData,
    //   }),
    //   invalidatesTags: [TAGS.USER],
    // }),

    // addJobseekerCulture: builder.mutation({
    //   query: (cultureData) => ({
    //     url: "/user/culture",
    //     method: "POST",
    //     body: cultureData,
    //   }),
    //   invalidatesTags: [TAGS.USER],
    // }),

    // get users data
    //   getJobseekerProfile: builder.query({
    //     query: () => "/user/profile",
    //     providesTags: [TAGS.USER],
    //   }),

    getAdminProfile: builder.query({
      query: () => "/admin/profile",
      providesTags: [TAGS.USER],
    }),

    //   // post jobseeker profile data
    //   userProfileOverview: builder.mutation({
    //     query: (profileData) => ({
    //               // url: "/user/profile-overview",
    //       method: "POST",
    //       body: profileData,
    //     }),
    //     invalidatesTags: [TAGS.USER],
    //   }),

    //   //  addJobseekerProjectLInk
    //   addJobseekerProjectLinks: builder.mutation({
    //     query: ({ links }) => ({
    //       url: "/user/projectLink",
    //       method: "POST",
    //       body: { links },
    //     }),
    //     invalidatesTags: [TAGS.USER],
    //   }),

    //   // upload jobseeker profile picture
    //   uploadJobseekerProfilePicture: builder.mutation({
    //     query: (formData) => ({
    //       url: "/user/profile-picture",
    //       method: "PUT",
    //       body: formData, // ✅ FormData here
    //     }),
    //     invalidatesTags: ["User"],
    //   }),

    createJobseekerProfile: builder.mutation({
      query: (profileData) => ({
        url: "/user/profile", // same as backend
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    addJobseekerResume: builder.mutation({
      query: (formData) => ({
        url: "/user/resume",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    addJobseekerPreferences: builder.mutation({
      query: (preferenceData) => ({
        url: "/user/preferences",
        method: "POST",
        body: preferenceData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    addJobseekerCulture: builder.mutation({
      query: (cultureData) => ({
        url: "/user/culture",
        method: "POST",
        body: cultureData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    getJobseekerProfile: builder.query({
      query: () => "/user/profile",
      providesTags: [TAGS.USER],
    }),

    userProfileOverview: builder.mutation({
      query: (profileData) => ({
        url: "/user/profile-overview",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    addJobseekerProjectLinks: builder.mutation({
      query: ({ links }) => ({
        url: "/user/projectLink",
        method: "POST",
        body: { links },
      }),
      invalidatesTags: [TAGS.USER],
    }),

    uploadJobseekerProfilePicture: builder.mutation({
      query: (formData) => ({
        url: "/user/profile/picture",
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: [TAGS.USER],
    }),
  }),
});

export const {
  useCreateRecruiterProfileMutation,
  useLazyGetRecruiterProfileQuery,
  useLazyGetJobseekerProfileQuery,
  useGetRecruiterProfileQuery,
  useUpdateRecruiterProfileMutation,
  useCreateJobseekerProfileMutation,
  useAddJobseekerResumeMutation,
  useAddJobseekerPreferencesMutation,
  useAddJobseekerCultureMutation,
  useGetJobseekerProfileQuery,
  useGetAdminProfileQuery,
  useAddJobseekerProjectLinksMutation,
  useUserProfileOverviewMutation,
  useUploadJobseekerProfilePictureMutation,
} = profileApi;
