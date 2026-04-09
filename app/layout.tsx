import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JetFresh | Bin Cleaning",
  description:
    "JetFresh provides professional bin cleaning and exterior cleaning services across OL10, BB4 and surrounding areas.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}