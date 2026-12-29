const BASE_URL = 'https://dummyjson.com';

export const getPosts = async () => {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    return data;
};
