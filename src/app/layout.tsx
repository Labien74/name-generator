import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { RegisterServiceWorker } from "./register-service-worker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// The same prefix next.config.ts builds with. The manifest link needs it
// spelled out: a page served from /name-generator/ must not ask for a
// manifest at the domain root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Name Generator",
  description:
    "Names for tabletop characters: historical by period and region, or fantasy.",
  manifest: `${basePath}/manifest.json`,
  // Tells iOS to open it from the home screen without Safari's chrome, the
  // way Android reads display: standalone out of the manifest.
  appleWebApp: {
    capable: true,
    title: "Names",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  // Matches the manifest, so the phone's status bar does not sit on a strip
  // of the wrong colour.
  themeColor: "#171717",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
