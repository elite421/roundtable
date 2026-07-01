import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbaar";
import Footer from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RTRWF — Round Table on Responsible Wheat Foundation",
  description:
    "The global standard for responsible wheat production. ISEAL-aligned, third-party certified, SDG-linked sustainability standards transforming the wheat sector worldwide.",
  keywords: [
    "RTRWF",
    "responsible wheat",
    "sustainability",
    "wheat certification",
    "ISEAL",
    "SDG",
    "food security",
    "agriculture",
  ],
  openGraph: {
    title: "RTRWF — Round Table on Responsible Wheat Foundation",
    description:
      "The global standard for responsible wheat production. ISEAL-aligned, third-party certified.",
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
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
