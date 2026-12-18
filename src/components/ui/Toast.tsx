"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { springs } from "@/lib/motion-tokens";

export function Toast() {
  const { lastToast, clearToast } = useCart();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-5 z-50 flex flex-col items-start gap-2"
    >
      <AnimatePresence>
        {lastToast && (
          <motion.div
            key={lastToast}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={springs.snappy}
            className="kova-keep-dark pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141311] px-4 py-2.5 text-sm font-medium text-[#FAFAFA] shadow-lg"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C84B1F] text-white">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span>{lastToast}</span>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Close notification"
              className="ml-1 rounded-full p-1 text-white/60 transition-colors hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
