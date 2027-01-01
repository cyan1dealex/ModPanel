import { configureStore } from "@reduxjs/toolkit";

import { moderationReducer } from "@/entities/moderation";
import { postsApi } from "@/entities/post";

export const store = configureStore({
    reducer: {
        moderation: moderationReducer,
        [postsApi.reducerPath]: postsApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(postsApi.middleware),
});
