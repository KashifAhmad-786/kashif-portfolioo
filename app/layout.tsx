import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";
import BackToTop from "@/components/ui/BackToTop";
import { Toaster } from "react-hot-toast";
import { SEO, PERSONAL } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: SEO.keywords,
  authors: [{ name: PERSONAL.name, url: SEO.url }],
  creator: PERSONAL.name,
  openGraph: {
    type: "website",
    url: SEO.url,
    title: SEO.title,
    description: SEO.description,
    siteName: `${PERSONAL.name} — Portfolio`,
    images: [{ url: SEO.ogImage, width: 1200, height: 630, alt: SEO.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
    images: [SEO.ogImage],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(SEO.url),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: PERSONAL.name,
              jobTitle: PERSONAL.title,
              email: PERSONAL.email,
              url: SEO.url,
              sameAs: [PERSONAL.github, PERSONAL.linkedin],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bahawalpur",
                addressRegion: "Punjab",
                addressCountry: "PK",
              },
              knowsAbout: [
                "React.js","Next.js","Node.js","MongoDB","Express.js",
                "Tailwind CSS","REST APIs","Full Stack Development","AI Integration",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <Chatbot />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#141B1B",
              color: "#F2F5F4",
              border: "1px solid #266367",
              borderRadius: "12px",
            },
          }}
        />
      </body>
    </html>
  );
}
