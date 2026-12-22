import { z } from "zod";

export const contactMeEmailSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  message: z.string().trim().min(1, "Write a message"),
});
