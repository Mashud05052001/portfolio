"use client";

import { sendMessage } from "@/src/actions/send-message";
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
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TContactForm>({ resolver: zodResolver(contactMeEmailSchema) });

  // Opens the visitor's email app. Their text stays in the form, because the
  // page can't tell whether the email was really sent.
  const openEmailApp = (data: TContactForm) => {
    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    toast.info(`Opening your email app. If nothing opens, write to ${email}.`, {
      duration: 8000,
    });
  };

  const onSubmit = async (data: TContactForm) => {
    const result = await sendMessage(data).catch(() => ({
      status: "failed" as const,
    }));

    if (result.status === "sent") {
      reset();
      toast.success("Message sent. Thank you, I’ll reply by email.");
    } else if (result.status === "not-configured") {
      openEmailApp(data);
    } else {
      const text =
        result.status === "limited"
          ? result.message
          : "Your message couldn’t be sent.";
      toast.error(text, {
        duration: 15000,
        action: { label: "Use email app", onClick: () => openEmailApp(data) },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {fields.map(({ name, label, type }) => {
        const error = errors[name]?.message;
        const fieldProps = {
          ...register(name),
          id: name,
          className: "input",
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
        };

        return (
          <div key={name}>
            <label
              htmlFor={name}
              className="mb-1.5 block text-[15px] font-medium"
            >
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
      {/* Hidden from people. Spam bots fill it in and give themselves away. */}
      <div hidden>
        <label htmlFor="website">Leave this empty</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-solid w-full disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
