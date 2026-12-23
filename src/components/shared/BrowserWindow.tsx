import Image from "next/image";

type TProps = {
  /** The website in the picture. Its address is shown at the top. */
  url: string;
  image: string;
  alt?: string;
  sizes: string;
  priority?: boolean;
};

const getAddress = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** A screenshot in a small browser window. */
export default function BrowserWindow({
  url,
  image,
  alt = "",
  sizes,
  priority,
}: TProps) {
  return (
    <div className="window">
      <div
        aria-hidden
        className="flex h-[30px] flex-none items-center gap-1.5 border-b border-line px-3"
      >
        {[1, 2, 3].map((dot) => (
          <span key={dot} className="h-2 w-2 flex-none rounded-full bg-faint" />
        ))}
        <span className="ml-2.5 truncate font-mono text-[11px] text-muted">
          {getAddress(url)}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="zoom object-cover object-left-top"
        />
      </div>
    </div>
  );
}
