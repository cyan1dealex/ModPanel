import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postsApi = createApi({
    reducerPath: "postsApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "https://dummyjson.com",
    }),

    endpoints: (builder) => ({
        getPosts: builder.query({
            query: ({ limit, skip, searchQuery }) => {
                const query = searchQuery.trim();

                if (query) {
                    return `/posts/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`;
                }

                return `/posts?limit=${limit}&skip=${skip}`;
            },
        }),

        getPostById: builder.query({
            query: (postId) => `/posts/${postId}`,
        }),
    }),
});

export const {
    useGetPostsQuery,
    useGetPostByIdQuery,
} = postsApi;
