import Link from "next/link"
import { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { joinCtaLabel } from "@/lib/site-content"

interface NextStepProps {
  title: ReactNode
  description: string
  /** Defaults to the site-wide join action, so every page asks for the same thing in the same words. */
  primary?: { href: string; label: string }
  secondary?: { href: string; label: string }
}

/**
 * Closing band that hands each page off to the next logical one, so no page is a dead end.
 * A full-width flag-blue band: heading on the left, actions on the right. No frame, glow, or label.
 */
export function NextStep({ title, description, primary = { href: "/join", label: joinCtaLabel }, secondary }: NextStepProps) {
  return (
    <section className="section-y bg-primary">
      <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <SectionHeading tone="dark" title={title} description={description} className="lg:col-span-7" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 lg:col-span-5 lg:justify-end">
          <Link href={primary.href} className="btn bg-crimson text-crimson-foreground hover:bg-crimson/90">
            {primary.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex min-h-11 items-center font-semibold text-primary-foreground underline decoration-primary-foreground/40 underline-offset-8 hover:decoration-primary-foreground"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
