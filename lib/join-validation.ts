// Shared rules for the Join form, used in the browser (instant feedback)
// and on the server (the real check before an email is sent).

export type JoinFields = {
  firstName: string
  lastName: string
  email: string
  phone: string
  citizenshipNumber: string
  bloodGroup: string
  province: string
  about: string
}

export type JoinFieldErrors = Partial<Record<keyof JoinFields, string>>

export const ABOUT_MAX = 1000

export function validateJoinFields(f: JoinFields): JoinFieldErrors {
  const errors: JoinFieldErrors = {}

  if (!f.firstName) errors.firstName = "Please enter your first name."
  else if (f.firstName.length < 2) errors.firstName = "First name looks too short."

  if (!f.email) errors.email = "Please enter your email address."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) errors.email = "Please enter a valid email, like you@example.com."

  if (f.phone) {
    const digits = f.phone.replace(/\D/g, "")
    if (!/^[+\d\s()-]+$/.test(f.phone) || digits.length < 7 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number, like +977 98XXXXXXXX."
    }
  }

  if (!f.citizenshipNumber) errors.citizenshipNumber = "Please enter your citizenship number."
  else if (!/^[0-9०-९\s\-/]{4,30}$/.test(f.citizenshipNumber)) {
    errors.citizenshipNumber = "Use only numbers, dashes (-) or slashes (/)."
  }

  if (!f.bloodGroup) errors.bloodGroup = "Please choose your blood group."

  if (f.about.length > ABOUT_MAX) errors.about = `Please keep this under ${ABOUT_MAX} characters.`

  return errors
}
