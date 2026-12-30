import { configureStore } from "@reduxjs/toolkit";

import { moderationReducer } from "@/entities/moderation";

export const store = configureStore({
    reducer: {
        moderation: moderationReducer,
    },
});