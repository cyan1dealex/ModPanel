import { useState } from "react";
import { useSelector } from "react-redux";

import { useGetPostsQuery, PostsList } from "@/entities/post";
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

    const skip = (currentPage - 1) * POSTS_PER_PAGE;

    const {
        data,
        isFetching,
        isError,
        error,
        refetch,
    } = useGetPostsQuery({
        limit: POSTS_PER_PAGE,
        skip,
        searchQuery,
    });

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

    const filteredPosts = posts.filter((post) => {
        const postStatus = moderation[post.id]?.status ?? "pending";

        return (
            selectedStatus === "all" ||
            postStatus === selectedStatus
        );
    });

    const totalPages = Math.ceil(
        (data?.total ?? 0) / POSTS_PER_PAGE
    );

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

    if (isFetching) {
        return (
            <section className={styles.postsPage}>
                <p className={styles.state}>Loading posts...</p>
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

            {filteredPosts.length > 0 ? (
                <PostsList
                    posts={filteredPosts}
                    renderActions={(post) => (
                        <PostModerationActions postId={post.id} />
                    )}
                />
            ) : (
                <p className={styles.state}>
                    {posts.length === 0
                        ? "No posts found."
                        : "No posts match your selected status."}
                </p>
            )}

            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </section>
    );
};
