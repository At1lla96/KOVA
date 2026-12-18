"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";
import { springs } from "@/lib/motion-tokens";

export type DropdownOption<T extends string> = {
  value: T;
  label: string;
};

export function SortDropdown<T extends string>({
  value,
  options,
  label,
  onChange,
}: {
  value: T;
  options: DropdownOption<T>[];
  label: string;
  onChange: (next: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className={`btn-tactile inline-flex h-11 items-center justify-between gap-3 rounded-full border bg-white px-4 text-xs font-medium text-[#141311] shadow-[0_1px_2px_rgba(20,19,17,0.04)] ${
          open
            ? "border-[#141311] ring-2 ring-[#141311]/8"
            : "border-black/14 hover:border-black/30 hover:bg-[#F4F2EE]/60"
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <ArrowUpDown className="h-3.5 w-3.5 text-[#78716C]" />
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
            {label}:
          </span>
          <span className="font-medium text-[#141311]">{selected.label}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#57534E] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={springs.snappy}
            className="absolute right-0 z-40 mt-2 w-60 origin-top-right overflow-hidden rounded-2xl border border-black/12 bg-white p-1.5 shadow-[0_16px_40px_-10px_rgba(20,19,17,0.18)]"
          >
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#141311] text-[#FAFAFA]"
                        : "text-[#141311] hover:bg-[#F4F2EE]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <Check className="h-3.5 w-3.5 text-[#E68A67]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
