import Link from "next/link"
import { useTranslations } from "next-intl"
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ProjectHeaderProps {
  category: string
  title: string
  githubUrl?: string
  liveUrl?: string
}

export function ProjectHeader({
  category,
  title,
  githubUrl,
  liveUrl,
}: ProjectHeaderProps) {
  const t = useTranslations("Projects")

  return (
    <div className="flex min-w-0 items-center justify-between gap-3 border-b border-border/60 px-4 py-3">
      <Badge
        variant="secondary"
        className="min-w-0 truncate border border-primary/15 bg-primary/8 text-primary"
      >
        {category}
      </Badge>

      <div className="flex shrink-0 items-center gap-2">
        {githubUrl && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  render={
                    <Link
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("viewCode", { title })}
                    />
                  }
                />
              }
            >
              <CodeBracketIcon className="size-4" />
              <span className="hidden @[400px]:inline">
                {t("viewCodeLabel")}
              </span>
            </TooltipTrigger>

            <TooltipContent>
              <p>{t("viewCode", { title })}</p>
            </TooltipContent>
          </Tooltip>
        )}

        {liveUrl && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  size="sm"
                  nativeButton={false}
                  render={
                    <Link
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("viewLive", { title })}
                    />
                  }
                />
              }
            >
              <ArrowTopRightOnSquareIcon className="size-4" />
              <span className="hidden @[400px]:inline">
                {t("viewLiveLabel")}
              </span>
            </TooltipTrigger>

            <TooltipContent>
              <p>{t("viewLive", { title })}</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  )
}
