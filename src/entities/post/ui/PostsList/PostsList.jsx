import styles from './PostsList.module.css';

export const PostsList = ({ posts }) => {
    return (
        <div className={styles.postsList}>
            {posts.map((post) => (
                <article className={styles.postCard} key={post.id}>
                    <h3 className={styles.postTitle}>{post.title}</h3>

                    <p className={styles.postBody}>{post.body}</p>

                    <div className={styles.tags}>
                        {post.tags.map((tag) => (
                            <span className={styles.tag} key={tag}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </article>
            ))}
        </div>
    );
};
