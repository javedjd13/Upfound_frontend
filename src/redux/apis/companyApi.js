import { Apiservices } from "../api-service";

export const companyApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    // Create company
    createCompany: builder.mutation({
      query: (companyData) => ({
        url: "/recruiter/company",
        method: "POST",
        body: companyData,
      }),
      invalidatesTags: [{ type: "Company", id: "LIST" }],
    }),

    // Update company by id
    updateCompany: builder.mutation({
      query: (data ) => ({
        url: "/recruiter/company",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: [{ type: "Company", id: "LIST" }],
    }),

    // Get single company by id
    getCompany: builder.query({
      query: () => "/recruiter/company",
      providesTags: [{ type: "Company", id: "LIST" }],
    }),

    // Get all companies
    // getAllCompanies: builder.query({
    //   query: () => `/company/all`,
    //   providesTags: (result) =>
    //     result
    //       ? [
    //           ...result.map(({ id }) => ({ type: "Company", id })),
    //           { type: "Company", id: "LIST" },
    //         ]
    //       : [{ type: "Company", id: "LIST" }],
    // }),
  }),
});

export const {
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
  useGetCompanyQuery,
  useGetAllCompaniesQuery,
} = companyApi;
