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

    createJobseekerProfile: builder.mutation({
      query: (profileData) => ({
        url: "/auth/google",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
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
//   useCreateCompanyProfileMutation,
} = profileApi;
