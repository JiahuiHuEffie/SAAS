import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OrbitIQ | AI Space-Weather Risk Intelligence",
  description:
    "AI-powered space weather intelligence for satellite and GNSS risk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
