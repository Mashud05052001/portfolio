import { ReactNode } from "react";
import BackLink from "./BackLink";
import Heading from "./Heading";
import HtmlDescription from "./HtmlDescription";

type TProps = {
  back: { href: string; text: string };
  title: string;
  lead: string;
  picture: ReactNode;
  html: string;
  /** Short facts, in the narrow column on large screens. */
  children: ReactNode;
};

/** The page of one project or one post. */
export default function ArticlePage({
  back,
  title,
  lead,
  picture,
  html,
  children,
}: TProps) {
  return (
    <article className="wrap grid gap-x-20 gap-y-8 py-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
      <div className="load-in">
        <BackLink {...back} />
      </div>
      <header>
        <Heading as="h1" text={title} />
        <p className="load-in mt-5 max-w-[60ch] text-pretty text-lg text-body">
          {lead}
        </p>
      </header>
      <div className="load-in self-start lg:sticky lg:top-24">{children}</div>
      <div className="min-w-0">
        <div className="load-in mb-10 aspect-[16/10] sm:mb-14">{picture}</div>
        <div className="max-w-[68ch]">
          <HtmlDescription description={html} />
        </div>
      </div>
    </article>
  );
}
