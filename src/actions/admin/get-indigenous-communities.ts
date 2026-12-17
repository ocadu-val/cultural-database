"use server";

import { db } from "@/server/db";
import { indigenousCommunityTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getIndigenousCommunities() {
  const res = db
    .select({
      id: indigenousCommunityTable.id,
      slug: indigenousCommunityTable.slug,
      name: indigenousCommunityTable.name,
    })
    .from(indigenousCommunityTable)
    .orderBy(asc(indigenousCommunityTable.name));

  return res;
}
