import { Apiservices } from "../api-service";
import { TAGS } from "../tags";

export const jobApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    // recruiter job apis

    createJob: builder.mutation({
      query: (jobData) => ({
        url: "/job/create",
        method: "POST",
        body: jobData,
      }),
      invalidatesTags: [TAGS.JOB],
    }),

    getJobById: builder.query({
      query: (jobId) => `/job/${jobId}`,
      providesTags: (result, error, jobId) => [
        TAGS.JOB,
        { type: TAGS.JOB.type, id: jobId },
      ],
    }),

    updateJob: builder.mutation({
      query: ({ id, data }) => ({
        url: `/job/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        TAGS.JOB,
        { type: TAGS.JOB.type, id },
      ],
    }),

    getAllJobsByCompany: builder.query({
      query: (companyId) => `/company/${companyId}`,
      providesTags: [TAGS.COMPANY, TAGS.JOB],
    }),

    // jobseekers job apis

    getPopularJobs: builder.query({
      query: () => "/job/popular",
      providesTags: [TAGS.JOB],
    }),

    getNewJobs: builder.query({
      query: () => "/job/newJobs",
      providesTags: [TAGS.JOB],
    }),

    getNewJobs: builder.query({
      query: () => "/job/newJobs",
      providesTags: [TAGS.JOB],
    }),

    getProfileBasedJobs: builder.query({
      query: () => "/job/profileBased-jobs",
      providesTags: [TAGS.JOB],
    }),

    getAllStartups: builder.query({
      query: () => "/job/all-startups",
      providesTags: [TAGS.JOB, TAGS.COMPANY],
    }),

    getStartupDetailsById: builder.query({
      query: (startupId) => `/job/startup/${startupId}`,
      providesTags: [ TAGS.COMPANY],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetJobByIdQuery,
  useUpdateJobMutation,
  useGetAllJobsByCompanyQuery,
  useGetPopularJobsQuery,
  useGetNewJobsQuery,
  useGetProfileBasedJobsQuery,
  useGetAllStartupsQuery,
  useGetStartupDetailsByIdQuery,

} = jobApi;
