import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://prabhaw.vercel.app"),
  title: "Prabhaw | AI Product Engineer & Full-Stack Developer",
  description: "Crafting intelligent AI products, high-performance web applications, and resilient cloud architectures. Explore my portfolio of AI, full-stack, and DevOps systems.",
  keywords: ["AI Product Engineer", "Full-Stack Developer", "Next.js", "React", "TypeScript", "Python", "Groq", "Supabase", "DevOps Engineer", "AWS", "Portfolio"],
  authors: [{ name: "Prabhaw Kumar" }],
  openGraph: {
    title: "Prabhaw | AI Product Engineer & Full-Stack Developer",
    description: "AI Product Engineer & Full-Stack Developer building intelligent web applications, distributed pipelines, and automated cloud infrastructure.",
    url: "https://prabhaw.vercel.app",
    siteName: "Prabhaw's Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prabhaw | AI Product Engineer & Full-Stack Developer",
    description: "AI Product Engineer & Full-Stack Developer. Building the future of intelligent web products.",
    creator: "@prabhaw",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased transition-colors duration-300 cursor-none">
        <CustomCursor />
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}