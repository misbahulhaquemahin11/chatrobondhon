import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chhatrabandhan socity — A Nonprofit for Bangladesh",
  description:
    "Chhatrabandhan socity is a nonprofit organization working on education, health, environment and humanitarian relief across Bangladesh. Donate, volunteer, or become a member today.",
  keywords: [
    "nonprofit Bangladesh",
    "NGO",
    "charity",
    "donate Bangladesh",
    "volunteer",
    "Chhatrabandhan socity",
    "ছাত্রবন্ধন সোসাইটি",
  ],
  authors: [{ name: "Chhatrabandhan socity" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "Chhatrabandhan socity",
    description: "Building hope, together. A nonprofit for Bangladesh.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${hindSiliguri.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
        <SonnerToaster richColors position="top-center" />
      </body>
    </html>
  );
}
