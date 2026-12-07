import data from "@/data/site-content.json";
import type { ContactConfig } from "./types";

/**
 * Contact settings. Edit "contact" in src/data/site-content.json.
 * The email powers "Write to Us" (Gmail compose), the mail-app fallback,
 * the copy button, and "Become a partner".
 */
export const contact: ContactConfig = {
  email: data.contact.email,
  subject: data.contact.subject,
  instagram: data.contact.instagram,
  github: data.contact.github,
};

/** Gmail's own compose window, prefilled. No API, no account access. */
export function gmailComposeUrl(email: string, subject: string) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function mailtoUrl(email: string, subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
