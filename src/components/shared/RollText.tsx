/** Text of a button or link that rolls up when the pointer is over it. */
export default function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span data-text={text}>{text}</span>
    </span>
  );
}
