import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Octabar - Smart Mix. Smart Serve. Smart Future",
  icons: {
    icon: "/favicon.ico",
  },
  generator: "Klaus Bielak"
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <html lang="en">
        <head>
          <link rel="icon" href="/favicon.ico?v=2" />
          <link rel="shortcut icon" href="/favicon.ico?v=2" type="image/x-icon" />
          <meta name="theme-color" content="#ffffff" />
        </head>
        <body className={inter.className}>
        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}
