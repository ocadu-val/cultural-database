"use server";

import { db } from "@/server/db";
import { metadataTable } from "@/server/db/schema";
import { inArray } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export async function getMetadataEntriesByIds(ids: number[]) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  if (ids.length === 0) {
    return [];
  }

  try {
    const entries = await db
      .select({
        id: metadataTable.id,
        slug: metadataTable.slug,
        name: metadataTable.name,
        description: metadataTable.description,
        url: metadataTable.url,
        provinceCode: metadataTable.provinceCode,
        accessType: metadataTable.accessType,
        license: metadataTable.license,
        usageUrl: metadataTable.usageUrl,
        usageLimit: metadataTable.usageLimit,
        validFrom: metadataTable.validFrom,
        validTo: metadataTable.validTo,
        contactId: metadataTable.contactId,
        adminId: metadataTable.adminId,
        ownerId: metadataTable.ownerId,
        hostId: metadataTable.hostId,
        sponsorId: metadataTable.sponsorId,
        individualizedData: metadataTable.individualizedData,
        identifiableIndividuals: metadataTable.identifiableIndividuals,
        indigenousData: metadataTable.indigenousData,
        indigenousCommunityPermission: metadataTable.indigenousCommunityPermission,
      })
      .from(metadataTable)
      .where(inArray(metadataTable.id, ids));

    return entries;
  } catch (error) {
    console.error("Error fetching metadata entries:", error);
    throw new Error("Failed to fetch metadata entries");
  }
}
