"use server";

import { db } from "@/server/db";
import { domainTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getDomains() {
  const res = db
    .select({
      id: domainTable.id,
      slug: domainTable.slug,
      name: domainTable.name,
    })
    .from(domainTable)
    .orderBy(asc(domainTable.name));

  return res;
}
