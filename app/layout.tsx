import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import FloatingActions from "@/components/ui/FloatingActions";

export const metadata: Metadata = {
  title: "PearlSmile Dental | Premium Dental Care",
  description: "Transform your smile with PearlSmile Dental. Expert cosmetic, restorative & family dentistry. Book your free consultation today.",
  keywords: "dentist, dental care, cosmetic dentistry, teeth whitening, dental implants",
  openGraph: {
    title: "PearlSmile Dental | Premium Dental Care",
    description: "Transform your smile with PearlSmile Dental.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
