/**
 * Modal Component — Accessible, responsive, gold-themed legal policy viewer.
 * Features: ESC-close, backdrop-close, scroll-lock, ARIA dialog, mobile-safe.
 */
import { useEffect, useRef, useId } from "react";
import { CloseIcon } from "./Icons";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  /* Lock body scroll when open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* Close on ESC key */
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
    >
      {/* Backdrop overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal panel */}
      <div
        className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl"
        style={{
          background: "linear-gradient(145deg, #0F141C 0%, #0A0D14 100%)",
          border: "1px solid rgba(212, 175, 55, 0.25)",
          boxShadow: "0 0 80px rgba(212, 175, 55, 0.1), 0 25px 50px rgba(0,0,0,0.5)",
          maxHeight: "90vh",
        }}
      >
        {/* Sticky header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gold-border px-5 py-4 sm:px-6 sm:py-5">
          <h2 id={titleId} className="text-lg font-bold text-white gold-text sm:text-xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-border text-gold transition hover:bg-gold/10"
            aria-label="Close"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
