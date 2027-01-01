
import { useSelector } from "react-redux";

import { useGetPostsQuery } from "@/entities/post";

import styles from "./DashboardPage.module.css";

export const DashboardPage = () => {
    const {
        data,
        isLoading,
        isError,
    } = useGetPostsQuery();

    const moderation = useSelector((state) => state.moderation);

    const posts = data?.posts ?? [];

    const counts = posts.reduce(
        (result, post) => {
            const status = moderation[post.id]?.status ?? "pending";

            result[status] += 1;

            return result;
        },
        {
            pending: 0,
            approved: 0,
            rejected: 0,
        }
    );

    if (isLoading) {
        return <p>Loading dashboard...</p>;
    }

    if (isError) {
        return <p>Failed to load dashboard data.</p>;
    }

    return (
        <section className={styles.dashboardPage}>
            <h1 className={styles.title}>Dashboard</h1>

            <p className={styles.description}>
                Welcome to ModPanel
            </p>

            <div className={styles.stats}>
                <div className={styles.statCard}>
                    <p>Total posts</p>
                    <strong>{posts.length}</strong>
                </div>

                <div className={styles.statCard}>
                    <p>Pending</p>
                    <strong>{counts.pending}</strong>
                </div>

                <div className={styles.statCard}>
                    <p>Approved</p>
                    <strong>{counts.approved}</strong>
                </div>

                <div className={styles.statCard}>
                    <p>Rejected</p>
                    <strong>{counts.rejected}</strong>
                </div>
            </div>
        </section>
    );
};
