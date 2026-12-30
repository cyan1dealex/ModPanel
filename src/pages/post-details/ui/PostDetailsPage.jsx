import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getPostById } from "@/entities/post";
import { PostModerationActions } from "@/features/post-moderation";

import styles from "./PostDetailsPage.module.css";

export const PostDetailsPage = () => {
    const { postId } = useParams();

    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const data = await getPostById(postId);
                setPost(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPost();
    }, [postId]);

    if (isLoading) {
        return <p>Loading publication...</p>;
    }

    if (error) {
        return <p className={styles.error}>Error: {error}</p>;
    }

    if (!post) {
        return <p>Publication not found.</p>;
    }

    return (
        <section className={styles.page}>
            <Link to="/posts" className={styles.backLink}>
                &larr; Back to posts
            </Link>

            <div className={styles.header}>
                <div>
                    <p className={styles.postId}>Publication #{post.id}</p>
                    <h1 className={styles.title}>{post.title}</h1>
                </div>
            </div>

            <article className={styles.content}>
                <h2>Publication content</h2>

                <p className={styles.body}>{post.body}</p>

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

            <section className={styles.moderation}>
                <h2>Moderation</h2>

                <PostModerationActions postId={post.id} />
            </section>
        </section>
    );
};