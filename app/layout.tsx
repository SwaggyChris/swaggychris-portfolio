import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwaggyChris | Official Portfolio",
  description:
    "The official SwaggyChris portfolio — creative projects, content creation, contributions and community platforms.",
  icons: {
    icon: "/icon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "SwaggyChris | Official Portfolio",
    description:
      "Creative projects, content creation, contributions and community platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
