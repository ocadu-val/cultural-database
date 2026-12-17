"use server";

import { db } from "@/server/db";
import { orgTypeTable } from "@/server/db/schema";
import { isNotNull } from "drizzle-orm";

export async function getEntities() {
  const res = db
    .selectDistinct({
      id: orgTypeTable.slug,
      label: orgTypeTable.name,
    })
    .from(orgTypeTable)
    .where(isNotNull(orgTypeTable.name));

  return res;
}
