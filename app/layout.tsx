import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nyaya-Sathi | Multilingual Indian Legal Aid Companion",
  description:
    "Client-side, anonymous legal guidance for Indian citizens in English, Hindi, and Kannada. Includes voice Q&A, guided procedures, verified helplines, and complaint PDF drafting.",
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
