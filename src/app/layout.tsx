import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { Toast } from "@/components/ui/Toast";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "KOVA — Precision CNC Mechanical Keyboards & Desk Instruments",
    template: "%s | KOVA",
  },
  description:
    "Independent D2C hardware studio. Unibody 6063-T6 aluminum mechanical keyboards, tuned switches, and minimalist desk instruments crafted with ±0.05 mm precision.",
  openGraph: {
    title: "KOVA — Precision CNC Mechanical Keyboards",
    description:
      "Unibody aluminum keyboards, solid brass rotary encoders, and calm architectural desk tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#FAFAFA] text-[#141311]">
        <ThemeProvider>
          <LocaleProvider>
            <CartProvider>
              <AnnouncementBar />
              <Header />
              <main className="flex-1 overflow-x-clip">{children}</main>
              <Footer />
              <CartDrawer />
              <ConsentBanner />
              <Toast />
            </CartProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
