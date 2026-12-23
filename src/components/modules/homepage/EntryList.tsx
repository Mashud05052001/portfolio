import { cssVars } from "@/src/lib/motion";
import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

type TProps = {
  items: {
    id: string;
    title: string;
    place: string;
    period: string;
    /** Always visible, such as a grade. */
    result?: string;
    /** Opens when the pointer or the keyboard is on the row. */
    details?: ReactNode;
  }[];
};

export default function EntryList({ items }: TProps) {
  return (
    <ul className="border-b border-line">
      {items.map(({ id, title, place, period, result, details }, index) => (
        <li key={id} data-fx="rise" style={cssVars({ i: index })}>
          <div
            className="entry"
            {...(details && {
              role: "group",
              "aria-label": title,
              tabIndex: 0,
            })}
          >
            <div className="grid grid-cols-[minmax(0,1fr)_16px] items-center gap-x-5 gap-y-1 py-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_9.6rem_16px]">
              <div className="entry-title">
                <h3 className="font-semibold">{title}</h3>
                {result && <p className="text-[15px] text-accent">{result}</p>}
              </div>
              <p className="text-body max-sm:col-start-1">{place}</p>
              <p className="font-mono text-[13px] text-muted max-sm:col-start-1">
                {period}
              </p>
              {details && (
                <ChevronDown
                  aria-hidden
                  className="entry-arrow h-4 w-4 max-sm:col-start-2 max-sm:row-start-1"
                />
              )}
            </div>
            {details && (
              <div className="entry-more">
                <div>
                  <div className="max-w-[62ch] whitespace-pre-line pb-5 text-[15px] leading-relaxed text-body">
                    {details}
                  </div>
                </div>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
