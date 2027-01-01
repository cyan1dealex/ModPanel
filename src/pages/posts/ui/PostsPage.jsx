import { useState } from "react";
import { useSelector } from "react-redux";

import { useGetPostsQuery } from "@/entities/post";
import { PostsList } from "@/entities/post";
import { PostsSearch } from "@/features/post-search";
import { PostStatusFilter } from "@/features/post-filter";
import { Pagination } from "@/shared/ui/pagination";
import { PostModerationActions } from "@/features/post-moderation";

import styles from "./PostsPage.module.css";

const POSTS_PER_PAGE = 10;

export const PostsPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetPostsQuery();

    const posts = data?.posts ?? [];

    const moderation = useSelector((state) => state.moderation);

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

    const totalPages = Math.ceil(
        filteredPosts.length / POSTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

    const paginatedPosts = filteredPosts.slice(
        startIndex,
        startIndex + POSTS_PER_PAGE
    );

    if (isLoading) {
        return (
            <section className={styles.postsPage}>
                <p className={styles.state}>Loading posts...</p>
            </section>
        );
    }

    if (isError) {
        const errorMessage =
            error?.data?.message ||
            error?.error ||
            "Failed to load posts.";

        return (
            <section className={styles.postsPage}>
                <div className={styles.state}>
                    <p className={styles.error}>
                        Error: {errorMessage}
                    </p>

                    <button
                        className={styles.retry}
                        onClick={refetch}
                    >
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
                    onChange={(value) => {
                        setSearchQuery(value);
                        setCurrentPage(1);
                    }}
                />

                <PostStatusFilter
                    value={selectedStatus}
                    onChange={(value) => {
                        setSelectedStatus(value);
                        setCurrentPage(1);
                    }}
                    counts={statusCounts}
                />
            </div>

            {paginatedPosts.length > 0 ? (
                <>
                    <PostsList
                        posts={paginatedPosts}
                        renderActions={(post) => (
                            <PostModerationActions postId={post.id} />
                        )}
                    />

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </>
            ) : (
                <p className={styles.state}>
                    No posts match your search and selected filter.
                </p>
            )}
        </section>
    );
};
