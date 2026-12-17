ALTER TABLE "contact_point" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "contact_url" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "data_format" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "data_type" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "domain" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "entity" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "language" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "location" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "metadata" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "org_type" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "theme" RENAME COLUMN "public_id" TO "slug";--> statement-breakpoint
ALTER TABLE "contact_point" DROP CONSTRAINT "contact_point_public_id_unique";--> statement-breakpoint
ALTER TABLE "contact_url" DROP CONSTRAINT "contact_url_public_id_unique";--> statement-breakpoint
ALTER TABLE "data_format" DROP CONSTRAINT "data_format_public_id_unique";--> statement-breakpoint
ALTER TABLE "data_type" DROP CONSTRAINT "data_type_public_id_unique";--> statement-breakpoint
ALTER TABLE "domain" DROP CONSTRAINT "domain_public_id_unique";--> statement-breakpoint
ALTER TABLE "entity" DROP CONSTRAINT "entity_public_id_unique";--> statement-breakpoint
ALTER TABLE "language" DROP CONSTRAINT "language_public_id_unique";--> statement-breakpoint
ALTER TABLE "location" DROP CONSTRAINT "location_public_id_unique";--> statement-breakpoint
ALTER TABLE "metadata" DROP CONSTRAINT "metadata_public_id_unique";--> statement-breakpoint
ALTER TABLE "org_type" DROP CONSTRAINT "org_type_public_id_unique";--> statement-breakpoint
ALTER TABLE "theme" DROP CONSTRAINT "theme_public_id_unique";--> statement-breakpoint
ALTER TABLE "contact_point" ADD CONSTRAINT "contact_point_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "contact_url" ADD CONSTRAINT "contact_url_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "data_format" ADD CONSTRAINT "data_format_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "data_type" ADD CONSTRAINT "data_type_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "domain" ADD CONSTRAINT "domain_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "entity" ADD CONSTRAINT "entity_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "language" ADD CONSTRAINT "language_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "location" ADD CONSTRAINT "location_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "metadata" ADD CONSTRAINT "metadata_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "org_type" ADD CONSTRAINT "org_type_slug_unique" UNIQUE("slug");--> statement-breakpoint
ALTER TABLE "theme" ADD CONSTRAINT "theme_slug_unique" UNIQUE("slug");