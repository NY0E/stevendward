import type { Metadata } from "next";
import "@fontsource-variable/bitter";
import "@fontsource-variable/public-sans";
import "@fontsource-variable/red-hat-mono";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://stevendward.com"),
  title: {
    default: "Steve Ward · AI Adoption & Enablement",
    template: "%s · Steve Ward",
  },
  description:
    "AI adoption is a teaching problem. Fifteen years of teaching adults, now applied to health IT and to building working AI tools.",
  openGraph: {
    title: "Steve Ward · AI Adoption & Enablement",
    description:
      "AI adoption is a teaching problem. Fifteen years of teaching adults, now applied to health IT and to building working AI tools.",
    url: "https://stevendward.com",
    siteName: "Steve Ward",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
