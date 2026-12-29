import styles from './DashboardPage.module.css';

export const DashboardPage = () => {
    return (
        <section className={styles.dashboardPage}>
            <h1 className={styles.title}>Dashboard</h1>
            <p className={styles.description}>Welcome to ModPanel</p>
        </section>
    );
};
