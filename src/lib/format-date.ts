/** "23 Dec 2026, 14:05" in the reader's own time zone. */
export const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
