import { relations } from "drizzle-orm";
import { integer, primaryKey, pgTable, char, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";

export const dataFormatTable = pgTable("data_format", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const dataFormatRelations = relations(dataFormatTable, ({ many }) => ({
  metadata: many(dataFormatToMetadataTable),
}));

export const dataFormatToMetadataTable = pgTable("data_format_to_metadata", {
  metadataId: integer("metadata_id")
    .references(() => metadataTable.id)
    .notNull(),
  dataFormatId: integer("data_format_id")
    .references(() => dataFormatTable.id)
    .notNull(),
});

export const dataFormatToMetadataRelations = relations(dataFormatToMetadataTable, ({ one }) => ({
  metadata: one(metadataTable, {
    fields: [dataFormatToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
  dataFormat: one(dataFormatTable, {
    fields: [dataFormatToMetadataTable.dataFormatId],
    references: [dataFormatTable.id],
  }),
}));

export const dataTypeTable = pgTable("data_type", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const dataTypeRelations = relations(dataTypeTable, ({ many }) => ({
  metadata: many(dataTypeToMetadataTable),
}));

export const dataTypeToMetadataTable = pgTable("data_type_to_metadata", {
  metadataId: integer("metadata_id")
    .references(() => metadataTable.id)
    .notNull(),
  dataTypeId: integer("data_type_id")
    .references(() => dataTypeTable.id)
    .notNull(),
});

export const dataTypeToMetadataRelations = relations(dataTypeToMetadataTable, ({ one }) => ({
  metadata: one(metadataTable, {
    fields: [dataTypeToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
  dataType: one(dataTypeTable, {
    fields: [dataTypeToMetadataTable.dataTypeId],
    references: [dataTypeTable.id],
  }),
}));

export const languageTable = pgTable("language", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const languageRelations = relations(languageTable, ({ many }) => ({
  metadata: many(languageToMetadataTable),
}));

export const languageToMetadataTable = pgTable("language_to_metadata", {
  metadataId: integer("metadata_id")
    .references(() => metadataTable.id)
    .notNull(),
  languageId: integer("language_id")
    .references(() => languageTable.id)
    .notNull(),
});

export const languageToMetadataRelations = relations(languageToMetadataTable, ({ one }) => ({
  metadata: one(metadataTable, {
    fields: [languageToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
  language: one(languageTable, {
    fields: [languageToMetadataTable.languageId],
    references: [languageTable.id],
  }),
}));

export const contactPointTable = pgTable("contact_point", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  email: varchar("email", { length: 127 }).unique(),
  phone: varchar("phone", { length: 127 }),
  type: varchar("type", { length: 127 }).notNull(),
  name: varchar("name", { length: 255 }).default(""),
});

export const contactPointRelations = relations(contactPointTable, ({ one }) => ({
  metadata: one(metadataTable, {
    fields: [contactPointTable.id],
    references: [metadataTable.contactId],
  }),
}));

export const contactUrlTable = pgTable("contact_url", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  contactId: integer("contact_id").references(() => contactPointTable.id),
  url: varchar("url", { length: 255 }).notNull(),
});

export const entityTable = pgTable("entity", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 12 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  orgType: integer("org_type").references(() => orgTypeTable.id),
});

export const entityRelations = relations(entityTable, ({ one }) => ({
  admin: one(metadataTable, {
    fields: [entityTable.id],
    references: [metadataTable.adminId],
  }),
  owner: one(metadataTable, {
    fields: [entityTable.id],
    references: [metadataTable.ownerId],
  }),
  host: one(metadataTable, {
    fields: [entityTable.id],
    references: [metadataTable.hostId],
  }),
  sponsor: one(metadataTable, {
    fields: [entityTable.id],
    references: [metadataTable.sponsorId],
  }),
}));

export const themeTable = pgTable("theme", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const orgTypeTable = pgTable("org_type", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const themeRelations = relations(themeTable, ({ many }) => ({
  metadata: many(metadataToThemeTable),
}));

export const domainTable = pgTable("domain", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const domainRelations = relations(domainTable, ({ many }) => ({
  metadata_cultural: many(domainToMetadataTable),
  metadata_transversal: many(transversalToMetadataTable),
  metadata_related: many(relatedToMetadataTable),
}));

export const locationTable = pgTable("location", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const locationRelations = relations(locationTable, ({ many }) => ({
  metadata: many(locationToMetadataTable),
}));

export const locationToMetadataTable = pgTable(
  "location_to_metadata",
  {
    locationId: integer("location_id")
      .references(() => locationTable.id)
      .notNull(),
    metadataId: integer("metadata_id")
      .references(() => metadataTable.id)
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.locationId, t.metadataId] })],
);

export const locationToMetadataRelations = relations(locationToMetadataTable, ({ one }) => ({
  location: one(locationTable, {
    fields: [locationToMetadataTable.locationId],
    references: [locationTable.id],
  }),
  metadata: one(metadataTable, {
    fields: [locationToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
}));

export const domainToMetadataTable = pgTable(
  "domain_to_metadata",
  {
    metadataId: integer("metadata_id")
      .references(() => metadataTable.id)
      .notNull(),
    domainId: integer("domain_id")
      .references(() => domainTable.id)
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.metadataId, t.domainId] })],
);

export const metadataToDomainRelations = relations(domainToMetadataTable, ({ one }) => ({
  domain: one(domainTable, {
    fields: [domainToMetadataTable.domainId],
    references: [domainTable.id],
  }),
  metadata: one(metadataTable, {
    fields: [domainToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
}));

export const transversalToMetadataTable = pgTable(
  "transversal_to_metadata",
  {
    metadataId: integer("metadata_id")
      .references(() => metadataTable.id)
      .notNull(),
    domainId: integer("domain_id")
      .references(() => domainTable.id)
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.metadataId, t.domainId] })],
);

export const transversalToDomainRelations = relations(transversalToMetadataTable, ({ one }) => ({
  domain: one(domainTable, {
    fields: [transversalToMetadataTable.domainId],
    references: [domainTable.id],
  }),
  metadata: one(metadataTable, {
    fields: [transversalToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
}));

export const relatedToMetadataTable = pgTable(
  "related_to_metadata",
  {
    metadataId: integer("metadata_id")
      .references(() => metadataTable.id)
      .notNull(),
    domainId: integer("domain_id")
      .references(() => domainTable.id)
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.metadataId, t.domainId] })],
);

export const relatedToDomainRelations = relations(relatedToMetadataTable, ({ one }) => ({
  domain: one(domainTable, {
    fields: [relatedToMetadataTable.domainId],
    references: [domainTable.id],
  }),
  metadata: one(metadataTable, {
    fields: [relatedToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
}));

export const metadataToThemeTable = pgTable(
  "metadata_to_theme",
  {
    metadataId: integer("metadata_id")
      .references(() => metadataTable.id)
      .notNull(),
    themeId: integer("theme_id")
      .references(() => themeTable.id)
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.metadataId, t.themeId] })],
);

export const metadataToThemeRelations = relations(metadataToThemeTable, ({ one }) => ({
  themes: one(themeTable, {
    fields: [metadataToThemeTable.themeId],
    references: [themeTable.id],
  }),
  metadata: one(metadataTable, {
    fields: [metadataToThemeTable.metadataId],
    references: [metadataTable.id],
  }),
}));

export const indigenousCommunityTable = pgTable("indigenous_community", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
});

export const indigenousCommunityRelations = relations(indigenousCommunityTable, ({ many }) => ({
  metadata: many(indigenousCommunityToMetadataTable),
}));

export const indigenousCommunityToMetadataTable = pgTable(
  "indigenous_community_to_metadata",
  {
    indigenousCommunityId: integer("indigenous_community_id")
      .references(() => indigenousCommunityTable.id)
      .notNull(),
    metadataId: integer("metadata_id")
      .references(() => metadataTable.id)
      .notNull(),
  },
  (t) => [primaryKey({ columns: [t.indigenousCommunityId, t.metadataId] })],
);

export const indigenousCommunityToMetadataRelations = relations(indigenousCommunityToMetadataTable, ({ one }) => ({
  indigenousCommunity: one(indigenousCommunityTable, {
    fields: [indigenousCommunityToMetadataTable.indigenousCommunityId],
    references: [indigenousCommunityTable.id],
  }),
  metadata: one(metadataTable, {
    fields: [indigenousCommunityToMetadataTable.metadataId],
    references: [metadataTable.id],
  }),
}));

export const metadataTable = pgTable("metadata", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: char("slug", { length: 12 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  url: varchar("url", { length: 255 }).notNull(),
  provinceCode: varchar("province_code", { length: 4 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date()),
  description: text("description").notNull(),
  validFrom: integer("valid_from"),
  validTo: integer("valid_to"),
  usageUrl: varchar("usage_url", { length: 512 }),
  accessType: varchar("access_type", { length: 255 }).notNull(),
  license: varchar("license", { length: 512 }),
  usageLimit: text("usage_limit"),
  contactId: integer("contact_id").references(() => contactPointTable.id),
  adminId: integer("admin_id").references(() => entityTable.id),
  ownerId: integer("owner_id").references(() => entityTable.id),
  hostId: integer("host_id").references(() => entityTable.id),
  sponsorId: integer("sponsor_id").references(() => entityTable.id),
  individualizedData: boolean("individualized_data"),
  identifiableIndividuals: boolean("identifiable_individuals"),
  indigenousData: boolean("indigenous_data"),
  indigenousCommunityPermission: boolean("indigenous_community_permission"),
  datasetCreatedAt: timestamp("dataset_created_at"),
  datasetUpdatedAt: timestamp("dataset_updated_at"),
  indigenousCommunityId: integer("indigenous_community_id").references(() => indigenousCommunityTable.id),
});

export const metadataRelations = relations(metadataTable, ({ one, many }) => ({
  location: many(locationToMetadataTable),
  dataFormat: many(dataFormatToMetadataTable),
  dataType: many(dataTypeToMetadataTable),
  language: many(languageToMetadataTable),
  contactPoint: one(contactPointTable, {
    fields: [metadataTable.contactId],
    references: [contactPointTable.id],
  }),
  admin: one(entityTable, {
    fields: [metadataTable.adminId],
    references: [entityTable.id],
  }),
  owner: one(entityTable, {
    fields: [metadataTable.ownerId],
    references: [entityTable.id],
  }),
  host: one(entityTable, {
    fields: [metadataTable.hostId],
    references: [entityTable.id],
  }),
  sponsor: one(entityTable, {
    fields: [metadataTable.sponsorId],
    references: [entityTable.id],
  }),
  theme: many(themeTable),
  culturalDomains: many(domainToMetadataTable),
  transversalDomains: many(transversalToMetadataTable),
  relatedDomains: many(relatedToMetadataTable),
  indigenousCommunity: many(indigenousCommunityToMetadataTable),
}));
