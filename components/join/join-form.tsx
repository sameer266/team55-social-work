"use client"

import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { AlertCircle, ArrowRight, Check, CheckCircle2, ChevronDown, Loader2, Mail, MapPin, Phone } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { submitJoinForm, type JoinFormState } from "@/app/join/actions"
import { ABOUT_MAX, validateJoinFields, type JoinFieldErrors, type JoinFields } from "@/lib/join-validation"
import { siteContact } from "@/lib/site-content"
import { cn } from "@/lib/utils"

const interests = [
  "Environment", "Blood donation", "Education", "Community",
  "Events and music", "Support groups", "Media", "Fundraising"
]

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Don't know"]

const provinces = ["Province 1", "Madhesh", "Bagmati", "Gandaki", "Lumbini", "Karnali", "Sudurpashchim"]

const fieldOrder: (keyof JoinFields)[] = ["firstName", "lastName", "email", "phone", "citizenshipNumber", "bloodGroup", "province", "about"]
const fieldId = (name: keyof JoinFields) => `join-${name}`

const fieldClass =
  "h-12 w-full rounded-md border border-input bg-background px-4 text-[15px] text-foreground placeholder:text-muted-foreground/70 transition-colors hover:border-foreground/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/25 aria-[invalid=true]:border-accent-ink aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-accent-ink/15"

const readFields = (form: HTMLFormElement): JoinFields => {
  const data = new FormData(form)
  const get = (key: keyof JoinFields) => String(data.get(key) ?? "").trim()
  return {
    firstName: get("firstName"), lastName: get("lastName"), email: get("email"), phone: get("phone"),
    citizenshipNumber: get("citizenshipNumber"), bloodGroup: get("bloodGroup"), province: get("province"), about: get("about"),
  }
}

function FieldLabel({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-1 text-sm font-medium text-foreground">
      {children}
      {required ? (
        <span className="text-accent-ink" aria-hidden="true">*</span>
      ) : (
        <span className="text-xs font-normal text-muted-foreground">(optional)</span>
      )}
    </label>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-accent-ink">
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

function Hint({ id, children }: { id: string; children: ReactNode }) {
  return <p id={id} className="mt-1.5 text-xs text-muted-foreground">{children}</p>
}

export function JoinForm() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [errors, setErrors] = useState<JoinFieldErrors>({})
  const [aboutLength, setAboutLength] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [state, formAction, pending] = useActionState<JoinFormState, FormData>(submitJoinForm, { status: "idle", message: "" })
  const formRef = useRef<HTMLFormElement>(null)
  const submitted = useRef<{ firstName: string; email: string }>({ firstName: "", email: "" })

  const focusFirstError = (errs: JoinFieldErrors) => {
    const first = fieldOrder.find((name) => errs[name])
    if (first) document.getElementById(fieldId(first))?.focus()
  }

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset()
      setSelectedInterests([])
      setAboutLength(0)
      setErrors({})
      setDialogOpen(true)
    } else if (state.status === "error" && state.fieldErrors) {
      setErrors(state.fieldErrors)
      focusFirstError(state.fieldErrors)
    }
  }, [state])

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    )
  }

  // Once a field has an error, re-check it as the person fixes it
  const recheck = (name: keyof JoinFields) => {
    if (!errors[name] || !formRef.current) return
    const next = validateJoinFields(readFields(formRef.current))
    setErrors((prev) => ({ ...prev, [name]: next[name] }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const fields = readFields(form)
    const errs = validateJoinFields(fields)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs)
      return
    }
    submitted.current = { firstName: fields.firstName, email: fields.email }
    const data = new FormData(form)
    startTransition(() => formAction(data))
  }

  const describedBy = (name: keyof JoinFields, hint = false) =>
    [hint && `${fieldId(name)}-hint`, errors[name] && `${fieldId(name)}-error`].filter(Boolean).join(" ") || undefined

  const inputProps = (name: keyof JoinFields, hint = false) => ({
    id: fieldId(name),
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(name, hint),
    onChange: () => recheck(name),
    onBlur: () => recheck(name),
  })

  const errorCount = Object.values(errors).filter(Boolean).length
  const sendFailed = state.status === "error" && !state.fieldErrors

  return (
    <section id="register" className="section-y bg-background">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Intro + contact */}
          <div className="lg:col-span-5">
            <SectionHeading
              title={
                <>
                  Join <em>Team555</em>
                </>
              }
              description="Tell us a little about yourself and the work you care about."
            />

            <address className="mt-10 space-y-4 border-t border-border pt-8 not-italic">
              <p className="text-xs font-semibold text-muted-foreground">Prefer to talk first?</p>
              <a href={`mailto:${siteContact.email}`} className="flex items-center gap-3 text-sm text-foreground hover:text-accent-ink">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-accent-ink ring-1 ring-border">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                {siteContact.email}
              </a>
              <a href={`tel:${siteContact.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 text-sm text-foreground hover:text-accent-ink">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-accent-ink ring-1 ring-border">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                {siteContact.phone}
              </a>
              <p className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-accent-ink ring-1 ring-border">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                {siteContact.address}
              </p>
            </address>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-describedby="join-required-note"
              className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-10"
            >
              {/* Honeypot for spam bots, hidden from people and screen readers */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="join-website">Website</label>
                <input id="join-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <p id="join-required-note" className="mb-8 text-sm text-muted-foreground">
                Fields marked with <span className="font-semibold text-accent-ink" aria-hidden="true">*</span>
                <span className="sr-only">an asterisk</span> are required.
              </p>

              {errorCount > 0 && (
                <div role="alert" className="mb-8 flex items-start gap-3 rounded-md border border-accent-ink/30 bg-secondary p-4 text-sm text-foreground">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                  <p>
                    {errorCount === 1 ? "One field needs" : `${errorCount} fields need`} your attention. Please check the
                    highlighted {errorCount === 1 ? "field" : "fields"} below.
                  </p>
                </div>
              )}

              <div className="space-y-6">
                <fieldset className="space-y-6">
                  <legend className="mb-6 font-display text-lg text-foreground">Your details</legend>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor={fieldId("firstName")} required>First name</FieldLabel>
                      <input {...inputProps("firstName")} type="text" autoComplete="given-name" required maxLength={80} placeholder="Sita" className={fieldClass} />
                      <FieldError id={`${fieldId("firstName")}-error`} message={errors.firstName} />
                    </div>
                    <div>
                      <FieldLabel htmlFor={fieldId("lastName")}>Last name</FieldLabel>
                      <input {...inputProps("lastName")} type="text" autoComplete="family-name" maxLength={80} placeholder="Sharma" className={fieldClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor={fieldId("email")} required>Email address</FieldLabel>
                      <input {...inputProps("email")} type="email" inputMode="email" autoComplete="email" required maxLength={160} placeholder="you@example.com" className={fieldClass} />
                      <FieldError id={`${fieldId("email")}-error`} message={errors.email} />
                    </div>
                    <div>
                      <FieldLabel htmlFor={fieldId("phone")}>Phone number</FieldLabel>
                      <input {...inputProps("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="+977 98XXXXXXXX" className={fieldClass} />
                      <FieldError id={`${fieldId("phone")}-error`} message={errors.phone} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor={fieldId("citizenshipNumber")} required>Citizenship number</FieldLabel>
                      <input
                        {...inputProps("citizenshipNumber", true)}
                        type="text"
                        autoComplete="off"
                        required
                        maxLength={30}
                        placeholder="e.g. 27-01-75-01234"
                        className={fieldClass}
                      />
                      <FieldError id={`${fieldId("citizenshipNumber")}-error`} message={errors.citizenshipNumber} />
                      <Hint id={`${fieldId("citizenshipNumber")}-hint`}>As written on your नागरिकता. Used only to verify volunteers.</Hint>
                    </div>
                    <div>
                      <FieldLabel htmlFor={fieldId("bloodGroup")} required>Blood group</FieldLabel>
                      <div className="relative">
                        <select {...inputProps("bloodGroup", true)} defaultValue="" required className={cn(fieldClass, "appearance-none pr-10 [&:has(option[value='']:checked)]:text-muted-foreground/70")}>
                          <option value="" disabled>Select blood group</option>
                          {bloodGroups.map((group) => (
                            <option key={group} className="text-foreground">{group}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                      </div>
                      <FieldError id={`${fieldId("bloodGroup")}-error`} message={errors.bloodGroup} />
                      <Hint id={`${fieldId("bloodGroup")}-hint`}>Helps us find donors quickly for blood donation camps.</Hint>
                    </div>
                  </div>
                  <div>
                    <FieldLabel htmlFor={fieldId("province")}>Province</FieldLabel>
                    <div className="relative">
                      <select {...inputProps("province")} defaultValue="" className={cn(fieldClass, "appearance-none pr-10 [&:has(option[value='']:checked)]:text-muted-foreground/70")}>
                        <option value="" disabled>Select province</option>
                        {provinces.map((province) => (
                          <option key={province} className="text-foreground">{province}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="space-y-6 border-t border-border pt-8">
                  <legend className="float-left mb-6 w-full font-display text-lg text-foreground">How you&apos;d like to help</legend>

                  {/* Interests */}
                  <div role="group" aria-labelledby="join-interests-label" aria-describedby="join-interests-hint" className="clear-left">
                    <p id="join-interests-label" className="mb-1 flex items-baseline gap-1 text-sm font-medium text-foreground">
                      Areas of interest <span className="text-xs font-normal text-muted-foreground">(optional)</span>
                    </p>
                    <p id="join-interests-hint" className="mb-3 text-xs text-muted-foreground">Choose as many as you like.</p>
                    <div className="flex flex-wrap gap-2">
                      {interests.map((interest) => {
                        const selected = selectedInterests.includes(interest)
                        return (
                          <button
                            key={interest}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleInterest(interest)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-colors",
                              selected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-input bg-background text-foreground/75 hover:border-primary hover:text-foreground",
                            )}
                          >
                            {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                            {interest}
                          </button>
                        )
                      })}
                    </div>
                    {selectedInterests.map((interest) => (
                      <input key={interest} type="hidden" name="interests" value={interest} />
                    ))}
                  </div>

                  <div>
                    <FieldLabel htmlFor={fieldId("about")}>About you</FieldLabel>
                    <textarea
                      {...inputProps("about", true)}
                      onChange={(e) => {
                        setAboutLength(e.target.value.length)
                        recheck("about")
                      }}
                      placeholder="Tell us about yourself and why you'd like to join..."
                      rows={4}
                      maxLength={ABOUT_MAX}
                      className={cn(fieldClass, "h-auto resize-none py-3")}
                    />
                    <FieldError id={`${fieldId("about")}-error`} message={errors.about} />
                    <p id={`${fieldId("about")}-hint`} className="mt-1.5 text-right text-xs text-muted-foreground">
                      {aboutLength} / {ABOUT_MAX}
                    </p>
                  </div>
                </fieldset>

                {sendFailed && (
                  <div role="alert" className="flex items-start gap-3 rounded-md border border-accent-ink/30 bg-secondary p-4 text-sm text-foreground">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                    <p>
                      {state.message}{" "}
                      <a href={`mailto:${siteContact.email}`} className="font-medium underline underline-offset-4">
                        {siteContact.email}
                      </a>
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="btn w-full bg-crimson text-crimson-foreground hover:bg-crimson/90 disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? "Sending..." : "Submit Application"}
                  {pending ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <p className="sr-only" role="status" aria-live="polite">
                  {pending ? "Sending your application" : ""}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success popup */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md p-8 text-center sm:max-w-md sm:p-10">
          <CheckCircle2 className="mx-auto h-14 w-14 text-primary" strokeWidth={1.5} aria-hidden="true" />
          <DialogTitle className="mt-2 font-display text-2xl text-foreground">Application sent</DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-muted-foreground">
            Thank you{submitted.current.firstName ? `, ${submitted.current.firstName}` : ""}! We&apos;ve received your
            application and will be in touch soon
            {submitted.current.email ? (
              <>
                {" "}at <span className="font-medium text-foreground">{submitted.current.email}</span>
              </>
            ) : null}
            .
          </DialogDescription>
          <div className="mt-4 flex flex-col items-center gap-4">
            <DialogClose className="btn w-full bg-primary text-primary-foreground hover:bg-primary/90">Done</DialogClose>
            <Link href="/what-we-do" className="text-sm text-foreground underline decoration-foreground/30 underline-offset-8 hover:decoration-foreground">
              See what we do
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
