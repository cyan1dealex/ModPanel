import styles from './Header.module.css';

export const Header = () => {
    return (
        <header className={styles.header}>
            <div>
                <h1 className={styles.title}>Content moderation</h1>
                <p className={styles.subtitle}>Manage your content workspace</p>
            </div>

            <div className={styles.workspace}>
                <span className={styles.indicator} />
                <span>Workspace</span>
            </div>
        </header>
    );
};
