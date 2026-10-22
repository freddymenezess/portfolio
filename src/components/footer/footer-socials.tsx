"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiGmail } from "react-icons/si"

import { Button } from "@/components/ui/button"

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/freddymenezess",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/freddymenezess",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:friedrichprommer@gmail.com",
    icon: SiGmail,
  },
]

export function FooterSocials() {
  const t = useTranslations("Footer")

  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-semibold">{t("socials")}</h2>

      <div className="flex flex-col gap-1 md:flex-col">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <Button
            key={label}
            variant="link"
            nativeButton={false}
            className="inline-flex justify-start gap-2 p-0 text-primary-foreground hover:font-semibold"
            render={
              <Link
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
              />
            }
          >
            <Icon className="size-6" />
            <span>{label}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}
