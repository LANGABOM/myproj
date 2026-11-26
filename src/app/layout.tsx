import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Form & Field — Objects for everyday living",
  description: "A considered collection of furniture, lighting, textiles and little everyday favorites. A demo storefront built with Next.js and Zustand.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a href="#main" className="skip-link">Skip to content</a><Header /><main id="main">{children}</main><Footer /><CartDrawer /></body></html>;
}
