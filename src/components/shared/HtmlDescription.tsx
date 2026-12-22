import sanitizeHtml from "sanitize-html";

/** Shows HTML written in the dashboard, without anything unsafe in it. */
export default function HtmlDescription({
  description,
}: {
  description: string;
}) {
  const html = sanitizeHtml(description, {
    allowedAttributes: { a: ["href", "target", "rel"], pre: ["tabindex"] },
    transformTags: {
      a: (tagName, { href = "" }) => ({
        tagName,
        attribs: {
          href,
          ...(/^https?:/.test(href) && { target: "_blank", rel: "noreferrer" }),
        },
      }),
      // Long code scrolls sideways, so the keyboard has to reach it.
      pre: sanitizeHtml.simpleTransform("pre", { tabindex: "0" }),
    },
  });

  return (
    <div
      className="article-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
