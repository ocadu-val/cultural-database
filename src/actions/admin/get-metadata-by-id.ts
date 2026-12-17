"use server";

import { db } from "@/server/db";
import {
  metadataTable,
  metadataToThemeTable,
  indigenousCommunityToMetadataTable,
  domainToMetadataTable,
  transversalToMetadataTable,
  relatedToMetadataTable,
  locationToMetadataTable,
  languageToMetadataTable,
  dataFormatToMetadataTable,
  dataTypeToMetadataTable,
} from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export async function getMetadataById(id: number) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    // Get the main metadata record
    const [metadata] = await db.select().from(metadataTable).where(eq(metadataTable.id, id)).limit(1);

    if (!metadata) {
      throw new Error("Metadata entry not found");
    }

    // Get all relationships
    const [themes, indigenousCommunities, culturalDomains, transversalDomains, relatedDomains, locations, languages, dataFormats, dataTypes] = await Promise.all([
      db.select({ id: metadataToThemeTable.themeId }).from(metadataToThemeTable).where(eq(metadataToThemeTable.metadataId, id)),
      db
        .select({ id: indigenousCommunityToMetadataTable.indigenousCommunityId })
        .from(indigenousCommunityToMetadataTable)
        .where(eq(indigenousCommunityToMetadataTable.metadataId, id)),
      db.select({ id: domainToMetadataTable.domainId }).from(domainToMetadataTable).where(eq(domainToMetadataTable.metadataId, id)),
      db.select({ id: transversalToMetadataTable.domainId }).from(transversalToMetadataTable).where(eq(transversalToMetadataTable.metadataId, id)),
      db.select({ id: relatedToMetadataTable.domainId }).from(relatedToMetadataTable).where(eq(relatedToMetadataTable.metadataId, id)),
      db.select({ id: locationToMetadataTable.locationId }).from(locationToMetadataTable).where(eq(locationToMetadataTable.metadataId, id)),
      db.select({ id: languageToMetadataTable.languageId }).from(languageToMetadataTable).where(eq(languageToMetadataTable.metadataId, id)),
      db.select({ id: dataFormatToMetadataTable.dataFormatId }).from(dataFormatToMetadataTable).where(eq(dataFormatToMetadataTable.metadataId, id)),
      db.select({ id: dataTypeToMetadataTable.dataTypeId }).from(dataTypeToMetadataTable).where(eq(dataTypeToMetadataTable.metadataId, id)),
    ]);

    return {
      ...metadata,
      themes: themes.map((t) => t.id),
      indigenousCommunities: indigenousCommunities.map((c) => c.id),
      culturalDomains: culturalDomains.map((d) => d.id),
      transversalDomains: transversalDomains.map((d) => d.id),
      relatedDomains: relatedDomains.map((d) => d.id),
      locations: locations.map((l) => l.id),
      languages: languages.map((l) => l.id),
      dataFormats: dataFormats.map((df) => df.id),
      dataTypes: dataTypes.map((dt) => dt.id),
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    throw new Error("Failed to fetch metadata entry");
  }
}
