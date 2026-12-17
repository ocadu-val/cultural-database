# Cultural Database App

## Data Model

### `metadata` table — core entry for each cultural dataset

| Field                           | Type                 | Notes                                       |
| ------------------------------- | -------------------- | ------------------------------------------- |
| `id`                            | integer              | PK, auto-generated                          |
| `slug`                          | char(12)             | unique, URL-safe identifier                 |
| `name`                          | varchar(255)         | unique display name                         |
| `url`                           | varchar(255)         | link to the dataset                         |
| `provinceCode`                  | varchar(4)           | Canadian province code                      |
| `description`                   | text                 | full description                            |
| `validFrom` / `validTo`         | integer              | year range the data covers (nullable)       |
| `accessType`                    | varchar(255)         | e.g. open, restricted                       |
| `license`                       | varchar(512)         | license identifier (nullable)               |
| `usageUrl`                      | varchar(512)         | link to usage terms (nullable)              |
| `usageLimit`                    | text                 | free-text usage restrictions (nullable)     |
| `individualizedData`            | boolean              | dataset contains individualized data        |
| `identifiableIndividuals`       | boolean              | individuals can be identified               |
| `indigenousData`                | boolean              | dataset contains indigenous data            |
| `indigenousCommunityPermission` | boolean              | indigenous community has granted permission |
| `contactId`                     | FK → `contact_point` | contact for the dataset                     |
| `adminId`                       | FK → `entity`        | administering organization                  |
| `ownerId`                       | FK → `entity`        | owning organization                         |
| `hostId`                        | FK → `entity`        | hosting organization                        |
| `sponsorId`                     | FK → `entity`        | sponsoring organization                     |
| `createdAt` / `updatedAt`       | timestamp            | audit timestamps                            |

### Many-to-many relationships (join tables)

| Relationship        | Join table                | Linked to     |
| ------------------- | ------------------------- | ------------- |
| Cultural domains    | `domain_to_metadata`      | `domain`      |
| Transversal domains | `transversal_to_metadata` | `domain`      |
| Related domains     | `related_to_metadata`     | `domain`      |
| Themes              | `metadata_to_theme`       | `theme`       |
| Languages           | `language_to_metadata`    | `language`    |
| Data types          | `data_type_to_metadata`   | `data_type`   |
| Data formats        | `data_format_to_metadata` | `data_format` |
| Locations           | `location_to_metadata`    | `location`    |

### Reference/lookup tables

All have `id` (PK), `slug` (char(8)), `name` (varchar(255)):

- `domain` — used for cultural, transversal, and related domains
- `theme`
- `language`
- `data_type`
- `data_format`
- `location`
- `org_type` — type of organization (linked to `entity`)

### `entity` table — organizations (owner, host, admin, sponsor)

| Field     | Type            |
| --------- | --------------- |
| `id`      | integer PK      |
| `slug`    | char(12)        |
| `name`    | varchar(255)    |
| `orgType` | FK → `org_type` |

### `contact_point` table

| Field   | Type                  |
| ------- | --------------------- |
| `id`    | integer PK            |
| `slug`  | char(8)               |
| `type`  | varchar(127)          |
| `email` | varchar(127) nullable |
| `phone` | varchar(127) nullable |

Contact URLs are stored in `contact_url` (FK → `contact_point`).

---

## Meilisearch `Dataset` type (denormalized search document)

The `Dataset` type in `src/lib/types/dataset.ts` is the flat, denormalized shape indexed in Meilisearch. Key denormalizations:

- Entity relations (host, owner, org, sponsor) become `name` + `Id` string pairs
- `org` / `orgId` / `orgType` / `orgTypeSlug` — flattened from the entity's org type
- Domain, theme, language, data type, data format, location relations become `string[]` + `string[]` (names + ids) pairs
