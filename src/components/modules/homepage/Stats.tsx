import { cssVars } from "@/src/lib/motion";
import { TSectionProps } from "@/src/types";
import CountUp from "../../animation/CountUp";

export default function Stats({ content }: TSectionProps) {
  const { stats } = content.profile;
  if (!stats.length) return null;

  return (
    <dl className="wrap grid gap-x-8 pb-16 pt-6 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] sm:pb-24 sm:pt-12">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          data-fx="rise"
          style={cssVars({ i: index })}
          className="flex flex-col-reverse justify-end gap-1.5 border-t border-line py-8"
        >
          <dt className="max-w-[32ch] text-balance text-[15px] text-muted">
            {stat.label}
          </dt>
          <dd className="text-[clamp(44px,5vw,64px)] font-semibold leading-none tracking-[-0.045em]">
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
