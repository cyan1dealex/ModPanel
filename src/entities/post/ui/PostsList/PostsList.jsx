import { Link, useLocation } from "react-router-dom";

import styles from "./PostsList.module.css";

export const PostsList = ({ posts, renderActions }) => {
    const location = useLocation();

    return (
        <div className={styles.postsList}>
            {posts.map((post) => (
                <article className={styles.postCard} key={post.id}>
                    <div>
                        <h3 className={styles.postTitle}>
                            <Link to={`/posts/${post.id}${location.search}`}>
                                {post.title}
                            </Link>
                        </h3>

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
            ))}
        </div>
    );
};
