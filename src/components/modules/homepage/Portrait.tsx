import Image, { StaticImageData } from "next/image";

export default function Portrait({
  src,
  alt,
}: {
  src: string | StaticImageData;
  alt: string;
}) {
  return (
    // The photo's white background takes on the panel colour.
    <div
      className="rise relative isolate aspect-[4/5] overflow-hidden rounded-3xl bg-[#dfe6f1]"
      style={{ "--delay": 350 } as React.CSSProperties}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 80vw"
        className="object-cover object-top mix-blend-multiply"
      />
    </div>
  );
}
