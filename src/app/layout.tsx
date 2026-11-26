import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shivam Sharma — Full stack developer",
  description:
    "Full stack developer in Jaipur building AI-powered web apps with Next.js, TypeScript, Node.js and the Gemini API.",
};

export const viewport: Viewport = {
  themeColor: "#0b0c0f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} is-loading antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!location.hash){history.scrollRestoration="manual";}`,
          }}
        />
      </head>
      <body className="grain">
        <noscript>
          <style>{`.preloader{display:none!important}html.is-loading .rise,html.is-loading .fade-in{animation-play-state:running!important}`}</style>
        </noscript>
        <Preloader />
        <Cursor />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
