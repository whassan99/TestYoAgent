import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://testyoagent.com"),
  title: "testyoagent - how well does your AI know you?",
  description:
    "Copy a prompt. Paste it into your AI. See if it actually knows you.",
  openGraph: {
    title: "testyoagent - how well does your AI know you?",
    description:
      "Copy a prompt. Paste it into your AI. See if it actually knows you.",
    url: "https://testyoagent.com",
    siteName: "testyoagent",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "testyoagent",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "testyoagent - how well does your AI know you?",
    description:
      "Copy a prompt. Paste it into your AI. See if it actually knows you.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@200;300;400;700;800&family=Fraunces:ital,wght@1,400;1,700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a0a] text-white font-body antialiased min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
