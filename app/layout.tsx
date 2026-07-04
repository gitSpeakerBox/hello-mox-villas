import type { Metadata, Viewport } from "next";
import "@/styles/style";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "MOX Villas | Villa Construction, Real Estate & Luxury Homes",
  description: "MOX Villas delivers luxury villa construction, custom home building, real estate development, and end-to-end project execution with quality and precision.",
  manifest: "/favicon_io/site.webmanifest",
  icons: {
    icon: "favicon_io/android-chrome-192x192.png",
    apple: "favicon_io/apple-touch-icon.png",
  },
};
export const viewport: Viewport = {
  themeColor: "#000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`relative bg-black text-white z-0 ${poppins.className} object-cover`}
    >
      <body className="relative z-0  bg-black text-white">
        {children}
      </body>
    </html>
  );
}
