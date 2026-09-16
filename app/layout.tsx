import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "RTRW Foundation — Cultivating Responsibility",
  description:
    "A standard for the responsible wheat industry. RTRW Foundation convenes farmers, millers, traders, industry leaders and civil society to advance globally credible standards.",
  keywords: [
    "RTRW",
    "RTRW Foundation",
    "responsible wheat",
    "sustainability",
    "wheat certification",
    "agriculture",
    "food security",
  ],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "RTRW Foundation — Cultivating Responsibility",
    description: "A standard for the responsible wheat industry.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="pt-20 flex-1">{children}</main>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
