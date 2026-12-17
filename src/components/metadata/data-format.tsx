import { db } from "@/server/db";
import { dataFormatTable, dataFormatToMetadataTable } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { List } from "./list";
import { Field } from "../content/field";

export default async function DataFormat({ id }: { id?: number }) {
  if (!id) {
    return null;
  }

  const formats = await db
    .select({
      name: dataFormatTable.name,
      id: dataFormatTable.id,
    })
    .from(dataFormatTable)
    .leftJoin(dataFormatToMetadataTable, eq(dataFormatTable.id, dataFormatToMetadataTable.dataFormatId))
    .where(eq(dataFormatToMetadataTable.metadataId, id));

  return (
    <Field label="Data formats">
      <List entries={formats} />
    </Field>
  );
}
