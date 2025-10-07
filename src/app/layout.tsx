import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Inkwise",
  description: "Chat with your PDFs using Inkwise — an AI-powered tool that lets you upload documents and ask questions instantly. Summarize, extract insights, and interact with any PDF in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
