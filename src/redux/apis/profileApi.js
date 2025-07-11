import { Apiservices } from "../api-service";
import { TAGS } from "../tags";

export const profileApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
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

    createJobseekerProfile: builder.mutation({
      query: (profileData) => ({
        url: "/user/profile",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    addJobseekerResume: builder.mutation({
      query: (profileData) => ({
        url: "/user/resume",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [TAGS.USER],
    }),

    getJobseekerProfile: builder.query({
      query: () => "/user/userinfo",
      providesTags: [TAGS.USER],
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
  useGetJobseekerProfileQuery,

} = profileApi;
