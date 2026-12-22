import { ArrowDown, ArrowUp } from "lucide-react";

type TProps = {
  /** Read out by screen readers, such as "Move TuitionBD up". */
  name: string;
  index: number;
  count: number;
  onMove: (step: -1 | 1) => void;
};

export default function MoveButtons({ name, index, count, onMove }: TProps) {
  return (
    <>
      <button
        type="button"
        className="icon-link shrink-0 disabled:opacity-30"
        aria-label={`Move ${name} up`}
        disabled={index === 0}
        onClick={() => onMove(-1)}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
      <button
        type="button"
        className="icon-link shrink-0 disabled:opacity-30"
        aria-label={`Move ${name} down`}
        disabled={index === count - 1}
        onClick={() => onMove(1)}
      >
        <ArrowDown className="h-4 w-4" />
      </button>
    </>
  );
}
