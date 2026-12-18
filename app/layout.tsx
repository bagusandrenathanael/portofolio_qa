import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profileData.name} — ${profileData.professionalTitle} | The Journey`,
  description:
    "The Journey — Anime Manga Storybook Portfolio. Every Experience Tells a Story, Every Project Leaves a Mark.",
  icons: {
    icon: profileData.profileImage,
    shortcut: profileData.profileImage,
    apple: profileData.profileImage,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      style={
        {
          "--site-theme": "#171717",
          "--font-playfair": '"Playfair Display", Georgia, Cambria, serif',
          "--font-bangers": '"Bangers", Impact, "Arial Black", sans-serif',
          "--font-bowlby": '"Bowlby One SC", Impact, "Arial Black", sans-serif',
          "--font-mplus":
            '"M PLUS 1p", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
          "--font-comic": '"Comic Neue", "Plus Jakarta Sans", cursive, sans-serif',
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
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Bowlby+One+SC&family=Comic+Neue:ital,wght@0,400;0,700;1,400;1,700&family=M+PLUS+1p:wght@400;500;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FFFFFF] text-[#171717] font-sans selection:bg-[#171717] selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
