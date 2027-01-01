import { useState } from "react";
import { useSelector } from "react-redux";

import { useGetPostsQuery, PostsList } from "@/entities/post";
import { PostsSearch } from "@/features/post-search";
import { PostStatusFilter } from "@/features/post-filter";
import { Pagination } from "@/shared/ui/pagination";
import { PostModerationActions } from "@/features/post-moderation";
import { useDebounce } from "@/shared/hooks/useDebounce";

import styles from "./PostsPage.module.css";

const POSTS_PER_PAGE = 10;

export const PostsPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const debouncedSearchQuery = useDebounce(searchQuery);

    const moderation = useSelector((state) => state.moderation);

    const isStatusFilterActive = selectedStatus !== "all";

    const limit = isStatusFilterActive ? 0 : POSTS_PER_PAGE;
    const skip = isStatusFilterActive
        ? 0
        : (currentPage - 1) * POSTS_PER_PAGE;

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useGetPostsQuery({
        limit,
        skip,
        searchQuery: debouncedSearchQuery,
    });

    const { data: allSearchData } = useGetPostsQuery({
        limit: 0,
        skip: 0,
        searchQuery: debouncedSearchQuery,
    });

    const posts = data?.posts ?? [];

    const postsForCounts = allSearchData?.posts ?? posts;

    const statusCounts = postsForCounts.reduce(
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

    const visiblePosts = isStatusFilterActive
        ? filteredPosts.slice(
            (currentPage - 1) * POSTS_PER_PAGE,
            currentPage * POSTS_PER_PAGE
        )
        : filteredPosts;

    const totalItems = isStatusFilterActive
        ? filteredPosts.length
        : data?.total ?? 0;

    const totalPages = Math.ceil(totalItems / POSTS_PER_PAGE);

    const isSearchDebouncing = searchQuery !== debouncedSearchQuery;

    const isUpdating = isFetching || isSearchDebouncing;

    const handleSearchChange = (value) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (value) => {
        setSelectedStatus(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) {
            return;
        }

        setCurrentPage(page);
    };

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
                        type="button"
                        className={styles.retry}
                        onClick={refetch}
                    >
                        Retry
                    </button>
                </div>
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
                    onChange={handleSearchChange}
                />

                <PostStatusFilter
                    value={selectedStatus}
                    onChange={handleStatusChange}
                    counts={statusCounts}
                />
            </div>

            {isUpdating && (
                <div className={styles.loadingDots} role="status" aria-label="Updating posts">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            )}

            {visiblePosts.length > 0 ? (
                <>
                    <PostsList
                        posts={visiblePosts}
                        renderActions={(post) => (
                            <PostModerationActions postId={post.id} />
                        )}
                    />

                    <div className={styles.paginationInfo}>
                        <span>
                            Page {currentPage} of {totalPages}
                        </span>

                        <span>
                            {totalItems} posts found
                        </span>
                    </div>

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </>
            ) : (
                <p className={styles.state}>
                    {posts.length === 0
                        ? "No posts found."
                        : "No posts match the selected status."}
                </p>
            )}
        </section>
    );
};