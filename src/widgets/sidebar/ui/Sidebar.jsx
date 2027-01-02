import { NavLink } from 'react-router-dom';

import styles from './Sidebar.module.css';

export const Sidebar = () => {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.brand}>
                <img
                    src="/icons/modpanel-logo.png"
                    alt=""
                    className={styles.logo}
                />

                <h2 className={styles.brandName}>ModPanel</h2>
            </div>

            <nav className={styles.nav} aria-label="Main navigation">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.link} ${styles.active}`
                            : styles.link
                    }
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/posts"
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.link} ${styles.active}`
                            : styles.link
                    }
                >
                    Posts
                </NavLink>
            </nav>
        </aside>
    );
};
