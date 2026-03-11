import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://192.168.31.161:5023/api",
    prepareHeaders: (headers, { getState }) => {
      // getState().auth.token isliye kyunki humne upar state.token set kiya hai
      const token = getState().auth.token;

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
   getRecentPosts: builder.query({
  // Accept an object for pagination (e.g., { pageSize: 20 })
  query: (params) => ({
    url: "/Blogs/GetAllBlogs",
    params: {
      PageNumber: params?.pageNumber || 1,
      PageSize: params?.pageSize || 20, // Increase this to 20
    }
  }),
  providesTags: ["Post"],
}), 

   deletePost: builder.mutation({
  query: (id) => ({
    url: `/Blogs/Delete?id=${id}`, // Ensure this matches your API route
    method: "DELETE",
  }),
  invalidatesTags: ["Post"], // This triggers a re-fetch of 'getRecentPosts'
}),

    getSinglePost: builder.query({
      query: (id) => `/Blogs/GetBlogById?id=${id}`,
      providesTags: (result, error, id) => [{ type: "Post", id }],
    }),
    createPost: builder.mutation({
      query: (newPost) => ({
        url: "Blogs/CreateBlog",
        method: "POST",
        body: newPost,
      }),
      invalidatesTags: ["Post"],
    }),
    createComment: builder.mutation({
      query: (commentData) => ({
        url: "Comment/CreateComment",
        method: "POST",
      body: commentData,
      }),
      invalidatesTags: ["Post"], // Refetches the post so the new comment appears instantly
    }),
   getAllComments: builder.query({
  query: (params) => ({
    url: 'Comment/GetAllComments',
    params: {
      // These keys MUST match the casing in your URL exactly
      IsDeleted: params.isDeleted ?? false,
      Search: params.search || "",
      PageNumber: params.pageNumber || 1,
      PageSize: params.pageSize || 10,
      SortBy: params.sortBy || "title",
      IsAscending: params.isAscending ?? true,
      BlogId: params.blogId,
      ParrentCommentId: params.parentId || "00000000-0000-0000-0000-000000000000"
    },
  }),
  providesTags: ['Post'],
}),
    loginUser: builder.mutation({
      query: (credentials) => ({
        url: "/Auth/Login",
        method: "POST",
        body: credentials,
      }),
    }),
    registerUser: builder.mutation({
      query: (userData) => ({
        url: "/Auth/Register",
        method: "POST",
        body: userData,
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useGetRecentPostsQuery,
  useCreatePostMutation,
  useGetSinglePostQuery,
  useCreateCommentMutation,
   useGetAllCommentsQuery,
   useDeletePostMutation,
} = blogApi;

export default blogApi;
