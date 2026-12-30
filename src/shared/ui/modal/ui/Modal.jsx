import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

import styles from "./Modal.module.css";

export const Modal = ({ isOpen, title, onClose, children }) => {
    const titleId = useId();
    const modalRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const appRoot = document.getElementById("root");
        const previousElement = document.activeElement;

        appRoot.inert = true;

        return () => {
            appRoot.inert = false;
            previousElement?.focus();
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <div
            className={styles.overlay}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <section
                ref={modalRef}
                className={styles.modal}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
            >
                <div className={styles.header}>
                    <h2 className={styles.title} id={titleId}>
                        {title}
                    </h2>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        &times;
                    </button>
                </div>

                <div className={styles.content}>
                    {children}
                </div>
            </section>
        </div>,
        document.body
    );
};