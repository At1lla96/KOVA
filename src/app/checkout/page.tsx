import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Simulated Checkout (Demo)",
  description: "Demonstration checkout flow for the KOVA portfolio storefront.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
