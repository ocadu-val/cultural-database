import { db } from "@/server/db";
import {
  metadataTable,
  dataFormatToMetadataTable,
  dataFormatTable,
  dataTypeToMetadataTable,
  dataTypeTable,
  languageToMetadataTable,
  languageTable,
  locationToMetadataTable,
  locationTable,
  metadataToThemeTable,
  themeTable,
  domainToMetadataTable,
  transversalToMetadataTable,
  relatedToMetadataTable,
  domainTable,
  entityTable,
  orgTypeTable,
} from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { datasetsIndex } from "@/server/db/search";
import { Dataset } from "@/lib/types/dataset";

export async function buildMetadataDoc(id: number): Promise<Dataset | null> {
  const [meta] = await db.select().from(metadataTable).where(eq(metadataTable.id, id));

  if (!meta) return null;

  const [formats, types, langs, locations, themes, culturalDomains, transversalDomains, relatedDomains] = await Promise.all([
    db
      .select({
        id: dataFormatTable.id,
        slug: dataFormatTable.slug,
        name: dataFormatTable.name,
      })
      .from(dataFormatToMetadataTable)
      .innerJoin(dataFormatTable, eq(dataFormatToMetadataTable.dataFormatId, dataFormatTable.id))
      .where(eq(dataFormatToMetadataTable.metadataId, id)),

    db
      .select({
        id: dataTypeTable.id,
        slug: dataTypeTable.slug,
        name: dataTypeTable.name,
      })
      .from(dataTypeToMetadataTable)
      .innerJoin(dataTypeTable, eq(dataTypeToMetadataTable.dataTypeId, dataTypeTable.id))
      .where(eq(dataTypeToMetadataTable.metadataId, id)),

    db
      .select({
        id: languageTable.id,
        slug: languageTable.slug,
        name: languageTable.name,
      })
      .from(languageToMetadataTable)
      .innerJoin(languageTable, eq(languageToMetadataTable.languageId, languageTable.id))
      .where(eq(languageToMetadataTable.metadataId, id)),

    db
      .select({
        id: locationTable.id,
        slug: locationTable.slug,
        name: locationTable.name,
      })
      .from(locationToMetadataTable)
      .innerJoin(locationTable, eq(locationToMetadataTable.locationId, locationTable.id))
      .where(eq(locationToMetadataTable.metadataId, id)),

    db
      .select({
        id: themeTable.id,
        slug: themeTable.slug,
        name: themeTable.name,
      })
      .from(metadataToThemeTable)
      .innerJoin(themeTable, eq(metadataToThemeTable.themeId, themeTable.id))
      .where(eq(metadataToThemeTable.metadataId, id)),

    db
      .select({
        id: domainTable.id,
        slug: domainTable.slug,
        name: domainTable.name,
      })
      .from(domainToMetadataTable)
      .innerJoin(domainTable, eq(domainToMetadataTable.domainId, domainTable.id))
      .where(eq(domainToMetadataTable.metadataId, id)),

    db
      .select({
        id: domainTable.id,
        slug: domainTable.slug,
        name: domainTable.name,
      })
      .from(transversalToMetadataTable)
      .innerJoin(domainTable, eq(transversalToMetadataTable.domainId, domainTable.id))
      .where(eq(transversalToMetadataTable.metadataId, id)),

    db
      .select({
        id: domainTable.id,
        slug: domainTable.slug,
        name: domainTable.name,
      })
      .from(relatedToMetadataTable)
      .innerJoin(domainTable, eq(relatedToMetadataTable.domainId, domainTable.id))
      .where(eq(relatedToMetadataTable.metadataId, id)),
  ]);

  const [host, owner, org, sponsor] = await Promise.all([
    meta.hostId
      ? db
          .select({
            id: entityTable.id,
            slug: entityTable.slug,
            name: entityTable.name,
          })
          .from(entityTable)
          .where(eq(entityTable.id, meta.hostId))
          .then((r) => r[0])
      : null,
    meta.ownerId
      ? db
          .select({
            id: entityTable.id,
            slug: entityTable.slug,
            name: entityTable.name,
            orgType: orgTypeTable.name,
            orgTypeSlug: orgTypeTable.slug,
          })
          .from(entityTable)
          .innerJoin(orgTypeTable, eq(entityTable.orgType, orgTypeTable.id))
          .where(eq(entityTable.id, meta.ownerId))
          .then((r) => r[0])
      : null,
    meta.adminId // here “org” is stored in metadata.adminId
      ? db
          .select({
            id: entityTable.id,
            slug: entityTable.slug,
            name: entityTable.name,
          })
          .from(entityTable)
          .where(eq(entityTable.id, meta.adminId))
          .then((r) => r[0])
      : null,
    meta.sponsorId
      ? db
          .select({
            id: entityTable.id,
            slug: entityTable.slug,
            name: entityTable.name,
          })
          .from(entityTable)
          .where(eq(entityTable.id, meta.sponsorId))
          .then((r) => r[0])
      : null,
  ]);

  // 3️⃣ Build flattened structure
  return {
    // id: meta.id,
    slug: meta.slug,
    name: meta.name,
    host: host?.name,
    hostId: host?.slug,
    owner: owner?.name,
    ownerId: owner?.slug,
    orgType: owner?.orgType,
    orgTypeSlug: owner?.orgTypeSlug,
    org: org?.name,
    orgId: org?.slug,
    sponsor: sponsor?.name,
    sponsorId: sponsor?.slug,
    url: meta.url,
    provinceCode: meta.provinceCode,
    description: meta.description,
    validFrom: meta.validFrom,
    validTo: meta.validTo,
    accessType: meta.accessType,
    license: meta.license,
    // limits_of_use: meta.usageLimit,
    individualizedData: meta.individualizedData,
    identifiableIndividuals: meta.identifiableIndividuals,
    indigenousData: meta.indigenousData,
    indigenousCommunityPermission: meta.indigenousCommunityPermission,

    // Many-to-many expansions
    dataFormats: formats.map((f) => f.name),
    dataFormatIds: formats.map((f) => f.slug),

    dataTypes: types.map((t) => t.name),
    dataTypeIds: types.map((t) => t.slug),

    languages: langs.map((l) => l.name),
    languageIds: langs.map((l) => l.slug),

    locations: locations.map((l) => l.name),
    locationIds: locations.map((l) => l.slug),

    themes: themes.map((t) => t.name),
    themeIds: themes.map((t) => t.slug),

    culturalDomains: culturalDomains.map((d) => d.name),
    culturalDomainIds: culturalDomains.map((d) => d.slug),

    transversalDomains: transversalDomains.map((d) => d.name),
    transversalDomainIds: transversalDomains.map((d) => d.slug),

    relatedDomains: relatedDomains.map((d) => d.name),
    relatedDomainIds: relatedDomains.map((d) => d.slug),

    datasetCreatedAt: meta.datasetCreatedAt?.toISOString() ?? null,
    datasetUpdatedAt: meta.datasetUpdatedAt?.toISOString() ?? null,
  };
}

async function main() {
  let count = 0;
  const entries = await db.select({ id: metadataTable.id }).from(metadataTable);
  for (const entry of entries) {
    const doc = await buildMetadataDoc(entry.id);
    if (doc) {
      await datasetsIndex.addDocuments([doc]);
      count += 1;
    }
  }
  console.log(`Total documents: ${entries.length}`);
  console.log(`Indexed: ${count}`);
}

main()
  .then(() => console.log("done"))
  .catch((e) => console.error(e))
  .finally(() => {
    console.log("completed execution");
    process.exit();
  });
