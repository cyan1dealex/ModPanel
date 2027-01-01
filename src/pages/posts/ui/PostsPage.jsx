import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { useGetPostsQuery, PostsList } from "@/entities/post";
import { PostsSearch } from "@/features/post-search";
import { PostStatusFilter } from "@/features/post-filter";
import { PostModerationActions } from "@/features/post-moderation";
import { Pagination } from "@/shared/ui/pagination";
import { useDebounce } from "@/shared/hooks/useDebounce";

import { PostsSkeleton } from "./PostsSkeleton";

import styles from "./PostsPage.module.css";

const POSTS_PER_PAGE = 10;

export const PostsPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // get values from URL
    const currentPage = Number(searchParams.get("page")) || 1;
    const searchQuery = searchParams.get("search") || "";
    const selectedStatus = searchParams.get("status") || "all";

    const debouncedSearchQuery = useDebounce(searchQuery);

    const moderation = useSelector((state) => state.moderation);

    // calculate API pagination
    const isStatusFilterActive = selectedStatus !== "all";

    const limit = isStatusFilterActive ? 0 : POSTS_PER_PAGE;
    const skip = isStatusFilterActive
        ? 0
        : (currentPage - 1) * POSTS_PER_PAGE;

    // get posts from API
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetPostsQuery({
        limit,
        skip,
        searchQuery: debouncedSearchQuery,
    });

    // get all posts for status counts
    const { data: allSearchData } = useGetPostsQuery({
        limit: 0,
        skip: 0,
        searchQuery: debouncedSearchQuery,
    });

    const posts = data?.posts ?? [];
    const postsForCounts = allSearchData?.posts ?? posts;

    // calculate status counts
    const statusCounts = {
        all: postsForCounts.length,
        pending: 0,
        approved: 0,
        rejected: 0,
    };

    postsForCounts.forEach((post) => {
        const status = moderation[post.id]?.status || "pending";

        statusCounts[status] += 1;
    });

    // filter posts by status
    const filteredPosts = posts.filter((post) => {
        const status = moderation[post.id]?.status || "pending";

        return selectedStatus === "all" || status === selectedStatus;
    });

    // get posts for current page
    let visiblePosts = filteredPosts;

    if (isStatusFilterActive) {
        const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
        const endIndex = startIndex + POSTS_PER_PAGE;

        visiblePosts = filteredPosts.slice(startIndex, endIndex);
    }

    // calculate total pages
    let totalItems = data?.total || 0;

    if (isStatusFilterActive) {
        totalItems = filteredPosts.length;
    }

    const totalPages = Math.ceil(totalItems / POSTS_PER_PAGE);

    // search handler
    const handleSearchChange = (value) => {
        const params = new URLSearchParams();

        if (value) {
            params.set("search", value);
        }

        if (selectedStatus !== "all") {
            params.set("status", selectedStatus);
        }

        setSearchParams(params, { replace: true });
    };

    // status filter handler
    const handleStatusChange = (value) => {
        const params = new URLSearchParams();

        if (searchQuery) {
            params.set("search", searchQuery);
        }

        if (value !== "all") {
            params.set("status", value);
        }

        setSearchParams(params);
    };

    // pagination handler
    const handlePageChange = (page) => {
        const params = new URLSearchParams();

        if (searchQuery) {
            params.set("search", searchQuery);
        }

        if (selectedStatus !== "all") {
            params.set("status", selectedStatus);
        }

        if (page > 1) {
            params.set("page", page);
        }

        setSearchParams(params);
    };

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

            {isLoading && <PostsSkeleton />}

            {!isLoading && visiblePosts.length > 0 && (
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
            )}

            {!isLoading && visiblePosts.length === 0 && (
                <p className={styles.state}>
                    {posts.length === 0
                        ? "No posts found."
                        : "No posts match the selected status."}
                </p>
            )}
        </section>
    );
};
