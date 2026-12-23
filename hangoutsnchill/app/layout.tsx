
import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";

import { WishlistProvider } from "@/context/WishlistContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hangoutsnchill.online"),
  title: "HangoutsNChill",
  description:
    "Discover products and services, practical learning resources, events and partner opportunities. Connect with people and businesses through the HangoutsNChill digital ecosystem.",
  other: {
    "impact-site-verification":
      "20db545d-ba58-4306-bcfc-bf173745b8af",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2888662367767712"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <WishlistProvider>
          <Navbar />
          {children}
          <Footer />
        </WishlistProvider>
      </body>
    </html>
  );
}
