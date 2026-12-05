import { SectionHeading } from "@/components/ui/section-heading"
import { testimonials, type Testimonial } from "@/lib/site-content"
import { cn } from "@/lib/utils"

// Attributed by role and event, not by name: names appear only once someone agrees to be quoted.
function Attribution({ testimonial, tone }: { testimonial: Testimonial; tone: "light" | "dark" }) {
  const dark = tone === "dark"
  return (
    <figcaption className="mt-8">
      <span className={cn("block font-semibold", dark ? "text-background" : "text-foreground")}>{testimonial.role}</span>
      <span className={cn("block text-sm", dark ? "text-background/70" : "text-muted-foreground")}>{testimonial.event}</span>
    </figcaption>
  )
}

/** One voice, large. Used on detail pages next to the matching work. */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-md bg-foreground p-8 sm:p-12">
      <blockquote className="font-display text-2xl text-background sm:text-3xl">“{testimonial.quote}”</blockquote>
      <Attribution testimonial={testimonial} tone="dark" />
    </figure>
  )
}

/** All voices side by side, so none hides behind a carousel. */
export function TestimonialsSection({ className }: { className?: string }) {
  return (
    <section className={cn("section-y bg-secondary", className)}>
      <div className="site-container">
        <SectionHeading title="In their own words" className="mb-12 lg:mb-16" />

        <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
          {testimonials.map((testimonial) => (
            <li key={testimonial.event}>
              <figure className="flex h-full flex-col border-t-4 border-crimson pt-7">
                <p className="text-sm font-semibold text-accent-ink">{testimonial.category}</p>
                <blockquote className="mt-4 flex-1 font-display text-2xl text-foreground">“{testimonial.quote}”</blockquote>
                <Attribution testimonial={testimonial} tone="light" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
