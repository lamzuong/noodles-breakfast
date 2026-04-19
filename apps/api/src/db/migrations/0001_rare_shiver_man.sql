CREATE TABLE "about_page" (
	"id" serial PRIMARY KEY NOT NULL,
	"heading_vi" text DEFAULT '' NOT NULL,
	"heading_en" text DEFAULT '' NOT NULL,
	"subtitle_vi" text DEFAULT '' NOT NULL,
	"subtitle_en" text DEFAULT '' NOT NULL,
	"paragraphs_vi" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"paragraphs_en" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"values_heading_vi" text DEFAULT '' NOT NULL,
	"values_heading_en" text DEFAULT '' NOT NULL,
	"values" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"hero_image_url" text DEFAULT '' NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
