import { FormEvent, useState } from "react";
import { getErrorMessage } from "./admin-api";

/** Sends a small form and keeps track of its error and waiting time. */
export const useSubmit = (send: (form: FormData) => Promise<void>) => {
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setIsBusy(true);
    setError("");
    try {
      await send(form);
    } catch (failure) {
      setError(getErrorMessage(failure));
    } finally {
      setIsBusy(false);
    }
  };

  return { error, isBusy, onSubmit };
};
