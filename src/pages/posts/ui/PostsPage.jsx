import { useEffect, useState } from 'react';

import { getPosts } from '@/entities/post';
import { PostsList } from '@/entities/post';

import styles from './PostsPage.module.css';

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
        return (
            <section className={styles.postsPage}>
                <p className={styles.state}>Loading posts...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className={styles.postsPage}>
                <div className={styles.state}>
                    <p className={styles.error}>Error: {error}</p>
                    <button className={styles.retry} onClick={loadPosts}>
                        Retry
                    </button>
                </div>
            </section>
        );
    }

    if (posts.length === 0) {
        return (
            <section className={styles.postsPage}>
                <p className={styles.state}>No posts found.</p>
            </section>
        );
    }

    return (
        <section className={styles.postsPage}>
            <div className={styles.heading}>
                <h1 className={styles.title}>Posts</h1>
                <p className={styles.description}>
                    Manage and moderate publications
                </p>
            </div>

            <PostsList posts={posts} />
        </section>
    );
};
