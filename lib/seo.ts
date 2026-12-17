import type { Metadata } from "next";

// Shared link-preview settings, so each page's Facebook/text preview names that page.
export const ogBase = {
  type: "website" as const,
  siteName: "The Jukebox Soda Shop",
  images: [{ url: "/img/og-trailer.jpg", width: 1200, height: 630, alt: "The Jukebox Soda Shop trailer" }],
};

export function pageMeta(path: string, title: string, description: string): Metadata {
  const shareTitle = `${title} | The Jukebox Soda Shop`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...ogBase, title: shareTitle, description, url: path },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
