import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./SuccessModal.module.css";
import { subscribeSuccessModal } from "../../utils/successModal";

const SuccessModal = () => {
  const [queue, setQueue] = useState([]);
  const confirmBtnRef = useRef(null);
  const current = queue[0] || null;

  useEffect(() => {
    return subscribeSuccessModal((payload) => {
      setQueue((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.message === payload.message && last.title === payload.title) {
          return prev;
        }
        return [...prev, payload];
      });
    });
  }, []);

  const handleClose = useCallback(() => {
    if (!current) return;
    const onCloseCallback = current.onClose;
    setQueue((prev) => prev.slice(1));
    onCloseCallback?.();
  }, [current]);

  useEffect(() => {
    if (!current) return;

    confirmBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [current, handleClose]);

  if (!current || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={styles.overlay}
      onClick={handleClose}
      role="presentation"
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="blimp-success-modal-title"
        aria-describedby="blimp-success-modal-message"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.topBar} aria-hidden="true" />
        <button
          type="button"
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Close success modal"
        >
          &times;
        </button>

        <div className={styles.body}>
          <div className={styles.iconBadge} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 id="blimp-success-modal-title" className={styles.title}>
            {current.title}
          </h2>
          <p id="blimp-success-modal-message" className={styles.message}>
            {current.message}
          </p>

          <div className={styles.actions}>
            <button
              ref={confirmBtnRef}
              type="button"
              className={`${styles.confirmBtn} btn-3d btn-3d--primary`}
              onClick={handleClose}
            >
              {current.buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SuccessModal;
