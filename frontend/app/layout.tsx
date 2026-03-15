import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "ATS LTI",
  description: "Applicant Tracking System — LTI",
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
