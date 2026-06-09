import type { Metadata } from "next";
import { Oxanium, Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import PageLayout from "@/components/layout/PageLayout";

const oxanium = Oxanium({ 
  subsets: ["latin"], 
  weight: ['400', '600', '700', '800'],
  variable: '--font-oxanium' 
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  weight: ['700'],
  variable: '--font-space-grotesk' 
});

const inter = Inter({ 
  subsets: ["latin"], 
  weight: ['400', '500', '600'],
  variable: '--font-inter' 
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  weight: ['400'],
  variable: '--font-jetbrains-mono' 
});

export const metadata: Metadata = {
  title: "World Cup Intelligence Lab",
  description: "94 Years of World Cup History. One Search Away.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${oxanium.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-background text-text-primary antialiased`}>
        <PageLayout>
          {children}
        </PageLayout>
      </body>
    </html>
  );
}
