import { Skeleton } from "@/shared/ui/skeleton";

import styles from "./DashboardPage.module.css";

export const DashboardSkeleton = () => {
    return (
        <div className={styles.stats}>
            {Array.from({ length: 4 }).map((_, index) => (
                <div className={styles.statCard} key={index}>
                    <Skeleton width="50px" height="32px" />
                    <Skeleton width="100px" height="32px" />
                </div>
            ))}
        </div>
    );
};