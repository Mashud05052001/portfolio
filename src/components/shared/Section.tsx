import { ReactNode } from "react";
import Reveal from "../animation/Reveal";

type TProps = {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
};

export default function Section({ id, title, lead, children }: TProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="section-container py-16 sm:py-24"
    >
      <Reveal className="mb-10 sm:mb-14">
        <h2
          id={`${id}-title`}
          className="font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {title}
        </h2>
        {lead && (
          <p className="mt-4 max-w-2xl text-balance text-lg leading-8 text-muted">{lead}</p>
        )}
      </Reveal>
      {children}
    </section>
  );
}
