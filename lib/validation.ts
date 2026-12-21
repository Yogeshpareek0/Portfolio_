export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the form (client) and the API route (server). */
export function validateContact(v: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  if (v.name.length > 100) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) errors.subject = "Please add a short subject.";
  if (v.subject.length > 150) errors.subject = "Subject is too long.";
  if (v.message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  if (v.message.length > 5000) errors.message = "Message is too long (max 5000 characters).";
  return errors;
}
