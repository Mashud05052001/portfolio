"use client";
import DOMPurify from "dompurify";
import { useEffect, useState } from "react";

type TProps = { description: string };

const HtmlDescription = ({ description }: TProps) => {
  const [sanitizedHtml, setSanitizedHtml] = useState("");

  // DOMPurify needs a browser DOM, so it can't run during server rendering.
  useEffect(() => {
    setSanitizedHtml(DOMPurify.sanitize(description ?? ""));
  }, [description]);

  return (
    <div className="article-content dark:text-gray-300">
      <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
    </div>
  );
};

export default HtmlDescription;
