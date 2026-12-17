import data from "./pre_parse.json";
import { saveInDb } from "./utils";

const lastRecordId = "RbBrZYYyao9o";
const index = data.findIndex((d) => d.slug === lastRecordId);
const toProcess = data.slice(index);

async function generateLocalDb() {
  for (const entry of toProcess) {
    console.log("pushing entry:", `[${entry.slug}]`);
    await saveInDb(entry);
    console.log("entry saved:", entry.slug);
  }
}

generateLocalDb()
  .then(() => console.log("done!"))
  .finally(() => console.log("finished"));
