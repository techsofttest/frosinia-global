
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frosinia Global Group | Connecting Global Markets",
  description:
    "Frosinia Global Group L.L.C-FZ facilitates commercial brokerage, business introductions, supplier identification and international commercial opportunities from Dubai.",
  keywords: [
    "Frosinia Global Group",
    "Commercial Brokerage Dubai",
    "Business Introductions",
    "Supplier Identification",
    "Buyer Seller Coordination",
    "Offshore Crude Oil Brokerage",
  ],
  openGraph: {
    title: "Frosinia Global Group | Connecting Global Markets",
    description:
      "Connecting businesses, markets and commercial opportunities through professional brokerage.",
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
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
