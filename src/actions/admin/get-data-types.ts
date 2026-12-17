"use server";

import { db } from "@/server/db";
import { dataTypeTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getDataTypes() {
  const res = db
    .select({
      id: dataTypeTable.id,
      slug: dataTypeTable.slug,
      name: dataTypeTable.name,
    })
    .from(dataTypeTable)
    .orderBy(asc(dataTypeTable.name));

  return res;
}
