import { useEffect, useState } from 'react';

import { getPosts } from '@/entities/post';
import { PostsList } from '@/entities/post';

export const PostsPage = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadPosts = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const data = await getPosts();

            setPosts(data.posts);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadPosts();
    }, []);

    if (isLoading) {
        return <p>Loading posts...</p>;
    }

    if (error) {
        return (
            <div>
                <p>Error: {error}</p>
                <button onClick={loadPosts}>Retry</button>
            </div>
        );
    }

    if (posts.length === 0) {
        return <p>No posts found.</p>;
    }

    return (
        <section>
            <h1>Posts</h1>
            <p>Manage and moderate publications</p>

            <PostsList posts={posts} />
        </section>
    );
};
