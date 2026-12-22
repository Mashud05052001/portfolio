"use server";

import { getContent } from "@/src/lib/content";
import { contactMeEmailSchema } from "@/src/schema/contact-email.schema";
import nodemailer from "nodemailer";

export type TSendResult = "sent" | "failed" | "not-configured";

/** Emails a contact form message to the portfolio owner. */
export async function sendMessage(data: unknown): Promise<TSendResult> {
  const user = process.env.CONTACT_EMAIL_USER;
  // Google shows the password in groups of four, but the spaces are not part of it.
  const pass = process.env.CONTACT_EMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) return "not-configured";

  const parsed = contactMeEmailSchema.safeParse(data);
  if (!parsed.success) return "failed";

  const { name, email, message, website } = parsed.data;
  // People can't see this field, so only a spam bot fills it in.
  if (website) return "sent";

  try {
    const { profile } = await getContent();
    await nodemailer
      .createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      })
      .sendMail({
        from: { name: "Portfolio contact form", address: user },
        to: profile.email,
        replyTo: { name, address: email },
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
    return "sent";
  } catch (error) {
    console.error("Could not send the contact message:", error);
    return "failed";
  }
}
