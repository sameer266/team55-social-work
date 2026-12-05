"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHeading } from "@/components/ui/section-heading"
import { organization, siteStats } from "@/lib/site-content"

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  // Start with the real figure so the server HTML (search engines, link previews, slow phones) never shows "0".
  const [count, setCount] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    // Reduced motion: keep the final number, no animation
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Already on screen: leave the real number rather than flashing to 0
    if (el.getBoundingClientRect().top < window.innerHeight) return

    setCount(0)
    let timer: ReturnType<typeof setInterval> | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const steps = 60
        let step = 0
        timer = setInterval(() => {
          step += 1
          setCount(step >= steps ? value : Math.floor((value * step) / steps))
          if (step >= steps) clearInterval(timer)
        }, 2000 / steps)
      },
      { threshold: 0.5 },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      clearInterval(timer)
    }
  }, [value])

  return (
    <span ref={ref} className="font-display text-[2.625rem] tabular-nums text-background sm:text-6xl lg:text-7xl">
      {count.toLocaleString()}
      <span className="text-accent">{suffix}</span>
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="section-y bg-primary">
      <div className="site-container">
        <SectionHeading
          tone="dark"
          title={`What we have done since ${organization.founded}`}
          description="We are a young group, so we keep our numbers honest: these are events we have photos of."
          className="mb-12 lg:mb-16"
        />

        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
          {siteStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-t border-background/25 pt-6">
              <dt className="mt-2 text-base text-background/80">{stat.label}</dt>
              <dd>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
