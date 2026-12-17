import { db } from "@/server/db";
import { eq } from "drizzle-orm";
import { domainTable, transversalToMetadataTable } from "@/server/db/schema";
import { List } from "./list";
import { Field } from "../content/field";

export default async function TransversalDomain({ id }: { id?: number }) {
  if (!id) {
    return null;
  }

  const transversalDomains = await db
    .select({
      name: domainTable.name,
      id: domainTable.id,
    })
    .from(domainTable)
    .leftJoin(transversalToMetadataTable, eq(domainTable.id, transversalToMetadataTable.domainId))
    .where(eq(transversalToMetadataTable.metadataId, id));

  return (
    <Field label="Transversal categories">
      <List entries={transversalDomains} />
    </Field>
  );
}
