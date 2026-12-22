import { ApiError, getErrorMessage } from "@/src/lib/admin-api";
import { FormEvent, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

/** Asks before the page is left while something is not saved. */
export const useUnsavedWarning = (isDirty: boolean) => {
  useEffect(() => {
    if (!isDirty) return;

    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    // Links inside the dashboard don't reload the page, so they need their own.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      if (!link || link.getAttribute("target") === "_blank") return;
      if (window.confirm("Leave without saving your changes?")) return;
      event.preventDefault();
      event.stopPropagation();
    };

    window.addEventListener("beforeunload", onBeforeUnload);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      window.removeEventListener("click", onClick, true);
    };
  }, [isDirty]);
};

/** The values of a form, whether they changed, and what the server rejected. */
export const useAdminForm = <T>(initialValues: T) => {
  const [values, setValues] = useState(initialValues);
  const [savedValues, setSavedValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const isDirty = JSON.stringify(values) !== JSON.stringify(savedValues);

  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [errors]);

  const submit =
    (save: (values: T) => Promise<void>) => async (event: FormEvent) => {
      event.preventDefault();
      if (isSaving) return;

      setIsSaving(true);
      try {
        await save(values);
        setErrors({});
        setSavedValues(values);
      } catch (error) {
        const sources =
          error instanceof ApiError
            ? error.errorSources.filter(({ path }) => path)
            : [];
        setErrors(
          Object.fromEntries(
            sources.map(({ path, message }) => [path, message]),
          ),
        );
        toast.error(
          sources.length
            ? "Not saved. Check the marked fields."
            : getErrorMessage(error),
        );
      } finally {
        setIsSaving(false);
      }
    };

  return { formRef, values, setValues, errors, isDirty, isSaving, submit };
};
