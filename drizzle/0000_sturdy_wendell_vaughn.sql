CREATE TABLE "contact_point" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "contact_point_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"email" varchar(127),
	"phone" varchar(127),
	"type" varchar(127) NOT NULL,
	CONSTRAINT "contact_point_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "contact_point_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "contact_url" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "contact_url_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"contact_id" integer,
	"url" varchar(255) NOT NULL,
	CONSTRAINT "contact_url_public_id_unique" UNIQUE("public_id")
);
--> statement-breakpoint
CREATE TABLE "data_format" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "data_format_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "data_format_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "data_format_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "data_format_to_metadata" (
	"metadata_id" integer NOT NULL,
	"data_format_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "data_type" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "data_type_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "data_type_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "data_type_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "data_type_to_metadata" (
	"metadata_id" integer NOT NULL,
	"data_type_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "domain" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "domain_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "domain_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "domain_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "domain_to_metadata" (
	"metadata_id" integer NOT NULL,
	"domain_id" integer NOT NULL,
	CONSTRAINT "domain_to_metadata_metadata_id_domain_id_pk" PRIMARY KEY("metadata_id","domain_id")
);
--> statement-breakpoint
CREATE TABLE "entity" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "entity_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	"org_type" integer,
	CONSTRAINT "entity_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "entity_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "language" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "language_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "language_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "language_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "language_to_metadata" (
	"metadata_id" integer NOT NULL,
	"language_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "location" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "location_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "location_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "location_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "location_to_metadata" (
	"location_id" integer NOT NULL,
	"metadata_id" integer NOT NULL,
	CONSTRAINT "location_to_metadata_location_id_metadata_id_pk" PRIMARY KEY("location_id","metadata_id")
);
--> statement-breakpoint
CREATE TABLE "metadata" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "metadata_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(12) NOT NULL,
	"name" varchar(255) NOT NULL,
	"url" varchar(255) NOT NULL,
	"province_code" varchar(4) NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"description" text NOT NULL,
	"valid_from" integer,
	"valid_to" integer,
	"usage_url" varchar(255),
	"access_type" varchar(255) NOT NULL,
	"license" varchar(255),
	"usage_limit" varchar(255),
	"contact_id" integer,
	"admin_id" integer,
	"owner_id" integer,
	"host_id" integer,
	"sponsor_id" integer,
	"individualized_data" boolean,
	"identifiable_individuals" boolean,
	"indigenous_data" boolean,
	"indigenous_community_permission" boolean,
	CONSTRAINT "metadata_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "metadata_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "metadata_to_theme" (
	"metadata_id" integer NOT NULL,
	"theme_id" integer NOT NULL,
	CONSTRAINT "metadata_to_theme_metadata_id_theme_id_pk" PRIMARY KEY("metadata_id","theme_id")
);
--> statement-breakpoint
CREATE TABLE "org_type" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "org_type_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "org_type_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "org_type_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "related_to_metadata" (
	"metadata_id" integer NOT NULL,
	"domain_id" integer NOT NULL,
	CONSTRAINT "related_to_metadata_metadata_id_domain_id_pk" PRIMARY KEY("metadata_id","domain_id")
);
--> statement-breakpoint
CREATE TABLE "theme" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "theme_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"public_id" char(8) NOT NULL,
	"name" varchar(255) NOT NULL,
	CONSTRAINT "theme_public_id_unique" UNIQUE("public_id"),
	CONSTRAINT "theme_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "transversal_to_metadata" (
	"metadata_id" integer NOT NULL,
	"domain_id" integer NOT NULL,
	CONSTRAINT "transversal_to_metadata_metadata_id_domain_id_pk" PRIMARY KEY("metadata_id","domain_id")
);
--> statement-breakpoint
ALTER TABLE "contact_url" ADD CONSTRAINT "contact_url_contact_id_contact_point_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contact_point"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "data_format_to_metadata" ADD CONSTRAINT "data_format_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "data_format_to_metadata" ADD CONSTRAINT "data_format_to_metadata_data_format_id_data_format_id_fk" FOREIGN KEY ("data_format_id") REFERENCES "public"."data_format"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "data_type_to_metadata" ADD CONSTRAINT "data_type_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "data_type_to_metadata" ADD CONSTRAINT "data_type_to_metadata_data_type_id_data_type_id_fk" FOREIGN KEY ("data_type_id") REFERENCES "public"."data_type"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "domain_to_metadata" ADD CONSTRAINT "domain_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "domain_to_metadata" ADD CONSTRAINT "domain_to_metadata_domain_id_domain_id_fk" FOREIGN KEY ("domain_id") REFERENCES "public"."domain"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "entity" ADD CONSTRAINT "entity_org_type_org_type_id_fk" FOREIGN KEY ("org_type") REFERENCES "public"."org_type"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "language_to_metadata" ADD CONSTRAINT "language_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "language_to_metadata" ADD CONSTRAINT "language_to_metadata_language_id_language_id_fk" FOREIGN KEY ("language_id") REFERENCES "public"."language"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "location_to_metadata" ADD CONSTRAINT "location_to_metadata_location_id_location_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."location"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "location_to_metadata" ADD CONSTRAINT "location_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata" ADD CONSTRAINT "metadata_contact_id_contact_point_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contact_point"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata" ADD CONSTRAINT "metadata_admin_id_entity_id_fk" FOREIGN KEY ("admin_id") REFERENCES "public"."entity"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata" ADD CONSTRAINT "metadata_owner_id_entity_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."entity"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata" ADD CONSTRAINT "metadata_host_id_entity_id_fk" FOREIGN KEY ("host_id") REFERENCES "public"."entity"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata" ADD CONSTRAINT "metadata_sponsor_id_entity_id_fk" FOREIGN KEY ("sponsor_id") REFERENCES "public"."entity"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata_to_theme" ADD CONSTRAINT "metadata_to_theme_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metadata_to_theme" ADD CONSTRAINT "metadata_to_theme_theme_id_theme_id_fk" FOREIGN KEY ("theme_id") REFERENCES "public"."theme"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "related_to_metadata" ADD CONSTRAINT "related_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "related_to_metadata" ADD CONSTRAINT "related_to_metadata_domain_id_domain_id_fk" FOREIGN KEY ("domain_id") REFERENCES "public"."domain"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transversal_to_metadata" ADD CONSTRAINT "transversal_to_metadata_metadata_id_metadata_id_fk" FOREIGN KEY ("metadata_id") REFERENCES "public"."metadata"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transversal_to_metadata" ADD CONSTRAINT "transversal_to_metadata_domain_id_domain_id_fk" FOREIGN KEY ("domain_id") REFERENCES "public"."domain"("id") ON DELETE no action ON UPDATE no action;