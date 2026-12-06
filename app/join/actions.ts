"use server"

import nodemailer from "nodemailer"
import { ABOUT_MAX, validateJoinFields, type JoinFieldErrors } from "@/lib/join-validation"

export type JoinFormState = {
  status: "idle" | "success" | "error"
  message: string
  fieldErrors?: JoinFieldErrors
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

const field = (data: FormData, key: string, max = 200) => String(data.get(key) ?? "").trim().slice(0, max)

export async function submitJoinForm(_prev: JoinFormState, data: FormData): Promise<JoinFormState> {
  // Honeypot: real people never fill this hidden field
  if (field(data, "website")) return { status: "success", message: "Thank you! We'll be in touch soon." }

  const entry = {
    firstName: field(data, "firstName", 80),
    lastName: field(data, "lastName", 80),
    email: field(data, "email", 160),
    phone: field(data, "phone", 40),
    citizenshipNumber: field(data, "citizenshipNumber", 40),
    bloodGroup: field(data, "bloodGroup", 20),
    province: field(data, "province", 40),
    interests: data.getAll("interests").map(String).slice(0, 12).join(", "),
    about: field(data, "about", ABOUT_MAX + 50),
  }

  const fieldErrors = validateJoinFields(entry)
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors }
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, JOIN_FORM_TO } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("Join form: GMAIL_USER / GMAIL_APP_PASSWORD are not set")
    return { status: "error", message: "Sorry, we couldn't send your application. Please email us instead." }
  }

  const rows: [string, string][] = [
    ["Name", `${entry.firstName} ${entry.lastName}`.trim()],
    ["Email", entry.email],
    ["Phone", entry.phone || "-"],
    ["Citizenship number", entry.citizenshipNumber],
    ["Blood group", entry.bloodGroup],
    ["Province", entry.province || "-"],
    ["Areas of interest", entry.interests || "-"],
    ["About", entry.about || "-"],
  ]

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s+/g, "") },
  })

  try {
    await transporter.sendMail({
      from: `"Team555 Website" <${GMAIL_USER}>`,
      to: JOIN_FORM_TO || GMAIL_USER,
      replyTo: entry.email,
      subject: `New volunteer application: ${rows[0][1]}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2>New volunteer application</h2><table cellpadding="6" style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top">${k}</td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table>`,
    })
    return { status: "success", message: "Thank you! Your application has been sent. We'll be in touch soon." }
  } catch (error) {
    console.error("Join form: failed to send email", error)
    return { status: "error", message: "Sorry, we couldn't send your application. Please try again or email us." }
  }
}
