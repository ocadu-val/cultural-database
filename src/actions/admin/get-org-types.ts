"use server";

import { db } from "@/server/db";
import { orgTypeTable } from "@/server/db/schema";
import { isNotNull } from "drizzle-orm";

export async function getOrgTypes() {
  const res = db
    .select({
      id: orgTypeTable.id,
      slug: orgTypeTable.slug,
      name: orgTypeTable.name,
    })
    .from(orgTypeTable)
    .where(isNotNull(orgTypeTable.name))
    .orderBy(orgTypeTable.name);

  return res;
}
