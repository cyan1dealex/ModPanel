import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

import styles from "./PostsList.module.css";

export const PostsList = ({ posts, renderActions }) => {
    const location = useLocation();

    const moderation = useSelector((state) => state.moderation);

    return (
        <div className={styles.postsList}>
            {posts.map((post) => {
                const status = moderation[post.id]?.status || "pending";

                return (
                    <article className={styles.postCard} key={post.id}>
                        <div>
                            <div className={styles.postHeader}>
                                <h3 className={styles.postTitle}>
                                    <Link to={`/posts/${post.id}${location.search}`}>
                                        {post.title}
                                    </Link>
                                </h3>

                                <span className={`${styles.statusBadge} ${styles[status]}`}>
                                    {status}
                                </span>
                            </div>

                            <p className={styles.text}>{post.body}</p>

                            <div className={styles.tags}>
                                {post.tags.map((tag) => (
                                    <span className={styles.tag} key={tag}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {renderActions && renderActions(post)}
                    </article>
                );
            })}
        </div>
    );
};
