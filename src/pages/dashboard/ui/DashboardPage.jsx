import { useSelector } from "react-redux";

import { useGetPostsQuery } from "@/entities/post";

import { DashboardSkeleton } from "./DashboardSkeleton";

import styles from "./DashboardPage.module.css";

export const DashboardPage = () => {
    const {
        data,
        isLoading,
        isError,
        refetch,
    } = useGetPostsQuery({
        limit: 1,
        skip: 0,
        searchQuery: "",
    });

    const moderation = useSelector((state) => state.moderation);

    const totalPosts = data?.total ?? 0;

    const approved = Object.values(moderation).filter(
        (item) => item.status === "approved"
    ).length;

    const rejected = Object.values(moderation).filter(
        (item) => item.status === "rejected"
    ).length;

    const pending = totalPosts - approved - rejected;

    return (
        <section className={styles.dashboardPage}>
            <h1 className={styles.title}>Dashboard</h1>

            <p className={styles.description}>
                Welcome to ModPanel
            </p>

            {isLoading ? (
                <DashboardSkeleton />
            ) : isError ? (
                <div className={styles.error}>
                    <p>Failed to load dashboard data.</p>

                    <button
                        type="button"
                        onClick={refetch}
                    >
                        Try again
                    </button>
                </div>
            ) : (
                <div className={styles.stats}>
                    <div className={styles.statCard}>
                        <p>Total posts</p>
                        <strong>{totalPosts}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <p>Pending</p>
                        <strong>{pending}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <p>Approved</p>
                        <strong>{approved}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <p>Rejected</p>
                        <strong>{rejected}</strong>
                    </div>
                </div>
            )}
        </section>
    );
};