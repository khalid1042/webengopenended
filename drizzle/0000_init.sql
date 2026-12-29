CREATE TABLE "items" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"category" text NOT NULL,
	"status" text NOT NULL,
	"location" text NOT NULL,
	"contact" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "items_category_check" CHECK ("items"."category" in ('Electronics', 'Books', 'Documents', 'Clothing', 'Keys', 'Other')),
	CONSTRAINT "items_status_check" CHECK ("items"."status" in ('lost', 'found'))
);
