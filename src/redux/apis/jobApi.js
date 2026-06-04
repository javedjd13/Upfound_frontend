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

    getJobSkills: builder.query({
      query: () => "/job/job-skills",
      providesTags: [TAGS.JOB],
    }),

    getPopularJobs: builder.query({
      query: (page = 1) => `/job/popular?page=${page}`,
      providesTags: [TAGS.JOB],
    }),

    getNewJobs: builder.query({
      query: (page = 1) => `/job/newJobs?page=${page}`,
      providesTags: [TAGS.JOB],
    }),

    getProfileBasedJobs: builder.query({
      query: (page = 1) => `/job/profileBased-jobs?page=${page}`,
      providesTags: [TAGS.JOB],
    }),

    getAllStartups: builder.query({
      query: (page = 1) => `/job/all-startups?page=${page}`,
      providesTags: [TAGS.JOB, TAGS.COMPANY],
    }),

    getStartupDetailsById: builder.query({
      query: (startupId) => `/job/startup/${startupId}`,
      providesTags: [TAGS.COMPANY],
    }),

    getSimilarJobs: builder.query({
      query: (jobId) => `/job/similar-jobs/${jobId}`,
      providesTags: [TAGS.JOB],
    }),

    getJobById: builder.query({
      query: (jobId) => `/job/${jobId}`,
      providesTags: (result, error, jobId) => [
        TAGS.JOB,
        { type: TAGS.JOB.type, id: jobId },
      ],
    }),

    applyJob: builder.mutation({
      query: ({ id, data }) => ({
        url: `/job/apply/${id}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        TAGS.USET,
        TAGS.JOB,
        { type: TAGS.JOB.type, id },
      ],
    }),

    getAppliedJobs: builder.query({
      query: () => "job/applied-jobs",
      providesTags: [TAGS.JOB],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetJobByIdQuery,
  useUpdateJobMutation,
  useGetAllJobsByCompanyQuery,
  useGetJobSkillsQuery,
  useGetPopularJobsQuery,
  useGetNewJobsQuery,
  useGetProfileBasedJobsQuery,
  useGetAllStartupsQuery,
  useGetStartupDetailsByIdQuery,
  useGetSimilarJobsQuery,
  useApplyJobMutation,
  useGetAppliedJobsQuery,

} = jobApi;
