import type { Metadata } from "next";

export const siteName = "Arka Linux GUI";

export const siteDescription =
  "ALG is a beginner-friendly Arch Linux based distribution with pre-themed KDE Plasma, GNOME and XFCE editions, a graphical Calamares installer that works offline, and its own welcome app (Archer) and app store (Explorer).";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "The ALG KDE Plasma desktop",
};

// Next.js replaces (does not merge) a parent's openGraph/twitter objects, so
// each page builds the full set from here to keep the shared image.
export function pageMetadata(
  title: string | undefined,
  description: string,
  path: string,
): Metadata {
  const socialTitle = title ? `${title} | ALG` : siteName;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName,
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
