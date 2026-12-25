import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "That name is a little too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .max(30, "Please keep the phone number under 30 characters.")
    .regex(/^[\d+\-()\s]*$/, "Use digits, spaces and + - ( ) only.")
    .optional()
    .or(z.literal("")),
  company: z.string().trim().max(120, "Please keep the company name shorter.").optional().or(z.literal("")),
  service: z.string().trim().min(1, "Select the service you are interested in.").max(120),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters.")
    .max(4000, "Please keep the project description under 4000 characters."),
  /** Honeypot field — must stay empty (checked in the route handler). */
  website: z.string().max(200, "Spam detected.").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldName = keyof ContactInput;

export type ContactApiResponse =
  | { ok: true; message: string; reference: string }
  | { ok: false; message: string; errors?: Partial<Record<ContactFieldName, string[]>> };
