"use client";

import { FieldValues, SubmitHandler } from "react-hook-form";
import MotionElement from "../../motionDiv/MotionElement";
import PForm from "../../form/PForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactMeEmailSchema } from "@/src/schema/contact-email.schema";
import PInput from "../../form/PInput";
import PTextarea from "../../form/PTextArea";
import { BiMailSend } from "react-icons/bi";
import { toast } from "sonner";
import { useState } from "react";
import PButton from "../../form/PButton";
import { siteConfig } from "@/src/config/site";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    setLoading(true);

    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );

    window.location.href = `mailto:${siteConfig.links.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email app");
    setLoading(false);
  };
  return (
    <div className="surface-card mx-auto mt-10 max-w-2xl px-5 py-7 sm:px-8">
      <MotionElement
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h1 className="mb-5 text-left text-xl font-semibold text-slate-900 dark:text-white">
          Send Me Email
        </h1>
        <PForm
          onSubmit={onSubmit}
          resolver={zodResolver(contactMeEmailSchema)}
          className="grid sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-6"
        >
          <PInput
            name="name"
            label="Name"
            type="text"
            size="lg"
            variant="bordered"
            className="text-slate-800 dark:text-white"
          />
          <PInput
            name="email"
            label="Email"
            type="email"
            size="lg"
            variant="bordered"
            className="text-slate-800 dark:text-white"
          />
          <div className="sm:col-span-2">
            <PTextarea
              name="message"
              label="Enter Your Message"
              size="lg"
              variant="bordered"
              rows={5}
              className="text-slate-800 dark:text-white"
            />
          </div>
          <PButton
            isLoading={loading}
            className="mt-4 w-full bg-blue-600 py-2 text-white duration-100 hover:bg-blue-700 sm:col-span-2 sm:w-fit"
            buttonText={
              <>
                <span>Send Email</span>
                <BiMailSend size={24} />
              </>
            }
          />
        </PForm>
      </MotionElement>
    </div>
  );
}
