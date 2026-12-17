import { db } from "@/server/db";
import { metadataTable, entityTable, orgTypeTable } from "@/server/db/schema";
import { aliasedTable, eq } from "drizzle-orm";

const sponsorTable = aliasedTable(entityTable, "sponsor");
const ownerTable = aliasedTable(entityTable, "owner");
const hostTable = aliasedTable(entityTable, "host");

export const getOwnership = async (slug: string) => {
  const [result] = await db
    .select({
      owner: ownerTable.name,
      ownerSlug: ownerTable.slug,
      orgType: orgTypeTable.name,
      orgTypeId: orgTypeTable.slug,
      admin: entityTable.name,
      adminId: entityTable.slug,
      sponsor: sponsorTable.name,
      sponsorId: sponsorTable.slug,
      host: hostTable.name,
      hostId: hostTable.slug,
      indigenousCommunityPermission: metadataTable.indigenousCommunityPermission,
    })
    .from(metadataTable)
    .leftJoin(entityTable, eq(metadataTable.adminId, entityTable.id))
    .leftJoin(ownerTable, eq(metadataTable.ownerId, ownerTable.id))
    .leftJoin(sponsorTable, eq(metadataTable.sponsorId, sponsorTable.id))
    .leftJoin(hostTable, eq(metadataTable.hostId, hostTable.id))
    .leftJoin(orgTypeTable, eq(entityTable.orgType, orgTypeTable.id))
    .where(eq(metadataTable.slug, slug));

  return result;
};
