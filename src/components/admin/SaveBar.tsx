type TProps = {
  text: string;
  isDirty: boolean;
  isSaving: boolean;
};

/** Stays at the bottom of the screen, so saving never needs scrolling. */
export default function SaveBar({ text, isDirty, isSaving }: TProps) {
  return (
    <div className="sticky bottom-0 z-10 wide -mx-1 mt-2 flex items-center gap-3 border-t border-line bg-bg px-1 py-2.5">
      <button
        type="submit"
        className="primary-action disabled:opacity-60"
        disabled={!isDirty || isSaving}
      >
        {isSaving ? "Saving…" : text}
      </button>
      <p className="text-sm text-muted" aria-live="polite">
        {isDirty && !isSaving && "You have unsaved changes."}
      </p>
    </div>
  );
}
