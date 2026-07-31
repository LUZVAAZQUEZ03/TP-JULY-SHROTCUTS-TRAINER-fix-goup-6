import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "./providers";
import { RootShell } from "./RootShell";
import { baseUrl } from "./seo";

const TITLE = "Shortcuts Trainer · Keyboard Shortcuts";
const DESCRIPTION =
  "Learn and master keyboard shortcuts for VS Code, Chrome, and Windows with active practice and smart review.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: TITLE,
  description: DESCRIPTION,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Shortcuts Trainer",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", alt: "Shortcuts Trainer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const themeInitScript = `
(function () {
  try {
    var raw = localStorage.getItem('shortcuts-trainer-theme-storage');
    var mode = 'dark';
    if (raw) {
      try { mode = JSON.parse(raw).state.mode || 'dark'; } catch (e) {}
    }
    if (mode === 'light') document.documentElement.classList.add('light');
  } catch (e) {}
  try {
    var langRaw = localStorage.getItem('shortcuts-trainer-language-storage');
    if (langRaw) {
      var lang = JSON.parse(langRaw).state.language;
      if (lang) document.documentElement.lang = lang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <AppProviders>
          <RootShell>{children}</RootShell>
        </AppProviders>
      </body>
    </html>
  );
}