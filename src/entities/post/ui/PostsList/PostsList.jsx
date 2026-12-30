import styles from "./PostsList.module.css";

export const PostsList = ({ posts, renderActions }) => {
    return (
        <div className={styles.postsList}>
            {posts.map((post) => (
                <article className={styles.postCard} key={post.id}>
                    
                    <div>
                        <h3 className={styles.postTitle}>{post.title}</h3>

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