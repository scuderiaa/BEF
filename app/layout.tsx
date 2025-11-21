import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FESPOBU - Fédération des Sports Électroniques du Burundi",
  description: "Unir, encadrer et élever les talents du gaming burundais. Découvrez les compétitions, événements et opportunités de l'esport au Burundi.",
  keywords: "esports, burundi, gaming, fédération, compétitions, e-sports",
  openGraph: {
    title: "FESPOBU - Fédération des Sports Électroniques du Burundi",
    description: "Unir, encadrer et élever les talents du gaming burundais",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
