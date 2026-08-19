import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { cormorant, dmSans } from "../lib/fonts";
import { site } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joey Ballard | Wedding Films",
  description:
    "Wedding films that feel like the day did. Utah-based wedding videographer, traveling anywhere worth the trip.",
  openGraph: {
    title: "Joey Ballard | Wedding Films",
    description: site.tagline,
    url: site.url,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmSans.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
