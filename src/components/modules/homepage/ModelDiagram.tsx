import { TResearch } from "@/src/types";
import clsx from "clsx";

const signals = {
  visual: { box: "border-visual/50", dot: "bg-visual", text: "text-visual" },
  audio: { box: "border-audio/50", dot: "bg-audio", text: "text-audio" },
};

/** The line after a box: downwards on phones, to the right on larger screens. */
function Connector({ dot, delay }: { dot: string; delay: number }) {
  const style = { animationDelay: `${delay}s` };

  return (
    <span aria-hidden>
      <span className="absolute left-1/2 top-full h-8 w-px bg-line md:hidden">
        <span
          style={style}
          className={clsx(
            "pulse-y absolute -left-[3px] h-[7px] w-[7px] rounded-full motion-reduce:hidden",
            dot,
          )}
        />
      </span>
      <span className="absolute left-full top-1/2 hidden h-px w-10 bg-line md:block">
        <span
          style={style}
          className={clsx(
            "pulse-x absolute -top-[3px] h-[7px] w-[7px] rounded-full motion-reduce:hidden",
            dot,
          )}
        />
      </span>
    </span>
  );
}

export default function ModelDiagram({
  pipeline,
}: {
  pipeline: NonNullable<TResearch["pipeline"]>;
}) {
  const box =
    "relative flex flex-col justify-center rounded-xl border bg-surface p-4 text-center";

  return (
    <div
      data-loops
      className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-flow-col md:grid-cols-[1fr_1.4fr_1.4fr_1.2fr] md:grid-rows-2 md:gap-x-10 md:gap-y-4"
    >
      {pipeline.streams.map(({ signal, input }, index) => (
        <div key={input} className={clsx(box, signals[signal].box)}>
          <p className={clsx("font-semibold", signals[signal].text)}>{input}</p>
          <Connector dot={signals[signal].dot} delay={index * 0.35} />
        </div>
      ))}
      {pipeline.streams.map(({ signal, encoder }, index) => (
        <div key={encoder} className={clsx(box, signals[signal].box)}>
          <p className="font-semibold">{encoder}</p>
          <p className="mt-1 text-sm text-muted">{pipeline.encoderNote}</p>
          <Connector dot={signals[signal].dot} delay={0.8 + index * 0.35} />
        </div>
      ))}
      <div
        className={clsx(
          box,
          "col-span-2 border-line md:col-span-1 md:row-span-2",
        )}
      >
        <p className="font-semibold">{pipeline.fusion}</p>
        <p className="mt-1 text-sm text-muted">{pipeline.fusionNote}</p>
        <Connector dot="bg-fg" delay={1.8} />
      </div>
      <div
        className={clsx(
          box,
          "col-span-2 !bg-fg text-bg md:col-span-1 md:row-span-2",
        )}
      >
        <p className="font-semibold">{pipeline.output}</p>
        <p className="mt-1 text-sm opacity-80">{pipeline.outputNote}</p>
      </div>
    </div>
  );
}
