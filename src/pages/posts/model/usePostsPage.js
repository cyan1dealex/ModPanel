import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { useGetPostsQuery } from "@/entities/post";
import { useDebounce } from "@/shared/hooks/useDebounce";

const POSTS_PER_PAGE = 10;

export const usePostsPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // get values from URL
    const currentPage = Number(searchParams.get("page")) || 1;
    const searchQuery = searchParams.get("search") || "";
    const selectedStatus = searchParams.get("status") || "all";

    const debouncedSearchQuery = useDebounce(searchQuery);
    const isDebouncing = searchQuery !== debouncedSearchQuery;

    const moderation = useSelector((state) => state.moderation);

    // calculate API pagination
    const isStatusFilterActive = selectedStatus !== "all";

    const limit = isStatusFilterActive ? 0 : POSTS_PER_PAGE;
    const skip = isStatusFilterActive
        ? 0
        : (currentPage - 1) * POSTS_PER_PAGE;

    // get posts from API
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetPostsQuery({
        limit,
        skip,
        searchQuery: debouncedSearchQuery,
    });

    // get all posts for status counts
    const { data: allSearchData } = useGetPostsQuery({
        limit: 0,
        skip: 0,
        searchQuery: debouncedSearchQuery,
    });

    const posts = data?.posts ?? [];
    const postsForCounts = allSearchData?.posts ?? posts;

    // calculate status counts
    const statusCounts = {
        all: postsForCounts.length,
        pending: 0,
        approved: 0,
        rejected: 0,
    };

    postsForCounts.forEach((post) => {
        const status = moderation[post.id]?.status || "pending";

        statusCounts[status] += 1;
    });

    // filter posts by status
    const filteredPosts = posts.filter((post) => {
        const status = moderation[post.id]?.status || "pending";

        return selectedStatus === "all" || status === selectedStatus;
    });

    // get posts for current page
    let visiblePosts = filteredPosts;

    if (isStatusFilterActive) {
        const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
        const endIndex = startIndex + POSTS_PER_PAGE;

        visiblePosts = filteredPosts.slice(startIndex, endIndex);
    }

    // calculate total pages
    let totalItems = data?.total || 0;

    if (isStatusFilterActive) {
        totalItems = filteredPosts.length;
    }

    const totalPages = Math.ceil(totalItems / POSTS_PER_PAGE);

    // search handler
    const handleSearchChange = (value) => {
        const params = new URLSearchParams();

        if (value) {
            params.set("search", value);
        }

        if (selectedStatus !== "all") {
            params.set("status", selectedStatus);
        }

        setSearchParams(params, { replace: true });
    };

    // status filter handler
    const handleStatusChange = (value) => {
        const params = new URLSearchParams();

        if (searchQuery) {
            params.set("search", searchQuery);
        }

        if (value !== "all") {
            params.set("status", value);
        }

        setSearchParams(params);
    };

    // pagination handler
    const handlePageChange = (page) => {
        const params = new URLSearchParams();

        if (searchQuery) {
            params.set("search", searchQuery);
        }

        if (selectedStatus !== "all") {
            params.set("status", selectedStatus);
        }

        if (page > 1) {
            params.set("page", page);
        }

        setSearchParams(params);
    };

    const errorMessage =
        error?.data?.message ||
        error?.error ||
        "Failed to load posts.";

    return {
        searchQuery,
        selectedStatus,
        statusCounts,
        visiblePosts,
        isLoading,
        isError,
        isDebouncing,
        errorMessage,
        refetch,
        currentPage,
        totalPages,
        totalItems,
        hasNoPosts: posts.length === 0,
        handleSearchChange,
        handleStatusChange,
        handlePageChange,
    };
};
