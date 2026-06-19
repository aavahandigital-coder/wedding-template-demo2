import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Rashmika & Arjun — Wedding Invitation",
  description: "Join us to celebrate the wedding of Rashmika & Arjun on 24th May 2025 in Chennai, Tamil Nadu.",
  openGraph: {
    title: "Rashmika & Arjun — Wedding Invitation",
    description: "You are cordially invited to celebrate our wedding.",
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
      <body className="antialiased">
  <div className="aavahan-watermark">
    AAVAHAN
  </div>

  {children}
  <Footer />
</body>
    </html>
  );
}