import "./globals.css";
import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
const serif = Fraunces({ subsets: ["latin"], variable: "--f-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "offscript", template: "%s — offscript" },
  description: "A personal journal about life, technology, markets, business and everything in between.",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};
const init = `try{var t=localStorage.getItem("t");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme:dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body className="font-sans antialiased">
        <Nav />
        <main className="mx-auto min-h-[70vh] max-w-5xl px-5 sm:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
