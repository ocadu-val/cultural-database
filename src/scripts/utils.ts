import { db } from "./db";
import {
  metadataTable,
  contactPointTable,
  entityTable,
  domainTable,
  themeTable,
  dataFormatTable,
  dataTypeTable,
  languageTable,
  locationTable,
  dataFormatToMetadataTable,
  dataTypeToMetadataTable,
  languageToMetadataTable,
  locationToMetadataTable,
  metadataToThemeTable,
  domainToMetadataTable,
  transversalToMetadataTable,
  relatedToMetadataTable,
  orgTypeTable,
} from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

export interface MetadataEntry {
  slug: string;
  database_name: string;
  url: string;
  database_host?: string;
  database_owner?: string;
  type_entity?: string;
  province_code: string;
  sponsor?: string;
  theme?: string[];
  cultural_domains?: string[];
  transversal_domains?: string[];
  related_domains?: string[];
  description: string;
  language?: string[];
  data_type?: string[];
  data_format?: string[];
  location_relevance?: string[];
  temporal_resolution?: string;
  creation_date?: string;
  last_updated?: string;
  valid_from?: number;
  valid_to?: number;
  individualized_data?: boolean;
  identifiable_individuals?: boolean;
  indigenous_data?: boolean;
  indigenous_community?: string;
  indigenous_community_permission?: boolean;
  contact_point?: string;
  contact_detail?: string;
  contact_type?: string;
  maintenance?: string;
  access_type: string;
  license?: string;
  user_guide_url?: string;
  limits_of_use?: string;
  new_data_source_produced?: string;
  secondary_use_of_data?: string;
  referenced_database?: string;
}

export const removeUnavailable = (entry: string) => {
  if (entry === "Unavailable") {
    return;
  }
  return entry;
};

export const coherceBoolean = (entry: string) => {
  if (entry === "Yes") {
    return true;
  }
  return false;
};

export const coherceNumber = (entry: string) => {
  if (entry === "Unavailable" || entry === "") {
    return;
  }
  try {
    const num = parseInt(entry);
    return isNaN(num) ? undefined : num;
  } catch (_e) {
    return;
  }
};

/*Return a deduplicated array of strings */
export const toStringArray = (entry?: string) => {
  if (!entry) {
    return [];
  }
  const deduplicated = new Set(entry.split(",").map((item) => item.trim()));

  return Array.from(deduplicated);
};

const extractPhoneNumbers = (text: string): string[] => {
  const pattern = /(?:\+?1[\s.-]?)?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})/g;
  const matches = [...text.matchAll(pattern)];
  return matches.map((match) => `${match[1]}-${match[2]}-${match[3]}`);
};

const extractEmails = (text: string): string[] => {
  const pattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  return text.match(pattern) || [];
};

const generateId = () => {
  return nanoid(12);
};

const generateIdShort = () => {
  return nanoid(8);
};

const createContactPoint = async (contactType?: string, contactDetail?: string) => {
  if (!contactType || !contactDetail || contactType === "") {
    return;
  }
  const phoneNumbers = extractPhoneNumbers(contactDetail).join(",");
  const emails = extractEmails(contactDetail).join("\n");
  const contactPoint = await db
    .insert(contactPointTable)
    .values({
      slug: generateIdShort(),
      type: contactType,
      phone: phoneNumbers,
      email: emails,
    })
    .onConflictDoUpdate({
      target: contactPointTable.email,
      set: { type: contactType, phone: phoneNumbers, email: emails },
    })
    .returning({ id: contactPointTable.id })
    .execute();
  return contactPoint.at(0)?.id;
};

const createEntity = async (name?: string) => {
  if (!name) {
    return;
  }
  const e = await db
    .insert(entityTable)
    .values({
      slug: generateId(),
      name,
    })
    .onConflictDoUpdate({
      target: entityTable.name,
      set: { name },
    })
    .returning({ id: entityTable.id })
    .execute();
  return e.at(0)?.id;
};

const findOrCreateOrg = async (name?: string) => {
  if (!name) {
    return;
  }

  const org = await db
    .insert(orgTypeTable)
    .values({
      slug: generateIdShort(),
      name,
    })
    .onConflictDoUpdate({
      target: orgTypeTable.name,
      set: { name },
    })
    .returning({ id: orgTypeTable.id })
    .execute();
  return org.at(0)?.id;
};

const createSponsor = async (name?: string, org?: string) => {
  if (!name) {
    return;
  }
  const orgId = await findOrCreateOrg(org);
  const [e] = await db
    .insert(entityTable)
    .values({
      slug: generateId(),
      name,
      orgType: orgId,
    })
    .onConflictDoUpdate({
      target: entityTable.name,
      set: { name, orgType: orgId },
    })
    .returning({ id: entityTable.id });
  return e?.id;
};

const findOrCreateDomain = async (name: string) => {
  await db
    .insert(domainTable)
    .values({
      slug: generateIdShort(),
      name,
    })
    .onConflictDoNothing();

  const [domain] = await db.select({ id: domainTable.id }).from(domainTable).where(eq(domainTable.name, name));
  return domain?.id;
};

const createDomains = async ({
  cultural_domains,
  transversal_domains,
  related_domains,
}: {
  cultural_domains?: string[];
  transversal_domains?: string[];
  related_domains?: string[];
}) => {
  const domains = cultural_domains ?? [];
  const culturalDomainIds = await Promise.all(
    domains?.map(async (domain) => {
      const d = await findOrCreateDomain(domain);
      return d;
    }) || [],
  );

  const transversalDomains = transversal_domains ?? [];
  const transversalDomainIds = await Promise.all(
    transversalDomains?.map(async (domain) => {
      const d = await findOrCreateDomain(domain);
      return d;
    }) || [],
  );

  const relatedDomains = related_domains ?? [];
  const relatedDomainIds = await Promise.all(
    relatedDomains?.map(async (domain) => {
      const d = await findOrCreateDomain(domain);
      return d;
    }) || [],
  );

  return {
    culturalDomainIds,
    transversalDomainIds,
    relatedDomainIds,
  };
};

const createLocations = async (col?: string[]) => {
  if (!col) {
    return [];
  }
  const ids = await Promise.all(
    col.map(async (loc) => {
      const [location] = await db
        .insert(locationTable)
        .values({
          slug: generateIdShort(),
          name: loc,
        })
        .onConflictDoUpdate({
          target: locationTable.name,
          set: { name: loc },
        })
        .returning({ id: locationTable.id });
      return location.id;
    }),
  );
  return ids;
};

const createThemes = async (themes?: string[]) => {
  if (!themes) {
    return [];
  }

  const theme_ids = [];
  for (const theme of themes) {
    const [newTheme] = await db
      .insert(themeTable)
      .values({
        slug: generateIdShort(),
        name: theme,
      })
      .onConflictDoUpdate({
        target: themeTable.name,
        set: { name: theme },
      })
      .returning({ id: themeTable.id });

    theme_ids.push(newTheme.id);
  }
  return theme_ids;
};

const createLanguages = async (col?: string[]) => {
  if (!col) {
    return [];
  }
  const ids = await Promise.all(
    col.map(async (lang) => {
      const [language] = await db
        .insert(languageTable)
        .values({
          slug: generateIdShort(),
          name: lang,
        })
        .onConflictDoUpdate({
          target: languageTable.name,
          set: { name: lang },
        })
        .returning({ id: languageTable.id });
      return language.id;
    }),
  );
  return ids;
};

const createDataFormats = async (col?: string[]) => {
  if (!col) {
    return [];
  }
  const ids = await Promise.all(
    col.map(async (format) => {
      await db
        .insert(dataFormatTable)
        .values({
          slug: generateIdShort(),
          name: format,
        })
        .onConflictDoNothing();

      const [dataFormat] = await db.select({ id: dataFormatTable.id }).from(dataFormatTable).where(eq(dataFormatTable.name, format));
      return dataFormat?.id;
    }),
  );
  return ids;
};

const createDataTypes = async (col?: string[]) => {
  if (!col) {
    return [];
  }
  const ids = await Promise.all(
    col.map(async (type) => {
      const [dataType] = await db
        .insert(dataTypeTable)
        .values({
          slug: generateIdShort(),
          name: type,
        })
        .onConflictDoUpdate({
          target: dataTypeTable.name,
          set: { name: type },
        })
        .returning({ id: dataTypeTable.id });
      return dataType.id;
    }),
  );
  return ids;
};

export const saveInDb = async (row: MetadataEntry) => {
  const publicId = row.slug;
  const dataFormatIds = await createDataFormats(row.data_format);
  const dataTypeIds = await createDataTypes(row.data_type);
  const languageIds = await createLanguages(row.language);
  const locationIds = await createLocations(row.location_relevance);
  const themeIds = await createThemes(row.theme);
  const adminId = await createEntity(row.maintenance);
  const ownerId = await createEntity(row.database_owner);
  const sponsorId = await createSponsor(row.sponsor, row.type_entity);
  const hostId = await createEntity(row.database_host);
  const { culturalDomainIds, transversalDomainIds, relatedDomainIds } = await createDomains({
    cultural_domains: row.cultural_domains,
    transversal_domains: row.transversal_domains,
    related_domains: row.related_domains,
  });
  const contactPointId = await createContactPoint(row.contact_type, row.contact_detail);
  const m = await db
    .insert(metadataTable)
    .values({
      slug: publicId,
      name: row.database_name,
      url: row.url,
      provinceCode: row.province_code,
      description: row.description,
      validFrom: row.valid_from,
      validTo: row.valid_to,
      usageUrl: row.user_guide_url,
      accessType: row.access_type,
      license: row.license,
      usageLimit: row.limits_of_use,
      contactId: contactPointId,
      adminId,
      ownerId,
      hostId,
      sponsorId,
    })
    .returning({ id: metadataTable.id })
    .onConflictDoNothing()
    .execute();

  const met = m.at(0);
  if (!met) return;

  if (dataFormatIds.length > 0) {
    await db
      .insert(dataFormatToMetadataTable)
      .values(
        dataFormatIds
          .filter((id) => !!id)
          .map((id) => ({
            metadataId: met.id,
            dataFormatId: id!,
          })),
      )
      .execute();
  }

  if (dataTypeIds.length > 0) {
    await db
      .insert(dataTypeToMetadataTable)
      .values(
        dataTypeIds.map((id) => ({
          metadataId: met.id,
          dataTypeId: id,
        })),
      )
      .execute();
  }

  if (languageIds.length > 0) {
    await db
      .insert(languageToMetadataTable)
      .values(
        languageIds.map((id) => ({
          metadataId: met.id,
          languageId: id,
        })),
      )
      .execute();
  }

  if (locationIds.length > 0) {
    await db
      .insert(locationToMetadataTable)
      .values(
        locationIds.map((id) => ({
          metadataId: met.id,
          locationId: id,
        })),
      )
      .execute();
  }

  if (themeIds.length > 0) {
    await db
      .insert(metadataToThemeTable)
      .values(
        themeIds.map((id) => ({
          metadataId: met.id,
          themeId: id,
        })),
      )
      .execute();
  }

  if (culturalDomainIds.length > 0) {
    await db
      .insert(domainToMetadataTable)
      .values(
        culturalDomainIds.map((id) => ({
          metadataId: met.id,
          domainId: id!,
        })),
      )
      .execute();
  }

  if (transversalDomainIds.length > 0) {
    await db
      .insert(transversalToMetadataTable)
      .values(
        transversalDomainIds.map((id) => ({
          metadataId: met.id,
          domainId: id!,
        })),
      )
      .execute();
  }

  if (relatedDomainIds.length > 0) {
    await db
      .insert(relatedToMetadataTable)
      .values(
        relatedDomainIds.map((id) => ({
          metadataId: met.id,
          domainId: id!,
        })),
      )
      .execute();
  }
};
