"use client";

import { contactMeEmailSchema } from "@/src/schema/contact-email.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type TContactForm = z.infer<typeof contactMeEmailSchema>;

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "message", label: "Message", type: "textarea" },
] as const;

export default function ContactForm({ email }: { email: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TContactForm>({ resolver: zodResolver(contactMeEmailSchema) });

  // Opens the visitor's email app. Their text stays in the form, because the
  // page can't tell whether the email was really sent.
  const onSubmit = (data: TContactForm) => {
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {fields.map(({ name, label, type }) => {
        const error = errors[name]?.message;
        const fieldProps = {
          ...register(name),
          id: name,
          className: "field",
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
        };

        return (
          <div key={name}>
            <label htmlFor={name} className="mb-2 block text-sm font-semibold">
              {label}
            </label>
            {type === "textarea" ? (
              <textarea rows={5} {...fieldProps} />
            ) : (
              <input type={type} autoComplete={name} {...fieldProps} />
            )}
            {error && (
              <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <button type="submit" className="primary-action w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Write email
      </button>
    </form>
  );
}
