import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    approvePost,
    rejectPost,
    resetModeration,
} from "@/entities/moderation";

import { Modal } from "@/shared/ui/modal";

import styles from "./PostModerationActions.module.css";

export const PostModerationActions = ({ postId }) => {
    const dispatch = useDispatch();

    const moderation = useSelector(
        (state) => state.moderation[postId]
    );

    const status = moderation?.status ?? "pending";
    const reason = moderation?.reason ?? "";

    const [isRejecting, setIsRejecting] = useState(false);
    const [rejectionReason, setRejectionReason] = useState("");

    const handleApprove = () => {
        dispatch(approvePost(postId));
    };

    const handleReject = (event) => {
        event.preventDefault();

        const trimmedReason = rejectionReason.trim();

        if (!trimmedReason) {
            return;
        }

        dispatch(
            rejectPost({
                postId,
                reason: trimmedReason,
            })
        );

        handleCloseModal();
    };

    const handleCloseModal = () => {
        setIsRejecting(false);
        setRejectionReason("");
    };

    const handleReset = () => {
        dispatch(resetModeration(postId));
    };

    return (
        <div className={styles.actions}>
            <p className={styles.status}>
                Status: <strong>{status}</strong>
            </p>

            {status === "rejected" && (
                <p className={styles.reason}>
                    Reason: {reason}
                </p>
            )}

            {status === "pending" && (
                <div className={styles.buttons}>
                    <button
                        type="button"
                        className={styles.approveButton}
                        onClick={handleApprove}
                    >
                        Approve
                    </button>

                    <button
                        type="button"
                        className={styles.rejectButton}
                        onClick={() => setIsRejecting(true)}
                    >
                        Reject
                    </button>
                </div>
            )}

            {status !== "pending" && (
                <button
                    type="button"
                    className={styles.resetButton}
                    onClick={handleReset}
                >
                    Reset moderation
                </button>
            )}

            <Modal
                isOpen={isRejecting}
                title="Reject publication"
                onClose={handleCloseModal}
            >
                <form
                    className={styles.rejectForm}
                    onSubmit={handleReject}
                >
                    <label htmlFor={`reason-${postId}`}>
                        Rejection reason
                    </label>

                    <textarea
                        id={`reason-${postId}`}
                        value={rejectionReason}
                        onChange={(event) =>
                            setRejectionReason(event.target.value)
                        }
                        placeholder="Enter rejection reason..."
                        required
                        autoFocus
                    />

                    <div className={styles.buttons}>
                        <button
                            type="submit"
                            className={styles.rejectButton}
                        >
                            Confirm
                        </button>

                        <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={handleCloseModal}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};