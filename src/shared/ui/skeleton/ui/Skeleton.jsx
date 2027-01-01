import styles from "./Skeleton.module.css";

export const Skeleton = ({ width, height, borderRadius }) => {
    return (
        <div
            className={styles.skeleton}
            style={{
                width,
                height,
                borderRadius,
            }}
        />
    );
};