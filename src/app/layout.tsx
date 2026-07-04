import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "XPANSO — Premium Digital Studio",
  description: "XPANSO is an elite two-person digital studio specializing in premium web development, modern web applications, UI engineering, and interactive digital experiences.",
  keywords: ["digital studio", "web development", "UI engineering", "interactive experiences", "portfolio", "premium web development", "Next.js", "GSAP"],
  authors: [{ name: "XPANSO Studio" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-rich-black text-soft-white selection:bg-metallic-gold selection:text-rich-black">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
