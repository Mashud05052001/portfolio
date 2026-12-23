import { z } from "zod";

export const contactMeEmailSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name")
    .max(100, "Use a shorter name"),
  email: z
    .string()
    .trim()
    .max(254, "Use a shorter email address")
    .pipe(z.email("Enter a valid email address")),
  message: z
    .string()
    .trim()
    .min(1, "Write a message")
    .max(5000, "Keep your message under 5,000 characters"),
  website: z.string().max(200).optional(),
});
