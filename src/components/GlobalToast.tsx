import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { CORVANE_SPRING } from "./ui/MotionPrimitives";

export interface ToastMessage {
  id: string;
  message: string;
  duration?: number;
}

type ToastListener = (toast: ToastMessage) => void;
const listeners = new Set<ToastListener>();

export function triggerToast(message: string, duration = 4500) {
  const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  listeners.forEach((l) => l({ id, message, duration }));
}

export default function GlobalToast() {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    let timeoutId: number;
    const handleToast = (newToast: ToastMessage) => {
      setToast(newToast);
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setToast(null);
      }, newToast.duration || 4500);
    };

    listeners.add(handleToast);
    return () => {
      listeners.delete(handleToast);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={CORVANE_SPRING}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-auto max-w-[calc(100vw-32px)] sm:max-w-md bg-[#17181B] text-white rounded-full px-5 py-3 shadow-raised flex items-center gap-3"
        >
          <span className="text-[14px] leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white p-1 shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
