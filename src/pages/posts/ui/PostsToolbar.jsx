import { PostsSearch } from "@/features/post-search";
import { PostStatusFilter } from "@/features/post-filter";

export const PostsToolbar = ({
    className,
    searchQuery,
    selectedStatus,
    statusCounts,
    onSearchChange,
    onStatusChange,
}) => {
    return (
        <div className={className}>
            <PostsSearch
                value={searchQuery}
                onChange={onSearchChange}
            />

            <PostStatusFilter
                value={selectedStatus}
                onChange={onStatusChange}
                counts={statusCounts}
            />
        </div>
    );
};