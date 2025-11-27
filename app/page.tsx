import { Metadata } from "next";
import ElectronicsProfile from "./ElectronicsProfile";

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://yourelectronicsstore.com"),
  title: {
    default: "Your Electronics Store | Premium Gadgets & Tech Solutions",
    template: "%s | Your Electronics Store",
  },
  description:
    "Discover cutting-edge electronics and premium gadgets at Your Electronics Store. From smartphones to smart home devices, find the latest technology innovations.",
  keywords: [
    "electronics store",
    "premium gadgets",
    "smartphones",
    "smart home",
    "tech accessories",
    "latest technology",
    "consumer electronics",
  ],
  authors: [{ name: "Your Electronics Store" }],
  creator: "Your Electronics Store",
  publisher: "Your Electronics Store",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourelectronicsstore.com",
    siteName: "Your Electronics Store",
    title: "Your Electronics Store | Premium Gadgets & Tech Solutions",
    description: "Cutting-edge electronics and premium gadgets.",
    images: [
      {
        url: "/og-electronics.jpg",
        width: 1200,
        height: 630,
        alt: "Your Electronics Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Electronics Store | Premium Gadgets",
    description: "Cutting-edge electronics and premium gadgets.",
    images: ["/twitter-electronics.jpg"],
    creator: "@yourelectronics",
  },
  alternates: {
    canonical: "https://yourelectronicsstore.com",
  },
};

export default function Page() {
  return <ElectronicsProfile />;
}
