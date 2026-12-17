"use server";

import { db } from "@/server/db";
import {
  entityTable,
  contactPointTable,
  contactUrlTable,
  metadataTable,
  themeTable,
  indigenousCommunityTable,
  domainTable,
  locationTable,
  languageTable,
  dataFormatTable,
  dataTypeTable,
  orgTypeTable,
  metadataToThemeTable,
  domainToMetadataTable,
  transversalToMetadataTable,
  relatedToMetadataTable,
  locationToMetadataTable,
  languageToMetadataTable,
  dataFormatToMetadataTable,
  dataTypeToMetadataTable,
  indigenousCommunityToMetadataTable,
} from "@/server/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";

export type MergeableTableName =
  | "entity"
  | "contactPoint"
  | "contactUrl"
  | "theme"
  | "indigenousCommunity"
  | "domain"
  | "location"
  | "language"
  | "dataFormat"
  | "dataType"
  | "orgType";

export async function mergeEntry(tableName: MergeableTableName, keeperId: number, duplicateId: number) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  if (keeperId === duplicateId) {
    throw new Error("Cannot merge an entry with itself");
  }

  try {
    if (tableName === "entity") {
      // Update all foreign key references in metadata table
      await db.update(metadataTable).set({ adminId: keeperId }).where(eq(metadataTable.adminId, duplicateId));

      await db.update(metadataTable).set({ ownerId: keeperId }).where(eq(metadataTable.ownerId, duplicateId));

      await db.update(metadataTable).set({ hostId: keeperId }).where(eq(metadataTable.hostId, duplicateId));

      await db.update(metadataTable).set({ sponsorId: keeperId }).where(eq(metadataTable.sponsorId, duplicateId));

      // Delete the duplicate entity
      await db.delete(entityTable).where(eq(entityTable.id, duplicateId));
    } else if (tableName === "contactPoint") {
      // Update contactId references in metadata table
      await db.update(metadataTable).set({ contactId: keeperId }).where(eq(metadataTable.contactId, duplicateId));

      // Update contactId references in contactUrl table
      await db.update(contactUrlTable).set({ contactId: keeperId }).where(eq(contactUrlTable.contactId, duplicateId));

      // Delete the duplicate contact point
      await db.delete(contactPointTable).where(eq(contactPointTable.id, duplicateId));
    } else if (tableName === "contactUrl") {
      // ContactUrl doesn't have any foreign key references pointing to it
      // Just delete the duplicate
      await db.delete(contactUrlTable).where(eq(contactUrlTable.id, duplicateId));
    } else if (tableName === "theme") {
      // Update theme references in metadata_to_theme junction table
      // First, find all metadata entries that reference the duplicate theme
      const duplicateRefs = await db.select().from(metadataToThemeTable).where(eq(metadataToThemeTable.themeId, duplicateId));

      for (const ref of duplicateRefs) {
        // Check if keeper already has this metadata reference
        const existingRef = await db
          .select()
          .from(metadataToThemeTable)
          .where(and(eq(metadataToThemeTable.metadataId, ref.metadataId), eq(metadataToThemeTable.themeId, keeperId)))
          .limit(1);

        if (existingRef.length === 0) {
          // Update to keeper if no conflict
          await db
            .update(metadataToThemeTable)
            .set({ themeId: keeperId })
            .where(and(eq(metadataToThemeTable.metadataId, ref.metadataId), eq(metadataToThemeTable.themeId, duplicateId)));
        } else {
          // Delete duplicate reference if keeper already has it
          await db.delete(metadataToThemeTable).where(and(eq(metadataToThemeTable.metadataId, ref.metadataId), eq(metadataToThemeTable.themeId, duplicateId)));
        }
      }

      // Delete the duplicate theme
      await db.delete(themeTable).where(eq(themeTable.id, duplicateId));
    } else if (tableName === "indigenousCommunity") {
      const duplicateRefs = await db
        .select()
        .from(indigenousCommunityToMetadataTable)
        .where(eq(indigenousCommunityToMetadataTable.indigenousCommunityId, duplicateId));

      for (const ref of duplicateRefs) {
        const existingRef = await db
          .select()
          .from(indigenousCommunityToMetadataTable)
          .where(
            and(
              eq(indigenousCommunityToMetadataTable.metadataId, ref.metadataId),
              eq(indigenousCommunityToMetadataTable.indigenousCommunityId, keeperId),
            ),
          )
          .limit(1);

        if (existingRef.length === 0) {
          await db
            .update(indigenousCommunityToMetadataTable)
            .set({ indigenousCommunityId: keeperId })
            .where(
              and(
                eq(indigenousCommunityToMetadataTable.metadataId, ref.metadataId),
                eq(indigenousCommunityToMetadataTable.indigenousCommunityId, duplicateId),
              ),
            );
        } else {
          await db.delete(indigenousCommunityToMetadataTable).where(
            and(
              eq(indigenousCommunityToMetadataTable.metadataId, ref.metadataId),
              eq(indigenousCommunityToMetadataTable.indigenousCommunityId, duplicateId),
            ),
          );
        }
      }

      await db.delete(indigenousCommunityTable).where(eq(indigenousCommunityTable.id, duplicateId));
    } else if (tableName === "domain") {
      // Update domain references in all three junction tables
      const junctionTables = [domainToMetadataTable, transversalToMetadataTable, relatedToMetadataTable];

      for (const junctionTable of junctionTables) {
        const duplicateRefs = await db.select().from(junctionTable).where(eq(junctionTable.domainId, duplicateId));

        for (const ref of duplicateRefs) {
          // Check if keeper already has this metadata reference
          const existingRef = await db
            .select()
            .from(junctionTable)
            .where(and(eq(junctionTable.metadataId, ref.metadataId), eq(junctionTable.domainId, keeperId)))
            .limit(1);

          if (existingRef.length === 0) {
            // Update to keeper if no conflict
            await db
              .update(junctionTable)
              .set({ domainId: keeperId })
              .where(and(eq(junctionTable.metadataId, ref.metadataId), eq(junctionTable.domainId, duplicateId)));
          } else {
            // Delete duplicate reference if keeper already has it
            await db.delete(junctionTable).where(and(eq(junctionTable.metadataId, ref.metadataId), eq(junctionTable.domainId, duplicateId)));
          }
        }
      }

      // Delete the duplicate domain
      await db.delete(domainTable).where(eq(domainTable.id, duplicateId));
    } else if (tableName === "location") {
      // Update location references in location_to_metadata junction table
      const duplicateRefs = await db.select().from(locationToMetadataTable).where(eq(locationToMetadataTable.locationId, duplicateId));

      for (const ref of duplicateRefs) {
        // Check if keeper already has this metadata reference
        const existingRef = await db
          .select()
          .from(locationToMetadataTable)
          .where(and(eq(locationToMetadataTable.metadataId, ref.metadataId), eq(locationToMetadataTable.locationId, keeperId)))
          .limit(1);

        if (existingRef.length === 0) {
          // Update to keeper if no conflict
          await db
            .update(locationToMetadataTable)
            .set({ locationId: keeperId })
            .where(and(eq(locationToMetadataTable.metadataId, ref.metadataId), eq(locationToMetadataTable.locationId, duplicateId)));
        } else {
          // Delete duplicate reference if keeper already has it
          await db
            .delete(locationToMetadataTable)
            .where(and(eq(locationToMetadataTable.metadataId, ref.metadataId), eq(locationToMetadataTable.locationId, duplicateId)));
        }
      }

      // Delete the duplicate location
      await db.delete(locationTable).where(eq(locationTable.id, duplicateId));
    } else if (tableName === "language") {
      // Update language references in language_to_metadata junction table
      const duplicateRefs = await db.select().from(languageToMetadataTable).where(eq(languageToMetadataTable.languageId, duplicateId));

      for (const ref of duplicateRefs) {
        // Check if keeper already has this metadata reference
        const existingRef = await db
          .select()
          .from(languageToMetadataTable)
          .where(and(eq(languageToMetadataTable.metadataId, ref.metadataId), eq(languageToMetadataTable.languageId, keeperId)))
          .limit(1);

        if (existingRef.length === 0) {
          // Update to keeper if no conflict
          await db
            .update(languageToMetadataTable)
            .set({ languageId: keeperId })
            .where(and(eq(languageToMetadataTable.metadataId, ref.metadataId), eq(languageToMetadataTable.languageId, duplicateId)));
        } else {
          // Delete duplicate reference if keeper already has it
          await db
            .delete(languageToMetadataTable)
            .where(and(eq(languageToMetadataTable.metadataId, ref.metadataId), eq(languageToMetadataTable.languageId, duplicateId)));
        }
      }

      // Delete the duplicate language
      await db.delete(languageTable).where(eq(languageTable.id, duplicateId));
    } else if (tableName === "dataFormat") {
      // Update dataFormat references in data_format_to_metadata junction table
      const duplicateRefs = await db.select().from(dataFormatToMetadataTable).where(eq(dataFormatToMetadataTable.dataFormatId, duplicateId));

      for (const ref of duplicateRefs) {
        // Check if keeper already has this metadata reference
        const existingRef = await db
          .select()
          .from(dataFormatToMetadataTable)
          .where(and(eq(dataFormatToMetadataTable.metadataId, ref.metadataId), eq(dataFormatToMetadataTable.dataFormatId, keeperId)))
          .limit(1);

        if (existingRef.length === 0) {
          // Update to keeper if no conflict
          await db
            .update(dataFormatToMetadataTable)
            .set({ dataFormatId: keeperId })
            .where(and(eq(dataFormatToMetadataTable.metadataId, ref.metadataId), eq(dataFormatToMetadataTable.dataFormatId, duplicateId)));
        } else {
          // Delete duplicate reference if keeper already has it
          await db
            .delete(dataFormatToMetadataTable)
            .where(and(eq(dataFormatToMetadataTable.metadataId, ref.metadataId), eq(dataFormatToMetadataTable.dataFormatId, duplicateId)));
        }
      }

      // Delete the duplicate dataFormat
      await db.delete(dataFormatTable).where(eq(dataFormatTable.id, duplicateId));
    } else if (tableName === "dataType") {
      // Update dataType references in data_type_to_metadata junction table
      const duplicateRefs = await db.select().from(dataTypeToMetadataTable).where(eq(dataTypeToMetadataTable.dataTypeId, duplicateId));

      for (const ref of duplicateRefs) {
        // Check if keeper already has this metadata reference
        const existingRef = await db
          .select()
          .from(dataTypeToMetadataTable)
          .where(and(eq(dataTypeToMetadataTable.metadataId, ref.metadataId), eq(dataTypeToMetadataTable.dataTypeId, keeperId)))
          .limit(1);

        if (existingRef.length === 0) {
          // Update to keeper if no conflict
          await db
            .update(dataTypeToMetadataTable)
            .set({ dataTypeId: keeperId })
            .where(and(eq(dataTypeToMetadataTable.metadataId, ref.metadataId), eq(dataTypeToMetadataTable.dataTypeId, duplicateId)));
        } else {
          // Delete duplicate reference if keeper already has it
          await db
            .delete(dataTypeToMetadataTable)
            .where(and(eq(dataTypeToMetadataTable.metadataId, ref.metadataId), eq(dataTypeToMetadataTable.dataTypeId, duplicateId)));
        }
      }

      // Delete the duplicate dataType
      await db.delete(dataTypeTable).where(eq(dataTypeTable.id, duplicateId));
    } else if (tableName === "orgType") {
      // Update orgType references in entity table
      await db.update(entityTable).set({ orgType: keeperId }).where(eq(entityTable.orgType, duplicateId));

      // Delete the duplicate orgType
      await db.delete(orgTypeTable).where(eq(orgTypeTable.id, duplicateId));
    }

    // Revalidate the admin page
    const pathName = tableName.replace(/([A-Z])/g, "-$1").toLowerCase();
    revalidatePath(`/admin/${pathName}`);

    return { success: true };
  } catch (error) {
    console.error(`Error merging ${tableName}:`, error);
    if (error instanceof Error) {
      if (error.message.includes("foreign key") || error.message.includes("constraint")) {
        throw new Error("Cannot merge: there are constraints preventing this operation");
      }
    }
    throw new Error(`Failed to merge ${tableName} entries`);
  }
}
