import { skillIcons } from "@/src/config/skill-icons";
import { api, getErrorMessage } from "@/src/lib/admin-api";
import Image from "next/image";
import { ComponentProps, useState } from "react";
import { toast } from "sonner";
import FileButton, { IMAGE_TYPES } from "./FileButton";

type TProps = Omit<ComponentProps<"select">, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
};

/** One of the website's own icons, or an uploaded image. */
export default function IconField({ value, onChange, ...props }: TProps) {
  const [isUploading, setIsUploading] = useState(false);
  const isOwnImage = value.startsWith("http");

  const upload = async (file: File) => {
    const form = new FormData();
    form.append("file", file);

    setIsUploading(true);
    try {
      onChange(await api<string>("POST", "image", form));
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-white">
        {value && (
          <Image
            src={value}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7"
          />
        )}
      </span>
      <div className="min-w-40 flex-1">
        <select
          {...props}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">No icon</option>
          {isOwnImage && <option value={value}>Uploaded image</option>}
          {skillIcons.map((name) => (
            <option key={name} value={`/icons/${name}.svg`}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <FileButton
        text="Upload"
        accept={IMAGE_TYPES}
        isBusy={isUploading}
        onSelect={upload}
      />
    </div>
  );
}
