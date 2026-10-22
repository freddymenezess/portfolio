import { Logo } from "@/components/logo"
import { FooterNavigation } from "@/components/footer/footer-navigation"
import { FooterSocials } from "@/components/footer/footer-socials"

export function FooterMain() {
  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-180">
      <Logo />
      <FooterNavigation />
      <FooterSocials />
    </div>
  )
}
