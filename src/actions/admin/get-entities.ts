"use server";

import { db } from "@/server/db";
import { entityTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getEntities() {
  const res = db
    .select({
      id: entityTable.id,
      slug: entityTable.slug,
      name: entityTable.name,
    })
    .from(entityTable)
    .orderBy(asc(entityTable.name));

  return res;
}
