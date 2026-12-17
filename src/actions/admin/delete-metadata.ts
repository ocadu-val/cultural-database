"use server";

import { db } from "@/server/db";
import {
  metadataTable,
  metadataToThemeTable,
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

export async function deleteMetadata(id: number) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    throw new Error("Unauthorized: Authentication required");
  }

  try {
    await db.transaction(async (tx) => {
      // Delete all many-to-many relationships first
      await tx.delete(metadataToThemeTable).where(eq(metadataToThemeTable.metadataId, id));
      await tx.delete(domainToMetadataTable).where(eq(domainToMetadataTable.metadataId, id));
      await tx.delete(transversalToMetadataTable).where(eq(transversalToMetadataTable.metadataId, id));
      await tx.delete(relatedToMetadataTable).where(eq(relatedToMetadataTable.metadataId, id));
      await tx.delete(locationToMetadataTable).where(eq(locationToMetadataTable.metadataId, id));
      await tx.delete(languageToMetadataTable).where(eq(languageToMetadataTable.metadataId, id));
      await tx.delete(dataTypeToMetadataTable).where(eq(dataTypeToMetadataTable.metadataId, id));
      await tx.delete(dataFormatToMetadataTable).where(eq(dataFormatToMetadataTable.metadataId, id));

      // Delete the main metadata record
      await tx.delete(metadataTable).where(eq(metadataTable.id, id));
    });

    revalidatePath("/admin/metadata");

    return { success: true };
  } catch (error) {
    console.error("Error deleting metadata:", error);
    if (error instanceof Error) {
      if (error.message.includes("foreign key") || error.message.includes("constraint")) {
        throw new Error("Cannot delete: this entry is being used by other records");
      }
    }
    throw new Error("Failed to delete metadata");
  }
}
