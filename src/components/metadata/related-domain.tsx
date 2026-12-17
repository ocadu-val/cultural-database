import { db } from "@/server/db";
import { eq } from "drizzle-orm";
import { domainTable, relatedToMetadataTable } from "@/server/db/schema";
import { List } from "./list";
import { Field } from "../content/field";

export default async function RelatedDomain({ id }: { id?: number }) {
  if (!id) {
    return null;
  }

  const relatedDomains = await db
    .select({
      name: domainTable.name,
      id: domainTable.id,
    })
    .from(domainTable)
    .leftJoin(relatedToMetadataTable, eq(domainTable.id, relatedToMetadataTable.domainId))
    .where(eq(relatedToMetadataTable.metadataId, id));

  return (
    <Field label="Related categories">
      <List entries={relatedDomains} />
    </Field>
  );
}
