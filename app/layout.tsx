import type { Metadata } from "next";
import { ViewTransitions } from "next-view-transitions";
import { Poppins } from "next/font/google";
import { ReactNode } from "react";
import { pageMetadata, siteDescription, siteName } from "@/lib/metadata";
import Providers from "./providers";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  adjustFontFallback: false,
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arkalinuxgui.org"),
  title: {
    template: "%s | ALG",
    default: siteName,
  },
  ...pageMetadata(undefined, siteDescription, "/"),
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <head>
          {/* Performance optimizations */}
          <link rel="dns-prefetch" href="//github.com" />
          <link rel="dns-prefetch" href="//raw.githubusercontent.com" />
          <link rel="dns-prefetch" href="//www.youtube.com" />

          {/* Preconnect to external domains */}
          <link rel="preconnect" href="https://github.com" />
          <link rel="preconnect" href="https://raw.githubusercontent.com" />
          <link rel="preconnect" href="https://www.youtube.com" />

          {/* Preload critical fonts */}
          <link
            rel="preload"
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap"
            as="style"
          />
        </head>
        <body className={poppins.className}>
          <Providers>{children}</Providers>
          <div id="modal-root"></div>
        </body>
      </html>
    </ViewTransitions>
  );
}
