import Image from "next/image";

export default function Portrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="photo-box relative aspect-[4/5] w-full max-w-[19rem] justify-self-center max-lg:order-first lg:max-w-[25rem] lg:justify-self-end">
      <div aria-hidden className="photo-frame" />
      <div className="photo-card">
        {/* The photo's white background takes on the colour of the panel. */}
        <div className="photo-inner">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 400px, 304px"
            className="object-cover object-top mix-blend-multiply"
          />
        </div>
      </div>
    </div>
  );
}
