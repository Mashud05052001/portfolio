// Saves the current content of the API as the backup that the website uses
// when it is built while the API is down. Run it with: pnpm backup
import { writeFile } from "node:fs/promises";

const FILE = "src/data/backup.json";
// These change with every save and are never shown.
const HIDDEN_FIELDS = ["createdAt", "updatedAt"];

const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/content`);
if (!response.ok) throw new Error(`The API responded ${response.status}`);

const { data } = await response.json();
if (!data.profile) throw new Error("The database has no content yet");

const json = JSON.stringify(
  data,
  (key, value) => (HIDDEN_FIELDS.includes(key) ? undefined : value),
  2
);
await writeFile(FILE, `${json}\n`);
console.log(`Saved ${FILE}`);
