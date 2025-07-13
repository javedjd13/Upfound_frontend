import { Apiservices } from "../api-service";
import { TAGS } from "../tags";

export const companyApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    createCompany: builder.mutation({
      query: (companyData) => ({
        url: "/recruiter/company",
        method: "POST",
        body: companyData,
      }),
      invalidatesTags: [TAGS.COMPANY],
    }),

    updateCompany: builder.mutation({
      query: (data) => ({
        url: "/recruiter/company",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: [TAGS.COMPANY],
    }),

    getCompany: builder.query({
      query: () => "/recruiter/company",
      providesTags: [TAGS.COMPANY],
    }),
  }),
});

export const {
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
  useGetCompanyQuery,
} = companyApi;
