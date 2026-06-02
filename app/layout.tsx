import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Khadim4k - Portfolio Developpeur Web | Khadim Gueye",
  description:
    "Decouvrez le portfolio de Khadim Gueye (khadim4k), developpeur web full-stack a Dakar, Senegal. Explorez mes projets creatifs en HTML, CSS, JavaScript, PHP, et voyez comment je transforme les idees en solutions web performantes.",
  keywords:
    "khadim4k, khadim gueye, developpeur web senegalais, portfolio developpeur, projets web, Dakar, Senegal, HTML, CSS, JavaScript, PHP, front-end, developpeur full-stack",
  authors: [{ name: "Khadim Gueye" }],
  openGraph: {
    title: "Khadim4k - Portfolio Developpeur Web | Khadim Gueye",
    description:
      "Explorez les projets et competences de Khadim Gueye (khadim4k), developpeur web full-stack junior a Dakar.",
    url: "https://khadim4k.com/",
    siteName: "Khadim4k Portfolio",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khadim4k - Portfolio Developpeur Web | Khadim Gueye",
    description:
      "Portfolio de Khadim Gueye (khadim4k), developpeur web full-stack junior a Dakar.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FA8072",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
