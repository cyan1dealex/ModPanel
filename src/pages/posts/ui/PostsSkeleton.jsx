import { Skeleton } from "@/shared/ui/skeleton";

import styles from "./PostsSkeleton.module.css";

export const PostsSkeleton = () => {
    return (
        <div className={styles.postsList}>
            {Array.from({ length: 6 }).map((_, index) => (
                <article className={styles.postCard} key={index}>
                    <div>
                        <Skeleton
                            width="70%"
                            height="22px"
                        />

                        <div className={styles.text}>
                            <Skeleton width="100%" height="14px" />
                            <Skeleton width="100%" height="14px" />
                            <Skeleton width="85%" height="14px" />
                        </div>

                        <div className={styles.tags}>
                            <Skeleton width="55px" height="24px" borderRadius="999px" />
                            <Skeleton width="70px" height="24px" borderRadius="999px" />
                            <Skeleton width="45px" height="24px" borderRadius="999px" />
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <Skeleton width="100px" height="36px" />
                        <Skeleton width="100px" height="36px" />
                    </div>
                </article>
            ))}
        </div>
    );
};