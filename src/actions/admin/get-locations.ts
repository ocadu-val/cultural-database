"use server";

import { db } from "@/server/db";
import { locationTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getLocations() {
  const res = db
    .select({
      id: locationTable.id,
      slug: locationTable.slug,
      name: locationTable.name,
    })
    .from(locationTable)
    .orderBy(asc(locationTable.name));

  return res;
}
