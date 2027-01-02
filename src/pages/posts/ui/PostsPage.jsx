import { usePostsPage } from "../model/usePostsPage";

import { PostsToolbar } from "./PostsToolbar";
import { PostsContent } from "./PostsContent";

import styles from "./PostsPage.module.css";

export const PostsPage = () => {
    const {
        searchQuery,
        selectedStatus,
        statusCounts,
        visiblePosts,
        isLoading,
        isError,
        isDebouncing,
        errorMessage,
        refetch,
        currentPage,
        totalPages,
        totalItems,
        hasNoPosts,
        handleSearchChange,
        handleStatusChange,
        handlePageChange,
    } = usePostsPage();

    if (isError) {
        return (
            <section className={styles.postsPage}>
                <div className={styles.heading}>
                    <h1 className={styles.title}>Posts</h1>

                    <p className={styles.description}>
                        Manage and moderate publications
                    </p>
                </div>
                
                <PostsContent
                    isError={isError}
                    errorMessage={errorMessage}
                    onRetry={refetch}
                />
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

            <PostsToolbar
                className={styles.toolbar}
                searchQuery={searchQuery}
                selectedStatus={selectedStatus}
                statusCounts={statusCounts}
                onSearchChange={handleSearchChange}
                onStatusChange={handleStatusChange}
            />

            <PostsContent
                posts={visiblePosts}
                isLoading={isLoading}
                isDebouncing={isDebouncing}
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                hasNoPosts={hasNoPosts}
                onPageChange={handlePageChange}
            />
        </section>
    );
};
