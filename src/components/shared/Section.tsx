import { ReactNode } from "react";

type TProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: TProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <div className="section-container">
        <div className="grid gap-8 border-t border-slate-200 py-14 dark:border-slate-800 sm:py-20 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
          <h2
            id={`${id}-title`}
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {title}
          </h2>
          <div className="reveal min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
