import { Apiservices } from "../api-service";

export const jobApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    createJob: builder.mutation({
      query: (jobData) => ({
        url: "/job/create",
        method: "POST",
        body: jobData,
      }),
      invalidatesTags: [{ type: "Job", id: "LIST" }],
    }),

    getJobById: builder.query({
      query: (jobId) => `/job/${jobId}`,
      providesTags: (result, error, jobId) => [{ type: "Job", id: jobId }],
    }),

    updateJob: builder.mutation({
      query: ({ id, data }) => ({
        url: `/job/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Job", id: "LIST" },
        { type: "Job", id },
      ],
    }),

    getAllJobsByCompany: builder.query({
      query: (companyId) => `/company/${companyId}`,
      providesTags: (result, error, companyId) => [
        { type: "Company", id: companyId },
        { type: "Job", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetJobByIdQuery,
  useUpdateJobMutation,
  useGetAllJobsByCompanyQuery,
} = jobApi;
