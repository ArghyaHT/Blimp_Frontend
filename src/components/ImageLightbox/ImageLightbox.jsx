import React, { useEffect, useRef } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./ImageLightbox.module.css";

const ImageLightbox = ({
  images = [],
  activeIndex = null,
  onClose,
  onChangeIndex,
  altPrefix = "Campaign image",
}) => {
  const touchStartXRef = useRef(null);

  const isOpen =
    activeIndex !== null &&
    activeIndex >= 0 &&
    activeIndex < images.length &&
    Boolean(images[activeIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        onChangeIndex?.((activeIndex - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        onChangeIndex?.((activeIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const currentItem = images[activeIndex];
  const currentSrc =
    typeof currentItem === "string" ? currentItem : currentItem?.image;

  const showPrev = (event) => {
    event?.stopPropagation();
    if (images.length <= 1) return;
    onChangeIndex?.((activeIndex - 1 + images.length) % images.length);
  };

  const showNext = (event) => {
    event?.stopPropagation();
    if (images.length <= 1) return;
    onChangeIndex?.((activeIndex + 1) % images.length);
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null || images.length <= 1) return;
    const endX = event.changedTouches?.[0]?.clientX;
    if (typeof endX !== "number") return;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={() => onClose?.()}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.topBar} onClick={(e) => e.stopPropagation()}>
        {images.length > 1 ? (
          <span className={styles.counter}>
            {activeIndex + 1} / {images.length}
          </span>
        ) : (
          <span />
        )}
        <button
          type="button"
          className={styles.closeBtn}
          onClick={() => onClose?.()}
          aria-label="Close image viewer"
        >
          <AiOutlineClose />
        </button>
      </div>

      <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
        {images.length > 1 && (
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navPrev}`}
            onClick={showPrev}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>
        )}

        <img
          src={currentSrc}
          alt={`${altPrefix} ${activeIndex + 1}`}
          className={styles.image}
        />

        {images.length > 1 && (
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navNext}`}
            onClick={showNext}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div
          className={styles.mobileControls}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={styles.mobileNavBtn}
            onClick={showPrev}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            className={styles.mobileNavBtn}
            onClick={showNext}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageLightbox;
