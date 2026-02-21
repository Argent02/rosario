import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rosarios.com";

export const metadata: Metadata = {
  title: "Rosario's | Modern Italian Kitchen",
  description:
    "Modern Italian dining in the heart of downtown. House-made pastas, prime cuts, and a serious wine list — all in one of the best rooms in the city.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Rosario's | Modern Italian Kitchen",
    description:
      "House-made pastas, prime cuts, and a serious wine list — all in one of the best rooms downtown.",
    siteName: "Rosario's",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rosario's — Modern Italian Kitchen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rosario's | Modern Italian Kitchen",
    description:
      "House-made pastas, prime cuts, and a serious wine list — all in one of the best rooms downtown.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
