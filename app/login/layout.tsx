import type React from "react"
import type { Metadata } from "next"
import { Sora } from "next/font/google"
import "../globals.css"

const font = Sora({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Login - SelfieBox",
  description: "Login to access your SelfieBox dashboard",
}

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>{children}</body>
    </html>
  )
}
