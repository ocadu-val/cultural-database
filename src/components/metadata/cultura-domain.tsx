import { db } from "@/server/db";
import { eq } from "drizzle-orm";
import { domainToMetadataTable, domainTable } from "@/server/db/schema";
import { List } from "./list";
import { Field } from "../content/field";

export default async function CulturalDomain({ id }: { id?: number }) {
  if (!id) {
    return null;
  }

  const culturalDomains = await db
    .select({
      name: domainTable.name,
      id: domainTable.id,
    })
    .from(domainTable)
    .leftJoin(domainToMetadataTable, eq(domainTable.id, domainToMetadataTable.domainId))
    .where(eq(domainToMetadataTable.metadataId, id));

  return (
    <Field label="Cultural categories">
      <List entries={culturalDomains} />
    </Field>
  );
}
