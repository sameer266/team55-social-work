import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  /** Use "h1" only for a page's opening heading; sections default to h2. */
  as?: "h1" | "h2"
  className?: string
}

/**
 * One header pattern for every section: a condensed display title and an optional lead.
 * No eyebrow label: the title alone says what the section is.
 */
export function SectionHeading({
  title,
  description,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center"
  const isDark = tone === "dark"

  return (
    <header className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <Heading
        className={cn(
          "font-display text-4xl sm:text-5xl lg:text-6xl",
          isDark ? "text-background" : "text-foreground",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-lg leading-relaxed",
            isDark ? "text-background/75" : "text-muted-foreground",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </header>
  )
}
