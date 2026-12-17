import { eq, sql } from "drizzle-orm";
import { db } from "../db";
import { contactPointTable, contactUrlTable, metadataTable } from "../db/schema";

export const getContact = async (slug: string) => {
  const [result] = await db
    .select({
      name: contactPointTable.name,
      type: contactPointTable.type,
      email: contactPointTable.email,
      phone: contactPointTable.phone,
      url: sql<string[] | null>`array_agg(${contactUrlTable.url}) filter (where ${contactUrlTable.url} is not null)`,
    })
    .from(metadataTable)
    .leftJoin(contactPointTable, eq(contactPointTable.id, metadataTable.contactId))
    .leftJoin(contactUrlTable, eq(contactUrlTable.contactId, contactPointTable.id))
    .where(eq(metadataTable.slug, slug))
    .groupBy(contactPointTable.id, metadataTable.id);

  return result;
};
