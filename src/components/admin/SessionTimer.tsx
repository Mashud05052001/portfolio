import clsx from "clsx";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const WARNING_MINUTES = 5;

const getMinutesLeft = (endsAt: number) =>
  Math.ceil((endsAt - Date.now()) / 60000);

type TProps = { endsAt: number; onEnd: () => void };

/** Shows how long the login still lasts, and ends it on time. */
export default function SessionTimer({ endsAt, onEnd }: TProps) {
  const [minutes, setMinutes] = useState(() => getMinutesLeft(endsAt));
  const isEnding = minutes <= WARNING_MINUTES;

  useEffect(() => {
    const update = () => {
      const left = getMinutesLeft(endsAt);
      if (left > 0) setMinutes(left);
      else onEnd();
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [endsAt, onEnd]);

  useEffect(() => {
    if (isEnding) {
      toast.warning("Your login ends in a few minutes. Save your work.");
    }
  }, [isEnding]);

  return (
    <p
      title="Time until you have to log in again"
      className={clsx("px-2 text-sm", isEnding ? "text-danger" : "text-muted")}
    >
      {minutes} min left
    </p>
  );
}
