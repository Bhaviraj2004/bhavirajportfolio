import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Bhaviraj Chundawat — Full-Stack Product Engineer",
  description:
    "Bhaviraj Chundawat is a full-stack product engineer building scalable web products, developer tools and real-world digital systems.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Bhaviraj Chundawat — Full-Stack Product Engineer",
    description: "Building scalable digital products and developer tools.",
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
      <body>
        <SmoothScroll />
        <Cursor />
        <Nav />
        {children}
        <div className="noise" />
      </body>
    </html>
  );
}
