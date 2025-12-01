import type React from "react"
import type { Metadata } from "next"
import { Sora } from "next/font/google"
import "../globals.css"
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav"
import InitialLoadingWrapper from "@/components/Helper/loading/initial-loading-wrapper"
import Footer from "@/components/Home/Footer/Footer"

const font = Sora({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SelfieBox Location Photobooth Maroc",
  description:
    "SelfieBox Maroc, Le Premier Service De Location De Photobooth Au Maroc, Offre Ses Services à Rabat, Casablanca, Marrakech, Tanger Et Partout Au Maroc",
}

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>
        <InitialLoadingWrapper>
          <ResponsiveNav />
          {children}
          <Footer />
        </InitialLoadingWrapper>
      </body>
    </html>
  )
}
