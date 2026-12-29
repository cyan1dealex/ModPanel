import { useEffect, useState } from 'react';

import { getPosts } from '@/entities/post';
import { PostsList } from '@/entities/post';
import { PostsSearch } from '@/features/post-search';

import styles from './PostsPage.module.css';

export const PostsPage = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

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

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredPosts = posts.filter((post) => {
        const title = post.title.toLowerCase();
        const body = post.body.toLowerCase();

        return (
            title.includes(normalizedQuery) || body.includes(normalizedQuery)
        );
    });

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
                <div className={styles.left}>
                    <h1 className={styles.title}>Posts</h1>

                    <p className={styles.description}>
                        Manage and moderate publications
                    </p>
                </div>

                <PostsSearch value={searchQuery} onChange={setSearchQuery} />
            </div>

            {filteredPosts.length > 0 ? (
                <PostsList posts={filteredPosts} />
            ) : (
                <p className={styles.state}>No posts match your search.</p>
            )}
        </section>
    );
};
