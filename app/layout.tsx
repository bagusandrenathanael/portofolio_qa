import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getPortfolioContent } from "../lib/portfolio-store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPortfolioContent();
  const settings = content.siteSettings;
  const configuredPhoto = content.profile.photoUrl.trim();
  const isIllustration =
    /^\/(?:andre-avatar(?:-manga)?\.(?:png|jpe?g)|andre-favicon\.svg|favicon\.svg)$/i.test(
      configuredPhoto,
    );
  const favicon =
    /^(https:\/\/|\/(?!\/)|data:image\/(?:png|jpeg|webp);base64,)/i.test(
      configuredPhoto,
    ) && !isIllustration
      ? configuredPhoto
      : "/andre-id-photo.png";

  return {
    title:
      settings.seoTitle ||
      "The Journey — Bagus Andre Nathanael | Software Quality Assurance Engineer",
    description:
      settings.seoDescription ||
      "The Journey — A Career Storybook. Setiap Pengalaman Memiliki Cerita, Setiap Proyek Meninggalkan Jejak.",
    icons: { icon: favicon, shortcut: favicon, apple: favicon },
  };
}

export async function generateViewport(): Promise<Viewport> {
  return { themeColor: "#F7F4ED" };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getPortfolioContent();

  return (
    <html
      lang="id"
      className="scroll-smooth"
      style={
        {
          "--site-theme": content.siteSettings.themeColor || "#2563EB",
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
      <body className="antialiased bg-[#F7F4ED] text-[#252525] font-sans selection:bg-[#2563EB]/15 selection:text-[#252525]">
        {children}
      </body>
    </html>
  );
}
