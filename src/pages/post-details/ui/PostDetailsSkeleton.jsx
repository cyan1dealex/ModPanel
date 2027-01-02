import { Skeleton } from "@/shared/ui/skeleton";

import styles from "./PostDetailsPage.module.css";

export const PostDetailsSkeleton = () => {
    return (
        <section className={styles.page}>
            <Skeleton width="120px" height="20px" />

            <div className={styles.skeletonHeader}>
                <Skeleton width="150px" height="16px" />
                <Skeleton width="60%" height="36px" />
            </div>

            <div className={styles.content}>
                <div className={styles.skeletonContent}>
                    <Skeleton width="180px" height="24px" />

                    <Skeleton width="100%" height="16px" />
                    <Skeleton width="100%" height="16px" />
                    <Skeleton width="80%" height="16px" />
                </div>

                <div className={styles.statistics}>
                    <Skeleton width="60px" height="40px" />
                    <Skeleton width="60px" height="40px" />
                    <Skeleton width="60px" height="40px" />
                    <Skeleton width="60px" height="40px" />
                </div>
            </div>

            <div className={styles.moderation}>
                <div className={styles.skeletonModeration}>
                    <Skeleton width="120px" height="24px" />
                    <Skeleton width="200px" height="40px" />
                </div>
            </div>
        </section>
    );
};
