import { MouseEventHandler, ReactNode } from "react";

type TProps = {
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
  buttonText?: string | ReactNode;
  className?: string;
};

export default function CommonButton({
  onClick,
  buttonText = "Submit",
  className,
}: TProps) {
  return (
    <button
      className={`primary-action ${className}`}
      onClick={onClick}
    >
      {buttonText}
    </button>
  );
}
