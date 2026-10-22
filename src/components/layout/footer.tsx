
"use client"

import { FooterMain } from "@/components/footer/footer-main"
import { FooterBottom } from "@/components/footer/footer-bottom"

export default function Footer() {
  return (
    <footer className="md:py-12 border-t flex max-w-7xl flex-col border-primary-foreground/15 bg-primary px-6 py-10 text-primary-foreground">
      <FooterMain />
      <FooterBottom />
    </footer>
  )
}
