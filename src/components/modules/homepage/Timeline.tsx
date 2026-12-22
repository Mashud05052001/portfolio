import { ReactNode } from "react";
import Reveal from "../../animation/Reveal";
import TimelineLine from "../../animation/TimelineLine";

type TProps = {
  items: {
    id: string;
    period: string;
    title: string;
    place: string;
    /** Whatever comes under the place. */
    children: ReactNode;
  }[];
};

export default function Timeline({ items }: TProps) {
  return (
    <div className="relative">
      <TimelineLine />
      <ul className="space-y-14 pl-8 sm:pl-12">
        {items.map(({ id, period, title, place, children }) => (
          <li key={id}>
            <Reveal className="grid gap-x-10 gap-y-2 md:grid-cols-[9rem_minmax(0,1fr)]">
              <p className="font-display text-xl font-semibold text-visual">
                {period}
              </p>
              <div>
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-2 text-lg">{place}</p>
                {children}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
