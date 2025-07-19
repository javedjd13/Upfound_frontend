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

    // jobeeker profile api

    createJobseekerProfile: builder.mutation({
      query: (profileData) => ({
        url: "/user/profile",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    addJobseekerResume: builder.mutation({
      query: (resume) => ({
        url: "/user/resume",
        method: "POST",
        body: resume,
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

    // get users data
    getJobseekerProfile: builder.query({
      query: () => "/user/profile",
      providesTags: [TAGS.USER],
    }),

    // post jobseeker profile data
    userProfileOverview: builder.mutation({
      query: (profileData) => ({
        url: "/user/profile-overview",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),
    // getJobseekerProfileDetails: builder.query({
    //   query: () => "/user/profile",
    //   providesTags: [TAGS.USER],
    // }),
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
  useUserProfileOverviewMutation,
  // useGetJobseekerProfileDetailsQuery
} = profileApi;
