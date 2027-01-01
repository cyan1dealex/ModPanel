const STORAGE_KEY = "modpanel-moderation";

export const loadModeration = () => {
    try {
        const savedModeration = localStorage.getItem(STORAGE_KEY);

        if (!savedModeration) {
            return {};
        }

        const moderation = JSON.parse(savedModeration);

        if (
            !moderation ||
            typeof moderation !== "object" ||
            Array.isArray(moderation)
        ) {
            return {};
        }

        return moderation;
    } catch (error) {
        console.error("Failed to load moderation:", error);
        return {};
    }
};

export const saveModeration = (moderation) => {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(moderation)
        );
    } catch (error) {
        console.error("Failed to save moderation:", error);
    }
};