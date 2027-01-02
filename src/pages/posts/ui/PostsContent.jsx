import { PostsList } from "@/entities/post";
import { PostModerationActions } from "@/features/post-moderation";
import { Pagination } from "@/shared/ui/pagination";

import { PostsSkeleton } from "./PostsSkeleton";

import styles from "./PostsPage.module.css";

export const PostsContent = ({
    posts,
    isLoading,
    isDebouncing,
    isError,
    errorMessage,
    onRetry,
    currentPage,
    totalPages,
    totalItems,
    hasNoPosts,
    onPageChange,
}) => {
    if (isError) {
        return (
            <div className={styles.state}>
                <p className={styles.error}>
                    Error: {errorMessage}
                </p>

                <button
                    type="button"
                    className={styles.retry}
                    onClick={onRetry}
                >
                    Retry
                </button>
            </div>
        );
    }

    if (isLoading) {
        return <PostsSkeleton />;
    }

    if (posts.length === 0) {
        return (
            <p className={styles.state}>
                {hasNoPosts
                    ? "No posts found."
                    : "No posts match the selected status."}
            </p>
        );
    }

    return (
        <>
            {isDebouncing && (
                <div className={styles.loadingDots}>
                    <span />
                    <span />
                    <span />
                </div>
            )}

            <PostsList
                posts={posts}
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
                onPageChange={onPageChange}
            />
        </>
    );
};