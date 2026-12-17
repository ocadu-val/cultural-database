import { db } from "@/server/db";
import { languageTable, languageToMetadataTable, metadataTable, metadataToThemeTable, themeTable } from "../db/schema";
import { eq } from "drizzle-orm";

export const getBadges = async (slug: string) => {
  const languages = await db
    .select({ slug: languageTable.slug, name: languageTable.name })
    .from(metadataTable)
    .leftJoin(languageToMetadataTable, eq(languageToMetadataTable.metadataId, metadataTable.id))
    .leftJoin(languageTable, eq(languageTable.id, languageToMetadataTable.languageId))
    .where(eq(metadataTable.slug, slug));

  const themes = await db
    .select({
      slug: themeTable.slug,
      name: themeTable.name,
    })
    .from(metadataTable)
    .leftJoin(metadataToThemeTable, eq(metadataTable.id, metadataToThemeTable.metadataId))
    .leftJoin(themeTable, eq(themeTable.id, metadataToThemeTable.themeId))
    .where(eq(metadataTable.slug, slug));

  return {
    languages,
    themes,
  };
};
