import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Les Petits Bergers - Comportementaliste Canin Coole (51)",
  description:
    "Les Petits Bergers : comportementaliste canin et garde d'animaux à Coole. Méthodes positives, ACACED 2025.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        {children}
      </body>
    </html>
  )
}
