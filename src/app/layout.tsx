import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elevate Property Care | Premium Property Cleaning & Presentation | St Albans",
  description:
    "Professional property cleaning and presentation services in St Albans. End of tenancy cleaning, pre-sale preparation, and post-build cleaning for landlords, estate agents, developers, and homeowners.",
  keywords: [
    "property cleaning St Albans",
    "end of tenancy cleaning",
    "pre-sale property preparation",
    "post-build cleaning",
    "property presentation",
    "landlord cleaning services",
    "estate agent cleaning",
    "developer cleaning",
  ],
  openGraph: {
    title: "Elevate Property Care | Premium Property Cleaning & Presentation",
    description:
      "Professional property cleaning and presentation services in St Albans.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
