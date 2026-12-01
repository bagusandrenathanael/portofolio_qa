import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profileData.name} — ${profileData.professionalTitle} | The Journey`,
  description:
    "The Journey — Anime Manga Storybook Portfolio. Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.",
  icons: {
    icon: profileData.profileImage,
    shortcut: profileData.profileImage,
    apple: profileData.profileImage,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="scroll-smooth"
      style={
        {
          "--site-theme": "#2563EB",
          "--font-playfair": '"Playfair Display", Georgia, Cambria, serif',
          "--font-jakarta":
            '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif',
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FAFAFA] text-[#172033] font-sans selection:bg-[#EFF6FF] selection:text-[#173B70]">
        {children}
      </body>
    </html>
  );
}
