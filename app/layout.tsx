import type { Metadata, Viewport } from "next";
import "./globals.css";
import "../styles.css";
import "../styles-public.css";
import { cookies } from "next/headers";
import { isLanguage, languages } from "../lib/i18n";
import { getPortfolioContent } from "../lib/portfolio-store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPortfolioContent();
  const settings = content.siteSettings;
  // Keep the browser tab portrait consistent with the public profile photo.
  // Older CMS records may still point at illustrative avatars or the old logo favicon.
  const configuredPhoto = content.profile.photoUrl.trim();
  const isIllustration = /^\/(?:andre-avatar(?:-manga)?\.(?:png|jpe?g)|andre-favicon\.svg|favicon\.svg)$/i.test(configuredPhoto);
  const favicon = /^(https:\/\/|\/(?!\/)|data:image\/(?:png|jpeg|webp);base64,)/i.test(configuredPhoto) && !isIllustration
    ? configuredPhoto
    : "/andre-id-photo.png";
  return {
    title: settings.seoTitle || content.profile.seoTitle || settings.siteTitle || "Andre Nathanael — QA Engineer",
    description: settings.seoDescription || content.profile.seoDescription || "Portofolio QA Engineer yang menguji produk dengan strategi dan otomasi.",
    icons: { icon: favicon, shortcut: favicon, apple: favicon },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const content = await getPortfolioContent();
  return { themeColor: content.siteSettings.themeColor };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const savedLanguage = cookieStore.get("site-language")?.value;
  const savedTheme = cookieStore.get("site-theme-mode")?.value;
  const content = await getPortfolioContent();
  const language = isLanguage(savedLanguage) ? savedLanguage : "en";
  const htmlLanguage = languages.find((item) => item.code === language)?.html ?? "en";
  const isDark = savedTheme === "dark";

  return (
    <html lang={htmlLanguage} className={isDark ? "dark" : ""} style={{ "--site-theme": content.siteSettings.themeColor } as React.CSSProperties} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){d.classList.add('dark');}else{d.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
