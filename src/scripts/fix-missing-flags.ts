import { metadataTable } from "@/server/db/schema";
import { db } from "./db";
import data from "./pre_parse.json";
import { eq } from "drizzle-orm";

async function main() {
  for (const entry of data) {
    await db
      .update(metadataTable)
      .set({
        indigenousData: entry.indigenous_data,
        individualizedData: entry.individualized_data,
        identifiableIndividuals: entry.identifiable_individuals,
        indigenousCommunityPermission: entry.indigenous_community_permission,
      })
      .where(eq(metadataTable.slug, entry.slug));
    console.log(`Updated ${entry.slug}`);
  }
}

main()
  .then(() => console.log("done!"))
  .finally(() => console.log("finished"));
