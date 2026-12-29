import styles from './PostsSearch.module.css';

export const PostsSearch = ({ value, onChange }) => {
    return (
        <div className={styles.search}>
            <label className={styles.label} htmlFor="posts-search">
                Search posts
            </label>

            <input
                id="posts-search"
                className={styles.input}
                type="search"
                placeholder="Search by title or content..."
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
};
