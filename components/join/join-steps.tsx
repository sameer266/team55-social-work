import { SectionHeading } from "@/components/ui/section-heading"
import { NumberedSteps } from "@/components/ui/numbered-steps"

const steps = [
  {
    title: "Choose your path",
    description: "Volunteer, donate, partner, or host an event. Pick what fits your time.",
  },
  {
    title: "Send your application",
    description: "Tell us about yourself and the causes you care about. It takes a few minutes.",
  },
  {
    title: "Meet your chapter",
    description: "Connect with your local chapter and the volunteers near you.",
  },
  {
    title: "Start serving",
    description: "Join your first activity. Training is provided, and no experience is needed.",
  },
]

/** Sets expectations between choosing a path and filling in the form. */
export function JoinSteps() {
  return (
    <section id="how-it-works" className="section-y bg-secondary">
      <div className="site-container">
        <SectionHeading title="Four steps to your first day" className="mb-14 lg:mb-20" />
        <NumberedSteps steps={steps} />
      </div>
    </section>
  )
}
