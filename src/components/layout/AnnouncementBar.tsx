"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

export function AnnouncementBar() {
  const { t } = useLocale();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="kova-keep-dark relative z-40 border-b border-white/10 bg-[#141311] text-[#FAFAFA]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center px-10 py-2 text-center">
        <p className="font-mono text-[11px] tracking-[0.08em] text-[#F4F2EE]">
          {t.announcement}
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="btn-tactile absolute right-3 flex h-7 w-7 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
