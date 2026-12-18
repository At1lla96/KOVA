import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/products/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop — CNC Keyboards & Desk Instruments",
  description:
    "Filter and compare KOVA mechanical keyboards, tuned switches, PBT keycaps, and minimalist desk accessories.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
          <div className="h-12 w-64 animate-pulse rounded-lg bg-[#ECEAE4]" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] animate-pulse rounded-xl bg-[#ECEAE4]"
              />
            ))}
          </div>
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
