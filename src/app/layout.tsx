import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { Bar } from "@/components/navigation/bar";
import { Toaster } from "@/components/ui/sonner";
import  WarningBanner from "@/components/warning-banner";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CCDC - Canadian Cultural Data Catalogue",
  description:
    "The Canadian Cultural Data Catalogue (CCDC) is a centralized searchable guide to cultural datasets and databases across the country. We identify and describe datasets from museums, galleries, archives, cultural organizations, governments, academic research initiatives, cultural industries and the private sector, making it easier to explore, compare, and connect with data that reflects the richness and diversity of Canada's cultural ecosystem.",
  openGraph: {
    title: "CCDC - Canadian Cultural Data Catalogue",
    description:
      "The Canadian Cultural Data Catalogue (CCDC) is a centralized searchable guide to cultural datasets and databases across the country. We identify and describe datasets from museums, galleries, archives, cultural organizations, governments, academic research initiatives, cultural industries and the private sector, making it easier to explore, compare, and connect with data that reflects the richness and diversity of Canada's cultural ecosystem.",
    url: "https://culturaldata.ca",
    siteName: "CCDC - Canadian Cultural Data Catalogue",
    images: [],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <WarningBanner />
            <Bar />
            {children}
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
