"use server"

import { z } from "zod"
import { Resend } from "resend"
import { headers } from "next/headers"
import { getTranslations } from "next-intl/server"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { hasLocale } from "next-intl"
import { routing } from "@/i18n/routing"

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "1 h"),
  prefix: "ratelimit:contact",
})

const resend = new Resend(process.env.RESEND_API_KEY)

export type State = {
  errors?: {
    name?: string[]
    email?: string[]
    message?: string[]
  }
  values?: {
    name?: string
    email?: string
    message?: string
  }
  message?: string | null
  success?: boolean
}

const getString = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value : ""

export async function sendContact(
  _prevState: State,
  formData: FormData
): Promise<State> {
  // Campo escondido: só os robôs o preenchem
  if (formData.get("website")) return { success: true }

  const rawLocale = formData.get("locale")
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale

  const t = await getTranslations({ locale, namespace: "Contact.form" })

  const FormSchema = z.object({
    name: z
      .string()
      .trim()
      .min(1, t("errors.nameRequired"))
      .max(100, t("errors.nameTooLong")),
    email: z.email(t("errors.emailInvalid")),
    message: z
      .string()
      .trim()
      .min(1, t("errors.messageRequired"))
      .max(2000, t("errors.messageTooLong")),
  })

    const values = {
      name: getString(formData.get("name")),
      email: getString(formData.get("email")),
      message: getString(formData.get("message")),
    }

  const parsed = FormSchema.safeParse(values)

  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      message: t("status.checkFields"),
      values,
    }
  }

  const h = await headers()
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    "unknown"

  try {
    const { success } = await ratelimit.limit(ip)
    if (!success) return { message: t("status.rateLimited"), values }
  } catch {
    // se o Upstash falhar, deixa passar para não perder mensagens reais
  }

  const to = process.env.CONTACT_TO_EMAIL
  if (!to) return { message: t("status.unavailable"), values }

  const { name, email, message } = parsed.data
  const safeName = name.replace(/[\r\n]+/g, " ")

  const { error } = await resend.emails.send({
    from: "Portfólio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Nova mensagem de ${safeName}`,
    text: `Nome: ${safeName}\nEmail: ${email}\n\n${message}`,
  })

  if (error) {
    console.error("Resend:", error)
    return { message: t("status.sendFailed"), values }
  }

  return { success: true, message: t("status.sent") }
}
