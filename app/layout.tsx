import type React from "react"
import type { Metadata } from "next"
// import { Geist, Geist_Mono } from 'next/font/google'
// import { Geist as Geist_Sans } from 'next/font/google';
import "./globals.css"
import { Toaster } from "sonner"

// const geistSans = Geist_Sans({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// })

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// })

export const metadata: Metadata = {
  title: "Healthcare Portal",
  description: "Patient and staff healthcare management system",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
