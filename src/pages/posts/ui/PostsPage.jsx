import { useEffect, useState } from "react";

import { getPosts } from "@/entities/post";
import { PostsList } from "@/entities/post";
import { PostsSearch } from "@/features/post-search";
import { PostStatusFilter } from "@/features/post-filter";

import styles from "./PostsPage.module.css";

export const PostsPage = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("all");

    const [moderation, setModeration] = useState({
        1: { status: "approved", reason: null },
        2: { status: "rejected", reason: "Inappropriate content" },
    });

    const statusCounts = posts.reduce(
        (counts, post) => {
            const status = moderation[post.id]?.status ?? "pending";

            counts[status] += 1;
            counts.all += 1;

            return counts;
        },
        {
            all: 0,
            pending: 0,
            approved: 0,
            rejected: 0,
        }
    );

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

        const matchesSearch =
            title.includes(normalizedQuery) ||
            body.includes(normalizedQuery);

        const postStatus = moderation[post.id]?.status ?? "pending";

        const matchesStatus =
            selectedStatus === "all" ||
            postStatus === selectedStatus;

        return matchesSearch && matchesStatus;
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
                <h1 className={styles.title}>Posts</h1>

                <p className={styles.description}>
                    Manage and moderate publications
                </p>
            </div>

            <div className={styles.toolbar}>
                <PostsSearch
                    value={searchQuery}
                    onChange={setSearchQuery}
                />

                <PostStatusFilter
                    value={selectedStatus}
                    onChange={setSelectedStatus}
                    counts={statusCounts}
                />
            </div>

            {filteredPosts.length > 0 ? (
                <PostsList posts={filteredPosts} />
            ) : (
                <p className={styles.state}>
                    No posts match your search and selected filter.
                </p>
            )}
        </section>
    );
};
