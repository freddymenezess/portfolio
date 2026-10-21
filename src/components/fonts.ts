import { Geist, Inter, Space_Grotesk } from "next/font/google"

const geistHeading = Geist({ subsets: ["latin"], variable: "--font-heading" })
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const fontMono = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-mono",
})

export { geistHeading, inter, fontMono }
