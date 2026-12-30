import { createSlice } from "@reduxjs/toolkit";

const initialState = {};

const moderationSlice = createSlice({
    name: "moderation",
    initialState,
    reducers: {
        approvePost: (state, action) => {
            const postId = action.payload;

            state[postId] = {
                status: "approved",
                reason: null,
            };
        },

        rejectPost: (state, action) => {
            const { postId, reason } = action.payload;

            state[postId] = {
                status: "rejected",
                reason,
            };
        },

        resetModeration: (state, action) => {
            const postId = action.payload;

            delete state[postId];
        },
    },
});

export const {
    approvePost,
    rejectPost,
    resetModeration,
} = moderationSlice.actions;

export const moderationReducer = moderationSlice.reducer;
