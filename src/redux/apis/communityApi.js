import { Apiservices } from "../api-service";

export const communityApi = Apiservices.injectEndpoints({
  endpoints: (builder) => ({
    createCommunityPost: builder.mutation({
      query: (formData) => ({
        url: "/community/post",
        method: "POST",
        body: formData,
      }),
    }),
    // Update post
    updateCommunityPost: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/community/post/${id}`,
        method: "PUT",
        body: formData,
      }),
    }),

    // Delete post
    deleteCommunityPost: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/community/post/${id}`,
        method: "DELETE",
        body: formData, // form-data send
      }),
    }),

    // Get all posts
    getAllCommunityPosts: builder.query({
      query: () => ({
        url: "/community/post",
        method: "GET",
      }),
    }),
  }),
});

export const { useCreateCommunityPostMutation,
  useUpdateCommunityPostMutation,
  useDeleteCommunityPostMutation,
  useGetAllCommunityPostsQuery
} = communityApi;

//