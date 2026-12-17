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
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { generateId } from "@/lib/id";

export interface CreateMetadataData {
  slug?: string;
  name: string;
  description: string;
  url: string;
  provinceCode: string;
  accessType: string;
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

export async function createMetadata(data: CreateMetadataData) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    // Generate slug if not provided
    const slug = data.slug?.trim() || generateId();

    await db.transaction(async (tx) => {
      // Insert main metadata record
      const [metadata] = await tx
        .insert(metadataTable)
        .values({
          slug,
          name: data.name.trim(),
          description: data.description.trim(),
          url: data.url.trim(),
          provinceCode: data.provinceCode.trim(),
          accessType: data.accessType.trim(),
          license: data.license?.trim() || null,
          usageUrl: data.usageUrl?.trim() || null,
          usageLimit: data.usageLimit?.trim() || null,
          validFrom: data.validFrom || null,
          validTo: data.validTo || null,
          contactId: data.contactId || null,
          adminId: data.adminId || null,
          ownerId: data.ownerId || null,
          hostId: data.hostId || null,
          sponsorId: data.sponsorId || null,
          individualizedData: data.individualizedData ?? null,
          identifiableIndividuals: data.identifiableIndividuals ?? null,
          indigenousData: data.indigenousData ?? null,
          indigenousCommunityPermission: data.indigenousCommunityPermission ?? null,
          datasetCreatedAt: data.datasetCreatedAt ? new Date(data.datasetCreatedAt) : null,
          datasetUpdatedAt: data.datasetUpdatedAt ? new Date(data.datasetUpdatedAt) : null,
        })
        .returning();

      const metadataId = metadata.id;

      // Insert many-to-many relationships
      if (data.themes && data.themes.length > 0) {
        await tx.insert(metadataToThemeTable).values(data.themes.map((themeId) => ({ metadataId, themeId })));
      }

      if (data.indigenousCommunities && data.indigenousCommunities.length > 0) {
        await tx.insert(indigenousCommunityToMetadataTable).values(
          data.indigenousCommunities.map((indigenousCommunityId) => ({
            metadataId,
            indigenousCommunityId,
          })),
        );
      }

      if (data.culturalDomains && data.culturalDomains.length > 0) {
        await tx.insert(domainToMetadataTable).values(data.culturalDomains.map((domainId) => ({ metadataId, domainId })));
      }

      if (data.transversalDomains && data.transversalDomains.length > 0) {
        await tx.insert(transversalToMetadataTable).values(data.transversalDomains.map((domainId) => ({ metadataId, domainId })));
      }

      if (data.relatedDomains && data.relatedDomains.length > 0) {
        await tx.insert(relatedToMetadataTable).values(data.relatedDomains.map((domainId) => ({ metadataId, domainId })));
      }

      if (data.locations && data.locations.length > 0) {
        await tx.insert(locationToMetadataTable).values(data.locations.map((locationId) => ({ metadataId, locationId })));
      }

      if (data.languages && data.languages.length > 0) {
        await tx.insert(languageToMetadataTable).values(data.languages.map((languageId) => ({ metadataId, languageId })));
      }

      if (data.dataTypes && data.dataTypes.length > 0) {
        await tx.insert(dataTypeToMetadataTable).values(data.dataTypes.map((dataTypeId) => ({ metadataId, dataTypeId })));
      }

      if (data.dataFormats && data.dataFormats.length > 0) {
        await tx.insert(dataFormatToMetadataTable).values(data.dataFormats.map((dataFormatId) => ({ metadataId, dataFormatId })));
      }
    });

    revalidatePath("/admin/metadata");

    return { success: true };
  } catch (error) {
    console.error("Error creating metadata:", error);
    if (error instanceof Error) {
      if (error.message.includes("unique") || error.message.includes("duplicate")) {
        throw new Error("An entry with this slug or name already exists");
      }
    }
    throw new Error("Failed to create metadata");
  }
}
