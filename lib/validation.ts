import { z } from "zod";

const name = z.string().trim().min(2, "Enter your name.").max(120);
const email = z
  .string()
  .trim()
  .max(180)
  .email("Enter a valid email address.");
const phone = z
  .string()
  .trim()
  .min(7, "Enter a phone number.")
  .max(30)
  .regex(/^[+0-9][0-9\s()-]*$/, "Use digits, spaces, parentheses, and an optional leading +.");
const organisation = z.string().trim().max(160);
const message = z.string().trim().min(10, "Write at least a short message.").max(4000);
const optionalLine = (max: number) => z.string().trim().max(max);

const count = z
  .string()
  .trim()
  .refine((value) => {
    if (!/^\d+$/.test(value)) return false;
    const number = Number(value);
    return number >= 1 && number <= 500;
  }, "Enter a whole number from 1 to 500.");

const optionalCount = z.string().trim().refine((value) => {
  if (value === "") return true;
  if (!/^\d+$/.test(value)) return false;
  const number = Number(value);
  return number >= 1 && number <= 500;
}, "Enter a whole number from 1 to 500, or leave this blank.");

export const contactSchema = z.object({
  name,
  email,
  phone,
  organisation,
  subject: z.string().trim().min(2, "Enter a subject.").max(160),
  message,
});

export const quotationSchema = z.object({
  name,
  email,
  phone,
  organisation,
  service: z.string().trim().min(1, "Choose what the quotation is for."),
  course: z.string().trim(),
  participants: optionalCount,
  preferredDates: optionalLine(160),
  preferredLocation: optionalLine(160),
  message,
});

export const registrationSchema = z.object({
  name,
  email,
  phone,
  organisation,
  course: z.string().trim().min(1, "Choose a course."),
  participants: count,
  preferredDates: z.string().trim().min(2, "Tell us the dates you have in mind.").max(160),
  preferredLocation: optionalLine(160),
  message: z.string().trim().max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type QuotationInput = z.infer<typeof quotationSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;

export function fieldErrorsFrom(
  error: z.ZodError,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}

export function readFields(formData: FormData, keys: string[]) {
  const values: Record<string, string> = {};
  for (const key of keys) {
    const raw = formData.get(key);
    const text = typeof raw === "string" ? raw : "";
    values[key] = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  }
  return values;
}

export function blankToNull(value: string) {
  return value.length > 0 ? value : null;
}

export function countOrNull(value: string) {
  return value.length > 0 ? Number(value) : null;
}
