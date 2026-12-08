import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kasaana — Herbal Beverage ERP",
  description: "Single-beverage manufacturing, batch telemetry, inventory, and distributor order management for Kasaana.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body 
        className="font-sans antialiased bg-stone-50 text-stone-900 selection:bg-orange-100 selection:text-orange-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
