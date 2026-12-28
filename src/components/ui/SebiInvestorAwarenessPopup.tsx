"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const SESSION_STORAGE_KEY = "sebi-project-jagrook-popup-dismissed";

interface AwarenessPoint {
  number: number;
  titleEn: string;
  textHi: string;
}

const AWARENESS_POINTS: AwarenessPoint[] = [
  {
    number: 1,
    titleEn: "Understand Before You Invest",
    textHi: "निवेश करने से पहले पूरी जानकारी समझें।",
  },
  {
    number: 2,
    titleEn: "Choose Regulated Investment Products",
    textHi: "नियामक संस्थाओं द्वारा विनियमित निवेश उत्पाद चुनें।",
  },
  {
    number: 3,
    titleEn: "Start Early, Stay Invested",
    textHi: "जल्दी शुरुआत करें और अपने निवेश को दीर्घकाल तक बनाए रखें।",
  },
  {
    number: 4,
    titleEn: "Beware of Investment Frauds",
    textHi: "निवेश से जुड़ी धोखाधड़ी से सावधान रहें।",
  },
];

export default function SebiInvestorAwarenessPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, "true");
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    setIsOpen(false);
  }, []);

  // Show popup once per browsing session
  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (dismissed === "true") {
        return;
      }
    } catch {
      // Proceed to display if sessionStorage is unavailable
    }

    const timer = window.setTimeout(() => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setIsOpen(true);
    }, 100);

    return () => window.clearTimeout(timer);
  }, []);

  // Lock background scroll while popup is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Auto-focus close button and handle Escape + focus trap
  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) {
          event.preventDefault();
          return;
        }

        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === firstEl ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            lastEl.focus();
          }
        } else {
          if (
            document.activeElement === lastEl ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="sebi-awareness-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            key="sebi-awareness-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sebi-jagrook-heading"
            aria-describedby="sebi-jagrook-description"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-[540px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl px-5 pt-10 pb-6 sm:px-8 sm:pt-10 sm:pb-7 text-center"
          >
            {/* Close button in top-right corner */}
            <button
              ref={closeButtonRef}
              id="sebi-jagrook-close-btn"
              type="button"
              onClick={handleClose}
              aria-label="Close SEBI Investor Awareness Popup"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy dark:focus-visible:ring-sky-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Branding & Title Header */}
            <div className="space-y-2 sm:space-y-2.5">
              <p className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-brand-navy dark:text-sky-300">
                PROJECT JAGROOK
              </p>

              <p className="text-sm sm:text-[15px] italic text-slate-700 dark:text-slate-300">
                SEBI presents
              </p>

              <h2
                id="sebi-jagrook-heading"
                className="font-display text-2xl sm:text-[30px] leading-tight font-extrabold text-[#123861] dark:text-sky-200 pt-0.5"
              >
                Samajh Se Investing Simple
              </h2>

              <p
                lang="hi"
                className="font-[family-name:var(--font-devanagari),var(--font-sans),sans-serif] text-lg sm:text-[21px] font-bold text-slate-800 dark:text-slate-100 leading-snug"
              >
                समझदारी से निवेश, सुरक्षित भविष्य की ओर
              </p>

              <p
                id="sebi-jagrook-description"
                className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 pt-0.5"
              >
                <span>Invest Smart. Invest Informed.</span>
                <span className="mx-1.5 text-slate-400 dark:text-slate-500" aria-hidden="true">
                  |
                </span>
                <span
                  lang="hi"
                  className="font-[family-name:var(--font-devanagari),var(--font-sans),sans-serif]"
                >
                  सोच-समझकर निवेश करें।
                </span>
              </p>
            </div>

            {/* Numbered Investor Awareness Points */}
            <div className="mt-5 sm:mt-6 rounded-md bg-[#E8F0F8] dark:bg-slate-800/90 border border-[#D4E2F1] dark:border-slate-700 px-4 py-4 sm:px-6 sm:py-5 text-left">
              <ol className="space-y-3.5 sm:space-y-4">
                {AWARENESS_POINTS.map((point) => (
                  <li key={point.number} className="space-y-0.5">
                    <h3 className="text-sm sm:text-[15px] font-bold text-[#123861] dark:text-sky-300 leading-snug">
                      {point.number}. {point.titleEn}
                    </h3>
                    <p
                      lang="hi"
                      className="font-[family-name:var(--font-devanagari),var(--font-sans),sans-serif] text-xs sm:text-[14px] text-slate-800 dark:text-slate-200 leading-relaxed"
                    >
                      {point.textHi}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Footer Tagline */}
            <div className="mt-5 sm:mt-6 space-y-1.5 sm:space-y-2">
              <p className="text-sm sm:text-[16px] font-extrabold text-slate-900 dark:text-white leading-snug">
                Your Money. Your Decision. Your Responsibility.
              </p>
              <p
                lang="hi"
                className="font-[family-name:var(--font-devanagari),var(--font-sans),sans-serif] text-sm sm:text-[16px] font-medium text-slate-800 dark:text-slate-200 leading-snug"
              >
                आपका पैसा, आपका निर्णय, आपकी जिम्मेदारी।
              </p>
              <p className="pt-1 text-xs sm:text-[13px] italic text-slate-600 dark:text-slate-400">
                <span>Investor Awareness Initiative</span>
                <span className="mx-1.5" aria-hidden="true">
                  |
                </span>
                <span
                  lang="hi"
                  className="font-[family-name:var(--font-devanagari),var(--font-sans),sans-serif]"
                >
                  निवेशक जागरूकता पहल
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
