
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://www.hangoutsnchill.online";

const socialProfiles = [
  "https://www.instagram.com/musicatunbi",
  "https://www.tiktok.com/@musicatunbi",
  "https://x.com/musicatunbi",
  "https://www.facebook.com/musicatunbi",
  "https://www.youtube.com/@musicatunbi",
  "https://www.snapchat.com/add/atunbiofficial",
  "https://www.threads.net/@musicatunbi",
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "ÀTÚNBÍ Entertainment | African Entertainment & Live Events",
    template: "%s | ÀTÚNBÍ Entertainment",
  },

  description:
    "ÀTÚNBÍ Entertainment brings music, culture, live performance and unforgettable experiences to weddings, birthdays, naming ceremonies, corporate events, concerts, festivals and private celebrations in Nigeria and beyond.",

  applicationName: "ÀTÚNBÍ Entertainment",

  authors: [{ name: "ÀTÚNBÍ Entertainment" }],
  creator: "ÀTÚNBÍ Entertainment",
  publisher: "ÀTÚNBÍ Entertainment",

  alternates: {
    canonical: siteUrl,
  },

  keywords: [
    "ÀTÚNBÍ Entertainment",
    "Atunbi Entertainment",
    "African entertainment",
    "Yoruba entertainment",
    "Nigerian entertainment",
    "live entertainment Nigeria",
    "event entertainment Nigeria",
    "wedding entertainment Nigeria",
    "birthday entertainment Nigeria",
    "corporate event entertainment Nigeria",
    "concert entertainment Nigeria",
    "African music entertainment",
  ],

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ÀTÚNBÍ Entertainment",
    title: "ÀTÚNBÍ Entertainment | Music. Entertainment. Experiences.",
    description:
      "Yoruba Pride • African Entertainment. Live entertainment, music and unforgettable experiences for events in Nigeria and beyond.",
    locale: "en_NG",
    images: [
      {
        url: "/AtunbiP1.jpeg",
        width: 1200,
        height: 1500,
        alt: "ÀTÚNBÍ Entertainment — African entertainment and live performance",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ÀTÚNBÍ Entertainment | Music. Entertainment. Experiences.",
    description:
      "Yoruba Pride • African Entertainment. Live entertainment, music and unforgettable experiences.",
    images: ["/AtunbiP1.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "ÀTÚNBÍ Entertainment",
  alternateName: "Atunbi Entertainment",
  url: siteUrl,
  logo: `${siteUrl}/favicon.ico`,
  description:
    "ÀTÚNBÍ Entertainment is a Nigerian African entertainment brand offering live entertainment, music, performance and event experiences.",
  email: "musicatunbi@gmail.com",
  sameAs: socialProfiles,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "ÀTÚNBÍ Entertainment",
  description:
    "Music, entertainment and experiences from ÀTÚNBÍ Entertainment.",
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
  inLanguage: "en-NG",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2888662367767712"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
