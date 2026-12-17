import { db } from "@/server/db";
import { dataTypeTable, dataTypeToMetadataTable } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { List } from "./list";
import { Field } from "../content/field";

export default async function DataType({ id }: { id?: number }) {
  if (!id) {
    return null;
  }

  const types = await db
    .select({
      name: dataTypeTable.name,
      id: dataTypeTable.id,
    })
    .from(dataTypeTable)
    .leftJoin(dataTypeToMetadataTable, eq(dataTypeTable.id, dataTypeToMetadataTable.dataTypeId))
    .where(eq(dataTypeToMetadataTable.metadataId, id));

  return (
    <Field label="Data types">
      <List entries={types} />
    </Field>
  );
}
