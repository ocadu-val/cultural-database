import { config } from "dotenv";
import fs from "fs";
import { parse } from "fast-csv";
import { coherceNumber, MetadataEntry, removeUnavailable, coherceBoolean, toStringArray } from "./utils";
import { nanoid } from "nanoid";

config();

interface CsvEntry {
  database_id: string;
  database_name: string;
  url: string;
  database_host: string;
  database_owner: string;
  entity_type: string;
  province_code: string;
  sponsor: string;
  theme: string;
  cultural_domains: string;
  transversal_domains: string;
  related_domains: string;
  description: string;
  language: string;
  data_type: string;
  data_format: string;
  location_relevance: string;
  temporal_resolution: string;
  creation_date: string;
  last_updated: string;
  valid_from: string;
  valid_to: string;
  individualized_data: string;
  identifiable_individuals: string;
  indigenous_data: string;
  indigenous_community: string;
  indigenous_community_permission: string;
  contact_point: string;
  contact_detail: string;
  contact_type: string;
  maintenance: string;
  access_type: string;
  license: string;
  user_guide_url: string;
  limits_of_use: string;
  new_data_source_produced: string;
  secondary_use_of_data: string;
  referenced_database: string;
}

fs.createReadStream("./src/scripts/data_24082025.csv")
  .pipe(
    parse<CsvEntry, MetadataEntry>({
      headers: true,
      discardUnmappedColumns: true,
      trim: true,
    }).transform((data: CsvEntry): MetadataEntry => {
      return {
        slug: nanoid(12),
        database_name: data.database_name?.trim(),
        url: data.url?.trim(),
        database_host: data.database_host?.trim(),
        database_owner: removeUnavailable(data.database_owner?.trim()),
        type_entity: removeUnavailable(data.entity_type?.trim()),
        province_code: data.province_code?.trim(),
        sponsor: removeUnavailable(data.sponsor?.trim()),
        theme: toStringArray(removeUnavailable(data.theme?.trim())),
        cultural_domains: toStringArray(removeUnavailable(data.cultural_domains?.trim())),
        transversal_domains: toStringArray(removeUnavailable(data.transversal_domains?.trim())),
        related_domains: toStringArray(removeUnavailable(data.related_domains?.trim())),
        description: data.description?.trim(),
        language: toStringArray(removeUnavailable(data.language?.trim().toLocaleLowerCase())),
        data_type: toStringArray(removeUnavailable(data.data_type?.trim().toLocaleLowerCase())),
        data_format: toStringArray(removeUnavailable(data.data_format?.trim().toLocaleLowerCase())),
        location_relevance: toStringArray(removeUnavailable(data.location_relevance?.trim().toLocaleLowerCase())),
        temporal_resolution: removeUnavailable(data.temporal_resolution?.trim()),
        creation_date: removeUnavailable(data.creation_date?.trim()),
        last_updated: removeUnavailable(data.last_updated?.trim()),
        valid_from: coherceNumber(data.valid_from?.trim()),
        valid_to: coherceNumber(data.valid_to?.trim()),
        individualized_data: coherceBoolean(data.individualized_data?.trim()),
        identifiable_individuals: coherceBoolean(data.identifiable_individuals?.trim()),
        indigenous_data: coherceBoolean(data.indigenous_data?.trim()),
        indigenous_community: removeUnavailable(data.indigenous_community?.trim()),
        indigenous_community_permission: coherceBoolean(data.indigenous_community_permission?.trim()),
        contact_point: removeUnavailable(data.contact_point?.trim()),
        contact_detail: removeUnavailable(data.contact_detail?.trim()),
        contact_type: removeUnavailable(data.contact_type?.trim()),
        maintenance: removeUnavailable(data.maintenance?.trim()),
        access_type: data.access_type?.trim(),
        license: removeUnavailable(data.license?.trim()),
        user_guide_url: removeUnavailable(data.user_guide_url?.trim()),
        limits_of_use: removeUnavailable(data.limits_of_use?.trim()),
        new_data_source_produced: data.new_data_source_produced?.trim(),
        secondary_use_of_data: data.secondary_use_of_data?.trim(),
        referenced_database: data.referenced_database?.trim(),
      };
    }),
  )
  .on("error", (error) => {
    console.error(error);
  })
  .on("data", async (row: MetadataEntry) => {
    console.log(JSON.stringify(row), ",");
    // await saveInDb(row);
  })
  .on("end", (rowCount: number) => {
    console.log(`Parsed ${rowCount} rows`);
  });
