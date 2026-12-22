"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import clsx from "clsx";
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Undo2,
} from "lucide-react";
import { KeyboardEvent, useEffect, useState } from "react";

type TProps = {
  id: string;
  className: string;
  label: string;
  value: string;
  onChange: (html: string) => void;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
};

export default function RichTextField({
  id,
  className,
  label,
  value,
  onChange,
  "aria-invalid": isInvalid,
  "aria-describedby": describedBy,
}: TProps) {
  /** The address being typed, or null while the link box is closed. */
  const [link, setLink] = useState<string | null>(null);

  const attributes = {
    id,
    role: "textbox",
    "aria-multiline": "true",
    "aria-label": label,
    "aria-invalid": String(isInvalid),
    "aria-describedby": describedBy ?? "",
    class:
      "article-content min-h-64 max-h-[70vh] overflow-y-auto p-4 outline-none",
  };
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
    ],
    content: value,
    immediatelyRender: false,
    editorProps: { attributes },
    onUpdate: ({ editor: current }) =>
      onChange(current.isEmpty ? "" : current.getHTML()),
  });

  useEffect(() => {
    editor?.setOptions({ editorProps: { attributes } });
  }, [editor, isInvalid, describedBy]);

  const active = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current?.isActive("bold"),
      italic: current?.isActive("italic"),
      h2: current?.isActive("heading", { level: 2 }),
      h3: current?.isActive("heading", { level: 3 }),
      bulletList: current?.isActive("bulletList"),
      orderedList: current?.isActive("orderedList"),
      blockquote: current?.isActive("blockquote"),
      codeBlock: current?.isActive("codeBlock"),
      link: current?.isActive("link"),
      canUndo: current?.can().undo(),
      canRedo: current?.can().redo(),
    }),
  });

  if (!editor || !active) return <div className="field h-64" />;

  const run = () => editor.chain().focus();
  const tools = [
    {
      label: "Heading",
      icon: Heading2,
      isActive: active.h2,
      onClick: () => run().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Small heading",
      icon: Heading3,
      isActive: active.h3,
      onClick: () => run().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "Bold",
      icon: Bold,
      isActive: active.bold,
      onClick: () => run().toggleBold().run(),
    },
    {
      label: "Italic",
      icon: Italic,
      isActive: active.italic,
      onClick: () => run().toggleItalic().run(),
    },
    {
      label: "Bullet list",
      icon: List,
      isActive: active.bulletList,
      onClick: () => run().toggleBulletList().run(),
    },
    {
      label: "Numbered list",
      icon: ListOrdered,
      isActive: active.orderedList,
      onClick: () => run().toggleOrderedList().run(),
    },
    {
      label: "Quote",
      icon: Quote,
      isActive: active.blockquote,
      onClick: () => run().toggleBlockquote().run(),
    },
    {
      label: "Code",
      icon: Code,
      isActive: active.codeBlock,
      onClick: () => run().toggleCodeBlock().run(),
    },
    {
      label: "Link",
      icon: LinkIcon,
      isActive: active.link,
      onClick: () =>
        setLink(
          link === null ? (editor.getAttributes("link").href ?? "") : null,
        ),
    },
  ];

  const saveLink = () => {
    const href = link?.trim() ?? "";
    if (!href) {
      run().extendMarkRange("link").unsetLink().run();
    } else {
      // "example.com" alone would point to a page of this website.
      const url = /^(https?:|mailto:|tel:|\/|#)/.test(href)
        ? href
        : `https://${href}`;
      const { empty } = editor.state.selection;

      if (empty && !active.link) {
        run()
          .insertContent({
            type: "text",
            text: url,
            marks: [{ type: "link", attrs: { href: url } }],
          })
          .run();
      } else {
        run().extendMarkRange("link").setLink({ href: url }).run();
      }
    }
    setLink(null);
  };

  const onLinkKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") setLink(null);
    if (event.key !== "Enter") return;
    // Enter must not save the whole form.
    event.preventDefault();
    saveLink();
  };

  return (
    <div
      className={clsx(
        className,
        "!p-0 focus-within:border-audio",
        isInvalid && "!border-danger",
      )}
    >
      <div
        role="toolbar"
        aria-label={`${label} formatting`}
        className="flex flex-wrap border-b border-line p-1"
      >
        {tools.map(({ label: name, icon: Icon, isActive, onClick }) => (
          <button
            key={name}
            type="button"
            title={name}
            aria-label={name}
            aria-pressed={Boolean(isActive)}
            className={clsx(
              "icon-link !h-10 !w-10",
              isActive && "!text-visual",
            )}
            onClick={onClick}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
        <button
          type="button"
          title="Undo"
          aria-label="Undo"
          disabled={!active.canUndo}
          className="icon-link !h-10 !w-10 disabled:opacity-30"
          onClick={() => run().undo().run()}
        >
          <Undo2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Redo"
          aria-label="Redo"
          disabled={!active.canRedo}
          className="icon-link !h-10 !w-10 disabled:opacity-30"
          onClick={() => run().redo().run()}
        >
          <Redo2 className="h-4 w-4" />
        </button>
      </div>
      {link !== null && (
        <div className="flex gap-2 border-b border-line p-2">
          <input
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            type="url"
            aria-label="Link address"
            placeholder="https://"
            className="field !py-2"
            value={link}
            onChange={(event) => setLink(event.target.value)}
            onKeyDown={onLinkKeyDown}
          />
          <button
            type="button"
            className="secondary-action !h-11 !px-4"
            onClick={saveLink}
          >
            {link.trim() || !active.link ? "Add link" : "Remove link"}
          </button>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
