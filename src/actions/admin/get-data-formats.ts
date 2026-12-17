"use server";

import { db } from "@/server/db";
import { dataFormatTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getDataFormats() {
  const res = db
    .select({
      id: dataFormatTable.id,
      slug: dataFormatTable.slug,
      name: dataFormatTable.name,
    })
    .from(dataFormatTable)
    .orderBy(asc(dataFormatTable.name));

  return res;
}
