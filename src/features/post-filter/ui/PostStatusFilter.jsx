
import styles from "./PostStatusFilter.module.css";

const filters = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
];

export const PostStatusFilter = ({ value, onChange, counts }) => {
    return (
        <div className={styles.filters}>
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    type="button"
                    className={
                        value === filter.value
                            ? `${styles.filter} ${styles.active}`
                            : styles.filter
                    }
                    onClick={() => onChange(filter.value)}
                    aria-pressed={value === filter.value}
                >
                    {filter.label}
                    <span className={styles.count}>
                        {counts[filter.value]}
                    </span>
                </button>
            ))}
        </div>
    );
};
