import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/header-footer/navbar";
import { Footer } from "@/components/header-footer/footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Tourm - Explore World",
  description:
    "Discover amazing beach destinations and travel experiences with Tourm. Sandy and salty air awaits your beach escape.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        classname={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
