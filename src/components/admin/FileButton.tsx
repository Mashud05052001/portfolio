import { Upload } from "lucide-react";
import { toast } from "sonner";

const MAX_FILE_BYTES = 3 * 1024 * 1024;

export const IMAGE_TYPES = "image/png,image/jpeg,image/webp";

type TProps = {
  text: string;
  accept: string;
  isBusy?: boolean;
  onSelect: (file: File) => void;
};

export default function FileButton({ text, accept, isBusy, onSelect }: TProps) {
  return (
    <label className="secondary-action !h-11 cursor-pointer focus-within:border-audio">
      <Upload className="h-4 w-4" />
      {isBusy ? "Uploading…" : text}
      <input
        type="file"
        accept={accept}
        disabled={isBusy}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Lets the same file be chosen again after a problem.
          event.target.value = "";
          if (!file) return;
          if (file.size > MAX_FILE_BYTES) {
            toast.error("The file must be smaller than 3 MB");
            return;
          }
          onSelect(file);
        }}
      />
    </label>
  );
}
