import type { Metadata } from "next";
import { StoryClient } from "@/components/home/StoryClient";

export const metadata: Metadata = {
  title: "Our Story — Industrial Design & CNC Craft",
  description:
    "How KOVA designs repairable, quiet CNC aluminum mechanical keyboards and desk instruments.",
};

export default function StoryPage() {
  return <StoryClient />;
}
