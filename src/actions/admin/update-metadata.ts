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
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";

export interface UpdateMetadataData {
  name?: string;
  description?: string;
  url?: string;
  provinceCode?: string;
  accessType?: string;
  license?: string | null;
  usageUrl?: string | null;
  usageLimit?: string | null;
  validFrom?: number | null;
  validTo?: number | null;
  contactId?: number | null;
  adminId?: number | null;
  ownerId?: number | null;
  hostId?: number | null;
  sponsorId?: number | null;
  individualizedData?: boolean | null;
  identifiableIndividuals?: boolean | null;
  indigenousData?: boolean | null;
  indigenousCommunityPermission?: boolean | null;
  datasetCreatedAt?: Date | string | null;
  datasetUpdatedAt?: Date | string | null;
  themes?: number[];
  indigenousCommunities?: number[];
  culturalDomains?: number[];
  transversalDomains?: number[];
  relatedDomains?: number[];
  locations?: number[];
  languages?: number[];
  dataTypes?: number[];
  dataFormats?: number[];
}

export async function updateMetadata(id: number, data: UpdateMetadataData) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    await db.transaction(async (tx) => {
      // Update main metadata record
      const updateData: Partial<typeof metadataTable.$inferInsert> = {};

      if (data.name !== undefined) updateData.name = data.name.trim();
      if (data.description !== undefined) updateData.description = data.description.trim();
      if (data.url !== undefined) updateData.url = data.url.trim();
      if (data.provinceCode !== undefined) updateData.provinceCode = data.provinceCode.trim();
      if (data.accessType !== undefined) updateData.accessType = data.accessType.trim();
      if (data.license !== undefined) updateData.license = data.license?.trim() || null;
      if (data.usageUrl !== undefined) updateData.usageUrl = data.usageUrl?.trim() || null;
      if (data.usageLimit !== undefined) updateData.usageLimit = data.usageLimit?.trim() || null;
      if (data.validFrom !== undefined) updateData.validFrom = data.validFrom;
      if (data.validTo !== undefined) updateData.validTo = data.validTo;
      if (data.contactId !== undefined) updateData.contactId = data.contactId;
      if (data.adminId !== undefined) updateData.adminId = data.adminId;
      if (data.ownerId !== undefined) updateData.ownerId = data.ownerId;
      if (data.hostId !== undefined) updateData.hostId = data.hostId;
      if (data.sponsorId !== undefined) updateData.sponsorId = data.sponsorId;
      if (data.individualizedData !== undefined) updateData.individualizedData = data.individualizedData;
      if (data.identifiableIndividuals !== undefined) updateData.identifiableIndividuals = data.identifiableIndividuals;
      if (data.indigenousData !== undefined) updateData.indigenousData = data.indigenousData;
      if (data.indigenousCommunityPermission !== undefined) updateData.indigenousCommunityPermission = data.indigenousCommunityPermission;
      if (data.datasetCreatedAt !== undefined) updateData.datasetCreatedAt = data.datasetCreatedAt ? new Date(data.datasetCreatedAt) : null;
      if (data.datasetUpdatedAt !== undefined) updateData.datasetUpdatedAt = data.datasetUpdatedAt ? new Date(data.datasetUpdatedAt) : null;

      if (Object.keys(updateData).length > 0) {
        await tx.update(metadataTable).set(updateData).where(eq(metadataTable.id, id));
      }

      // Update many-to-many relationships
      if (data.themes !== undefined) {
        await tx.delete(metadataToThemeTable).where(eq(metadataToThemeTable.metadataId, id));
        if (data.themes.length > 0) {
          await tx.insert(metadataToThemeTable).values(data.themes.map((themeId) => ({ metadataId: id, themeId })));
        }
      }

      if (data.indigenousCommunities !== undefined) {
        await tx.delete(indigenousCommunityToMetadataTable).where(eq(indigenousCommunityToMetadataTable.metadataId, id));
        if (data.indigenousCommunities.length > 0) {
          await tx.insert(indigenousCommunityToMetadataTable).values(
            data.indigenousCommunities.map((indigenousCommunityId) => ({ metadataId: id, indigenousCommunityId })),
          );
        }
      }

      if (data.culturalDomains !== undefined) {
        await tx.delete(domainToMetadataTable).where(eq(domainToMetadataTable.metadataId, id));
        if (data.culturalDomains.length > 0) {
          await tx.insert(domainToMetadataTable).values(data.culturalDomains.map((domainId) => ({ metadataId: id, domainId })));
        }
      }

      if (data.transversalDomains !== undefined) {
        await tx.delete(transversalToMetadataTable).where(eq(transversalToMetadataTable.metadataId, id));
        if (data.transversalDomains.length > 0) {
          await tx.insert(transversalToMetadataTable).values(data.transversalDomains.map((domainId) => ({ metadataId: id, domainId })));
        }
      }

      if (data.relatedDomains !== undefined) {
        await tx.delete(relatedToMetadataTable).where(eq(relatedToMetadataTable.metadataId, id));
        if (data.relatedDomains.length > 0) {
          await tx.insert(relatedToMetadataTable).values(data.relatedDomains.map((domainId) => ({ metadataId: id, domainId })));
        }
      }

      if (data.locations !== undefined) {
        await tx.delete(locationToMetadataTable).where(eq(locationToMetadataTable.metadataId, id));
        if (data.locations.length > 0) {
          await tx.insert(locationToMetadataTable).values(data.locations.map((locationId) => ({ metadataId: id, locationId })));
        }
      }

      if (data.languages !== undefined) {
        await tx.delete(languageToMetadataTable).where(eq(languageToMetadataTable.metadataId, id));
        if (data.languages.length > 0) {
          await tx.insert(languageToMetadataTable).values(data.languages.map((languageId) => ({ metadataId: id, languageId })));
        }
      }

      if (data.dataTypes !== undefined) {
        await tx.delete(dataTypeToMetadataTable).where(eq(dataTypeToMetadataTable.metadataId, id));
        if (data.dataTypes.length > 0) {
          await tx.insert(dataTypeToMetadataTable).values(data.dataTypes.map((dataTypeId) => ({ metadataId: id, dataTypeId })));
        }
      }

      if (data.dataFormats !== undefined) {
        await tx.delete(dataFormatToMetadataTable).where(eq(dataFormatToMetadataTable.metadataId, id));
        if (data.dataFormats.length > 0) {
          await tx.insert(dataFormatToMetadataTable).values(data.dataFormats.map((dataFormatId) => ({ metadataId: id, dataFormatId })));
        }
      }
    });

    revalidatePath("/admin/metadata");

    return { success: true };
  } catch (error) {
    console.error("Error updating metadata:", error);
    if (error instanceof Error) {
      if (error.message.includes("unique") || error.message.includes("duplicate")) {
        throw new Error("An entry with this name already exists");
      }
    }
    throw new Error("Failed to update metadata");
  }
}
