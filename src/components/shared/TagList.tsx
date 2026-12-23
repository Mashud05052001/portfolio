import clsx from "clsx";

type TProps = { tags: string[]; className?: string };

export default function TagList({ tags, className }: TProps) {
  return (
    <ul
      aria-label="Technologies"
      className={clsx("flex flex-wrap gap-1.5", className)}
    >
      {tags.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  );
}
