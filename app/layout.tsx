import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "Kandi Color Combo Generator | Neon Rave Central",
  description:
    "Generate your perfect kandi color combo. Find your vibe with curated rave bead palettes from Neon Rave Central.",
  keywords: [
    "kandi",
    "rave",
    "color combo",
    "beads",
    "plur",
    "festival",
    "neon rave central",
    "edm",
  ],
  openGraph: {
    title: "Kandi Color Combo Generator | Neon Rave Central",
    description: "Find your rave vibe. Generate curated kandi color combos.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kandi Color Combo Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kandi Color Combo Generator | Neon Rave Central",
    description: "Find your rave vibe. Generate curated kandi color combos.",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
