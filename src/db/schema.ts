import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 48 }),
  audience: varchar("audience", { length: 24 }).notNull().default("startup"),
  message: text("message").notNull(),
  cvFileName: varchar("cv_file_name", { length: 240 }),
  cvFileSize: integer("cv_file_size"),
  status: varchar("status", { length: 24 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const candidateRegistrations = pgTable("candidate_registrations", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 48 }).notNull(),
  linkedin: varchar("linkedin", { length: 300 }).notNull(),
  expertise: varchar("expertise", { length: 120 }).notNull(),
  cvFileName: varchar("cv_file_name", { length: 240 }),
  cvFileSize: integer("cv_file_size"),
  consent: boolean("consent").notNull().default(false),
  status: varchar("status", { length: 24 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  source: varchar("source", { length: 60 }).notNull().default("footer"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  title: text("title").notNull(),
  tag: varchar("tag", { length: 60 }).notNull().default("Sourcing"),
  problem: text("problem").notNull(),
  solution: text("solution").notNull(),
  impact: text("impact").notNull(),
  metric: varchar("metric", { length: 24 }).notNull().default(""),
  metricLabel: varchar("metric_label", { length: 120 }).notNull().default(""),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 60 }).notNull().unique(),
  value: integer("value").notNull().default(0),
  prefix: varchar("prefix", { length: 8 }).notNull().default(""),
  suffix: varchar("suffix", { length: 8 }).notNull().default(""),
  label: varchar("label", { length: 120 }).notNull(),
  detail: text("detail").notNull().default(""),
  accent: varchar("accent", { length: 16 }).notNull().default("lime"),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  quote: text("quote").notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 120 }).notNull().default(""),
  company: varchar("company", { length: 120 }).notNull().default(""),
  initials: varchar("initials", { length: 4 }).notNull().default(""),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type ContactMessageRow = typeof contactMessages.$inferSelect;
export type CandidateRegistrationRow =
  typeof candidateRegistrations.$inferSelect;
export type NewsletterSubscriberRow = typeof newsletterSubscribers.$inferSelect;
export type CaseStudyRow = typeof caseStudies.$inferSelect;
export type StatRow = typeof stats.$inferSelect;
export type TestimonialRow = typeof testimonials.$inferSelect;