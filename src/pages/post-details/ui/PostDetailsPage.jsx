import { useSelector } from "react-redux";
import { Link, useParams, useLocation } from "react-router-dom";

import { useGetPostByIdQuery } from "@/entities/post";
import { PostModerationActions } from "@/features/post-moderation";

import { PostDetailsSkeleton } from "./PostDetailsSkeleton";

import styles from "./PostDetailsPage.module.css";

export const PostDetailsPage = () => {
    const { postId } = useParams();
    const location = useLocation();

    const moderation = useSelector((state) => state.moderation);

    const {
        data: post,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetPostByIdQuery(postId);

    if (isLoading) {
        return <PostDetailsSkeleton />;
    }

    if (isError && error?.status === 404) {
        return (
            <div className={styles.errorState}>
                <h2>Publication not found</h2>

                <p>
                    The publication you're looking for doesn't exist.
                </p>

                <Link
                    to={`/posts${location.search}`}
                    className={styles.backLink}
                >
                    &larr; Back to posts
                </Link>
            </div>
        );
    }

    if (isError) {
        const errorMessage =
            error?.data?.message ||
            error?.error ||
            "Failed to load publication.";

        return (
            <div className={styles.errorState}>
                <p className={styles.error}>
                    Error: {errorMessage}
                </p>

                <button
                    type="button"
                    className={styles.retryButton}
                    onClick={refetch}
                >
                    Try again
                </button>
            </div>
        );
    }

    if (!post) {
        return <p>Publication not found.</p>;
    }

    const postStatus = moderation[post.id]?.status || "pending";
    const rejectReason = moderation[post.id]?.reason;

    return (
        <section className={styles.page}>
            <Link
                to={`/posts${location.search}`}
                className={styles.backLink}
            >
                &larr; Back to posts
            </Link>

            <div className={styles.header}>
                <div>
                    <p className={styles.postId}>
                        Publication #{post.id}
                    </p>

                    <h1 className={styles.title}>
                        {post.title}
                    </h1>
                </div>
            </div>

            <div className={styles.status}>
                <h2>Moderation status</h2>

                <span
                    className={`${styles.statusBadge} ${styles[postStatus]}`}
                >
                    {postStatus}
                </span>

                {postStatus === "rejected" && rejectReason && (
                    <p className={styles.reason}>
                        <strong>Rejection reason:</strong> {rejectReason}
                    </p>
                )}

                <PostModerationActions postId={post.id} />
            </div>

            <article className={styles.content}>
                <h2>Publication content</h2>

                <p className={styles.body}>
                    {post.body}
                </p>

                <div className={styles.tags}>
                    {post.tags.map((tag) => (
                        <span className={styles.tag} key={tag}>
                            {tag}
                        </span>
                    ))}
                </div>

                <div className={styles.statistics}>
                    <div>
                        <span>Likes</span>
                        <strong>{post.reactions.likes}</strong>
                    </div>

                    <div>
                        <span>Dislikes</span>
                        <strong>{post.reactions.dislikes}</strong>
                    </div>

                    <div>
                        <span>Views</span>
                        <strong>{post.views}</strong>
                    </div>

                    <div>
                        <span>Author ID</span>
                        <strong>{post.userId}</strong>
                    </div>
                </div>
            </article>
        </section>
    );
};