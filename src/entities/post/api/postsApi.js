const BASE_URL = "https://dummyjson.com";

export const getPosts = async () => {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
};

export const getPostById = async (postId) => {
    const response = await fetch(`${BASE_URL}/posts/${postId}`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
};