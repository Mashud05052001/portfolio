"use client";

import { contactMeEmailSchema } from "@/src/schema/contact-email.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { FieldValues, SubmitHandler } from "react-hook-form";
import { toast } from "sonner";
import PForm from "../../form/PForm";
import PInput from "../../form/PInput";
import PTextarea from "../../form/PTextArea";

export default function ContactForm({ email }: { email: string }) {
  // Opens the visitor's email app. Their text stays in the form, because the
  // page can't tell whether the email was really sent.
  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    toast.info(
      `Opening your email app. If nothing opens, write to ${email}.`,
      { duration: 8000 }
    );
  };

  return (
    <PForm
      onSubmit={onSubmit}
      resolver={zodResolver(contactMeEmailSchema)}
      className="grid gap-4 sm:grid-cols-2"
    >
      <PInput name="name" label="Name" type="text" variant="bordered" />
      <PInput name="email" label="Email" type="email" variant="bordered" />
      <div className="sm:col-span-2">
        <PTextarea name="message" label="Message" variant="bordered" rows={5} />
      </div>
      <button type="submit" className="primary-action sm:w-fit">
        <Send className="h-4 w-4" />
        Write email
      </button>
    </PForm>
  );
}
