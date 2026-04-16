import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const customFont = JetBrains_Mono({ subsets: ["latin"], variable: "--font-theme", weight: ["400", "700"] });

export const metadata: Metadata = { title: "BuildGrid | Structural IP Telemetry", description: "Structural IP Telemetry" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${customFont.variable} font-sans antialiased min-h-screen flex flex-col`} style={{ backgroundColor: '#111111' }}>
        {children}
      </body>
    </html>
  );
}