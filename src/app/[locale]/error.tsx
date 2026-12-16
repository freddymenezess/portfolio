"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations("Error")

  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative flex max-w-xl flex-col items-center text-center">
        <p className="mb-4 font-mono text-sm tracking-widest text-primary uppercase">
          {t("label")}
        </p>

        <h1 className="text-3xl font-semibold sm:text-4xl">{t("title")}</h1>
        <p className="mt-3 text-muted-foreground">{t("message")}</p>

        {error.digest && (
          <code className="mt-5 rounded-md border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
            ref: {error.digest}
          </code>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>{t("retry")}</Button>
          <Button
            render={<Link href="/" />}
            nativeButton={false}
            variant="outline"
          >
            {t("back")}
          </Button>
        </div>
      </div>
    </main>
  )
}
