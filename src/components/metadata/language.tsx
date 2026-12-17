import { db } from "@/server/db";
import { languageTable, languageToMetadataTable } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { List } from "./list";
import { Field } from "../content/field";

export default async function Language({ id }: { id?: number }) {
  if (!id) {
    return null;
  }

  const languages = await db
    .select({
      name: languageTable.name,
      id: languageTable.id,
    })
    .from(languageTable)
    .leftJoin(languageToMetadataTable, eq(languageTable.id, languageToMetadataTable.languageId))
    .where(eq(languageToMetadataTable.metadataId, id));

  return (
    <Field label="Languages">
      <List entries={languages} />
    </Field>
  );
}
