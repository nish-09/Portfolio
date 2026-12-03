import type { Metadata, Viewport } from "next";
import { Bruno_Ace_SC, Frijole, Rubik_Dirt } from "next/font/google";
import "./globals.css";
import ClickSpark from "./components/ClickSpark";
import CustomCursor from "./components/CustomCursor";
import SitePreloader from "./components/SitePreloader";
import PortfolioPillNav from "./components/PortfolioPillNav";
import SmoothScroll from "./components/SmoothScroll";
import { SITE_CONFIG } from "@/config/site.config";
import { SOCIAL_LINKS } from "@/config/social.config";

const brunoAce = Bruno_Ace_SC({
  variable: "--font-bruno",
  weight: "400",
  subsets: ["latin"],
});

const frijole = Frijole({
  variable: "--font-frijole",
  weight: "400",
  subsets: ["latin"],
});

const rubikDirt = Rubik_Dirt({
  variable: "--font-rubik",
  weight: "400",
  subsets: ["latin"],
});

const SEO_TITLE = "Nishit Parikh – Full Stack & AI/ML Developer, Mumbai";
const SEO_DESCRIPTION =
  "Full Stack & AI/ML Developer in Mumbai building Next.js, FastAPI, computer vision, and adaptive long-context memory systems such as ARGMT.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SEO_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/logo.svg"],
    apple: [{ url: "/assets/images/nish.png" }],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  jobTitle: "Full Stack & AI/ML Developer",
  url: SITE_CONFIG.siteUrl,
  image: `${SITE_CONFIG.siteUrl}/logo.svg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  sameAs: SOCIAL_LINKS.map((item) => item.href).filter(
    (href): href is string => Boolean(href && href.startsWith("https://")),
  ),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${brunoAce.variable} ${frijole.variable} ${rubikDirt.variable} bg-black text-[#fcfcfc] antialiased overflow-x-clip`}
    >
      <body className="min-h-full min-h-[100dvh] w-full min-w-0 flex flex-col font-sans selection:bg-white/30 selection:text-white overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <SmoothScroll>
          <CustomCursor />
          <ClickSpark
            sparkColor="#ffffff"
            sparkSize={32}
            sparkRadius={70}
            sparkCount={12}
            duration={650}
            easing="ease-out"
            extraScale={1}
          />
          <SitePreloader>{children}</SitePreloader>
          <PortfolioPillNav />
        </SmoothScroll>
      </body>
    </html>
  );
}
