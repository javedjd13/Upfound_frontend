import { Apiservices } from "../api-service";


export const profileApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    createRecruiterProfile: builder.mutation({
      query: (profileData) => ({
        url: "/recruiter/profile",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),

    getRecruiterProfile: builder.query({
      query: () => ({
        url: "/recruiter/profile",
        method: "GET",
      }),
      providesTags: [{ type: "User", id: "LIST" }],
    }),

    createJobseekerProfile: builder.mutation({
      query: (profileData) => ({
        url: "/jobseeker/profile",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),

    getJobseekerProfile: builder.query({
      query: () => ({
        url: "/jobseeker/profile",
        method: "GET",
      }),
      providesTags: [{ type: "User", id: "LIST" }],
    }),

    // createCompanyProfile: builder.mutation({
    //   query: (profileData) => ({
    //     url: "/recruiter/company",
    //     method: "POST",
    //     body: profileData,
    //   }),
    //   invalidatesTags: [{ type: "Company", id: "LIST" }],
    // }),
  }),
});

export const {
  useCreateRecruiterProfileMutation,
  useCreateJobseekerProfileMutation,
  useLazyGetRecruiterProfileQuery,
  useGetRecruiterProfileQuery,
  useGetJobseekerProfileQuery,
  useLazyGetJobseekerProfileQuery,
//   useCreateCompanyProfileMutation,
} = profileApi;
