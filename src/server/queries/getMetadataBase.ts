import { db } from "@/server/db";
import {
  metadataTable,
  entityTable,
  themeTable,
  locationTable,
  locationToMetadataTable,
  metadataToThemeTable,
  orgTypeTable,
  indigenousCommunityTable,
  indigenousCommunityToMetadataTable,
} from "@/server/db/schema";
import { aliasedTable, eq, sql } from "drizzle-orm";

const sponsorTable = aliasedTable(entityTable, "sponsor");
const ownerTable = aliasedTable(entityTable, "owner");

export async function getMetadataBase(slug: string) {
  const [entry] = await db
    .select({
      id: metadataTable.id,
      slug: metadataTable.slug,
      name: metadataTable.name,
      description: metadataTable.description,
      url: metadataTable.url,
      provinceCode: metadataTable.provinceCode,
      accessType: metadataTable.accessType,
      license: metadataTable.license,
      usageLimit: metadataTable.usageLimit,
      usageUrl: metadataTable.usageUrl,
      themes: sql<string[] | null>`array_agg(distinct ${themeTable.name}) filter (where ${themeTable.name} is not null)`,
      locations: sql<string[] | null>`array_agg(distinct ${locationTable.name}) filter (where ${locationTable.name} is not null)`,
      indigenousCommunities: sql<
        string[] | null
      >`array_agg(distinct ${indigenousCommunityTable.name}) filter (where ${indigenousCommunityTable.name} is not null)`,
      sponsor: sponsorTable.name,
      owner: ownerTable.name,
      orgType: orgTypeTable.name,
      admin: entityTable.name,
      validFrom: metadataTable.validFrom,
      validTo: metadataTable.validTo,
      indigenousData: metadataTable.indigenousData,
      individualizedData: metadataTable.individualizedData,
      identifiableIndividuals: metadataTable.identifiableIndividuals,
      createdAt: metadataTable.createdAt,
      updatedAt: metadataTable.updatedAt,
      datasetCreatedAt: metadataTable.datasetCreatedAt,
      datasetUpdatedAt: metadataTable.datasetUpdatedAt,
    })
    .from(metadataTable)
    .leftJoin(entityTable, eq(metadataTable.adminId, entityTable.id))
    .leftJoin(ownerTable, eq(metadataTable.ownerId, ownerTable.id))
    .leftJoin(orgTypeTable, eq(ownerTable.orgType, orgTypeTable.id))
    .leftJoin(metadataToThemeTable, eq(metadataToThemeTable.metadataId, metadataTable.id))
    .leftJoin(themeTable, eq(metadataToThemeTable.themeId, themeTable.id))
    .leftJoin(locationToMetadataTable, eq(metadataTable.id, locationToMetadataTable.metadataId))
    .leftJoin(locationTable, eq(locationToMetadataTable.locationId, locationTable.id))
    .leftJoin(indigenousCommunityToMetadataTable, eq(indigenousCommunityToMetadataTable.metadataId, metadataTable.id))
    .leftJoin(indigenousCommunityTable, eq(indigenousCommunityToMetadataTable.indigenousCommunityId, indigenousCommunityTable.id))
    .leftJoin(sponsorTable, eq(metadataTable.sponsorId, sponsorTable.id))
    .where(eq(metadataTable.slug, slug))
    .groupBy(metadataTable.id, orgTypeTable.id, sponsorTable.id, ownerTable.id, entityTable.id);

  return entry;
}
