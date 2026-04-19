import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { AboutValue, DishSize } from "@noodles/shared";

export const menuItems = pgTable("menu_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  nameVi: text("name_vi").notNull(),
  nameEn: text("name_en").notNull(),
  descriptionVi: text("description_vi").notNull().default(""),
  descriptionEn: text("description_en").notNull().default(""),
  priceVnd: integer("price_vnd").notNull(),
  sizes: jsonb("sizes").$type<DishSize[] | null>(),
  imageUrl: text("image_url").notNull().default(""),
  tags: text("tags")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  prepTimeMin: integer("prep_time_min"),
  ingredientVi: text("ingredient_vi"),
  ingredientEn: text("ingredient_en"),
  caloriesKcal: integer("calories_kcal"),
  available: boolean("available").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const aboutPage = pgTable("about_page", {
  id: serial("id").primaryKey(),
  headingVi: text("heading_vi").notNull().default(""),
  headingEn: text("heading_en").notNull().default(""),
  subtitleVi: text("subtitle_vi").notNull().default(""),
  subtitleEn: text("subtitle_en").notNull().default(""),
  paragraphsVi: jsonb("paragraphs_vi").$type<string[]>().notNull().default([]),
  paragraphsEn: jsonb("paragraphs_en").$type<string[]>().notNull().default([]),
  valuesHeadingVi: text("values_heading_vi").notNull().default(""),
  valuesHeadingEn: text("values_heading_en").notNull().default(""),
  values: jsonb("values").$type<AboutValue[]>().notNull().default([]),
  heroImageUrl: text("hero_image_url").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const adminCredentials = pgTable("admin_credentials", {
  id: serial("id").primaryKey(),
  passwordHash: text("password_hash").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const shopSettings = pgTable("shop_settings", {
  id: serial("id").primaryKey(),
  nameVi: text("name_vi").notNull(),
  nameEn: text("name_en").notNull(),
  taglineVi: text("tagline_vi").notNull().default(""),
  taglineEn: text("tagline_en").notNull().default(""),
  addressVi: text("address_vi").notNull(),
  addressEn: text("address_en").notNull(),
  phone: text("phone").notNull(),
  phoneDisplay: text("phone_display").notNull().default(""),
  hoursVi: text("hours_vi").notNull(),
  hoursEn: text("hours_en").notNull(),
  heroImageUrl: text("hero_image_url").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
