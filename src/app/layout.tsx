import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eagle Limo Las Vegas | Luxury Chauffeur Services",
  description: "Experience ultimate luxury with Eagle Limo Las Vegas. Premium chauffeur services, airport transfers, weddings, corporate travel, and VIP events.",
  keywords: ["luxury limo", "Las Vegas", "chauffeur service", "airport transfer", "wedding limo", "corporate travel", "VIP transport"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body bg-jet text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
