import { useEffect } from "react";

interface PhotoLightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
}

export default function PhotoLightbox({
  src,
  alt,
  onClose,
  onPrevious,
  onNext,
  currentIndex,
  total,
}: PhotoLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrevious();
      if (event.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrevious, onNext]);

  return (
    <div
      className="snapshot-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photograph viewer"
      onClick={onClose}
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close photograph"
        autoFocus
      >
        ×
      </button>

      <button
        className="lightbox-prev"
        aria-label="Previous photograph"
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
      >
        ‹
      </button>

      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={src} alt={alt} />

        <p className="lightbox-counter">
          {currentIndex + 1} / {total}
        </p>
      </div>

      <button
        className="lightbox-next"
        aria-label="Next photograph"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
      >
        ›
      </button>
    </div>
  );
}
