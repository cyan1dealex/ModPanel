import { configureStore } from "@reduxjs/toolkit";

import { moderationReducer } from "@/entities/moderation";
import { postsApi } from "@/entities/post";

import {
    loadModeration,
    saveModeration,
} from "@/entities/moderation/model/storage";

export const store = configureStore({
    reducer: {
        moderation: moderationReducer,
        [postsApi.reducerPath]: postsApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(postsApi.middleware),

    preloadedState: {
        moderation: loadModeration(),
    },
});

let previousModeration = store.getState().moderation;

store.subscribe(() => {
    const currentModeration = store.getState().moderation;

    if (currentModeration !== previousModeration) {
        previousModeration = currentModeration;

        saveModeration(currentModeration);
    }
});