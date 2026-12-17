"use server";

import { db } from "@/server/db";
import { contactPointTable } from "@/server/db/schema";
import { asc } from "drizzle-orm";

export async function getContactPoints() {
  const res = db
    .select({
      id: contactPointTable.id,
      slug: contactPointTable.slug,
      name: contactPointTable.name,
      email: contactPointTable.email,
      phone: contactPointTable.phone,
      type: contactPointTable.type,
    })
    .from(contactPointTable)
    .orderBy(asc(contactPointTable.id));

  return res;
}
