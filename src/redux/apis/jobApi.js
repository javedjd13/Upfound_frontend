import { Apiservices } from "../api-service";
import { TAGS } from "../tags";

export const jobApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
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
      providesTags: (result, error, companyId) => [TAGS.COMPANY, TAGS.JOB],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetJobByIdQuery,
  useUpdateJobMutation,
  useGetAllJobsByCompanyQuery,
} = jobApi;
