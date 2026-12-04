import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteURL = process.env.NEXT_PUBLIC_SITE_URL;

if (!siteURL) {
  throw new Error("NEXT_PUBLIC_SITE_URL is required");
}

const metadataBase = new URL(siteURL);
const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const canonicalURL = new URL(`${siteBasePath}/`, metadataBase).toString();
const publicAssetURL = (path: string) =>
  new URL(`${siteBasePath}${path}`, metadataBase).toString();
const isPrivatePreview = process.env.NEXT_PUBLIC_SITE_AUDIENCE === "private";
const socialTitle = "Easy Switch — Mac Settings Profiles";
const socialDescription = "Save sound and keyboard settings as profiles. Review changes and apply only what you choose from the Mac menu bar.";

export const metadata: Metadata = {
  metadataBase,
  alternates: {
    canonical: canonicalURL,
  },
  title: {
    default: socialTitle,
    template: "%s · Easy Switch",
  },
  description:
    "A local-only open-source macOS menu-bar app for saving, reviewing, and explicitly applying sound and keyboard profiles.",
  applicationName: "Easy Switch",
  keywords: [
    "macOS",
    "menu bar app",
    "sound profiles",
    "keyboard profiles",
    "open source",
  ],
  authors: [{ name: "GGULBAE", url: "https://github.com/GGULBAE" }],
  creator: "GGULBAE",
  robots: isPrivatePreview
    ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
        },
      }
    : undefined,
  icons: {
    icon: { url: publicAssetURL("/brand-mark.svg"), type: "image/svg+xml" },
    shortcut: publicAssetURL("/brand-mark.svg"),
  },
  openGraph: {
    type: "website",
    url: canonicalURL,
    locale: "en_US",
    alternateLocale: "ko_KR",
    title: socialTitle,
    description: socialDescription,
    siteName: "Easy Switch",
    images: [
      {
        url: publicAssetURL("/beta-og.png"),
        width: 1280,
        height: 640,
        alt: "Easy Switch menu bar with example profiles for sound and keyboard settings.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [publicAssetURL("/beta-og.png")],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f5f5fa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
