"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLocale, useTranslations } from "next-intl"
import { type State, sendContact } from "@/lib/actions"
import { useActionState } from "react"

export function EmailForm() {
  const locale = useLocale()
  const initialState: State = {
    errors: {},
    values: {},
    message: null,
    success: false,
  }
  const [state, formAction, isPending] = useActionState(sendContact, initialState)
  const t = useTranslations("Contact.form")

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: 0.15,
        ease: "easeOut",
      }}
    >
      <Card className="mx-auto w-full max-w-md">
        <CardHeader className="md:text-center">
          <CardTitle>
            {t("title")}
          </CardTitle>
          <CardDescription>
            {t("subtitle")}
          </CardDescription>
        </CardHeader>

        <form
          action={formAction}
          autoComplete="on"
          className="flex flex-col gap-6"
        >
          <CardContent className="flex flex-col">
            <div className="grid gap-2">
              <Label htmlFor="name">
                {t("fields.name")}
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                maxLength={100}
                aria-describedby="name-error"
                aria-invalid={!!state.errors?.name}
                defaultValue={state.values?.name}
              />
              <div id="name-error" aria-live="polite" aria-atomic="true">
                {state.errors?.name?.map((error) => (
                  <p
                    key={error}
                  >
                    {error}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder={t("placeholders.email")}
                aria-describedby="email-error"
                aria-invalid={!!state.errors?.email}
                autoComplete="email"
                defaultValue={state.values?.email}
              />
              <div id="email-error" aria-live="polite" aria-atomic="true">
                {state.errors?.email?.map((error) => (
                  <p
                    className="text-xs text-destructive"
                    key={error}
                  >
                    {error}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="message">
                {t("fields.message")}
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder={t("placeholders.textarea")}
                maxLength={2000}
                aria-describedby="message-error"
                aria-invalid={!!state.errors?.message}
                defaultValue={state.values?.message}
              />
              <div id="message-error" aria-live="polite" aria-atomic="true">
                {state.errors?.message?.map((error) => (
                  <p
                    className="text-xs text-destructive"
                    key={error}
                  >
                    {error}
                  </p>
                ))}
              </div>
            </div>

            {/* Campo escondido anti-spam */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />
            <input type="hidden" name="locale" value={locale} />
            <div aria-live="polite">
              {state.message && (
                <p
                  className={
                    state.success
                      ? "text-xs text-green-600 md:text-sm"
                      : "text-xs text-destructive md:text-sm"
                  }
                >
                  {state.message}
                </p>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-3">
            <Button
              type="submit"
              className="w-full"
              disabled={isPending}
            >
              {t("fields.sendButton")}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </motion.div>
  )
}
