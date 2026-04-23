import { pgTable, serial, text, varchar, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";

export const adminAccounts = pgTable("admin_accounts", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).default("admin").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  titleBn: varchar("title_bn", { length: 255 }).notNull().default(""),
  description: text("description").notNull(),
  descriptionBn: text("description_bn").notNull().default(""),
  icon: varchar("icon", { length: 50 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const solutions = pgTable("solutions", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  titleBn: varchar("title_bn", { length: 255 }).notNull().default(""),
  description: text("description").notNull(),
  descriptionBn: text("description_bn").notNull().default(""),
  features: text("features").array(),
  icon: varchar("icon", { length: 50 }).notNull(),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const pricingPlans = pgTable("pricing_plans", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  nameBn: varchar("name_bn", { length: 100 }).notNull().default(""),
  priceBdt: integer("price_bdt").notNull(),
  period: varchar("period", { length: 50 }).default("one-time"),
  description: text("description").notNull(),
  descriptionBn: text("description_bn").notNull().default(""),
  isPopular: boolean("is_popular").default(false),
  features: text("features").array(),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  titleBn: varchar("title_bn", { length: 255 }).notNull().default(""),
  description: text("description").notNull(),
  descriptionBn: text("description_bn").notNull().default(""),
  challenge: text("challenge").notNull().default(""),
  solution: text("solution").notNull().default(""),
  result: text("result").notNull().default(""),
  url: varchar("url", { length: 500 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  image: varchar("image", { length: 500 }).default(""),
  technologies: text("technologies").array(),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  nameBn: varchar("name_bn", { length: 200 }).notNull().default(""),
  role: varchar("role", { length: 200 }).notNull(),
  roleBn: varchar("role_bn", { length: 200 }).notNull().default(""),
  company: varchar("company", { length: 200 }).notNull(),
  companyBn: varchar("company_bn", { length: 200 }).notNull().default(""),
  content: text("content").notNull(),
  contentBn: text("content_bn").notNull().default(""),
  rating: integer("rating").default(5),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: varchar("question", { length: 500 }).notNull(),
  questionBn: varchar("question_bn", { length: 500 }).notNull().default(""),
  answer: text("answer").notNull(),
  answerBn: text("answer_bn").notNull().default(""),
  category: varchar("category", { length: 100 }).notNull(),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).default(""),
  subject: varchar("subject", { length: 300 }).notNull(),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatbotSettings = pgTable("chatbot_settings", {
  id: serial("id").primaryKey(),
  greetingMessage: text("greeting_message").notNull(),
  greetingMessageBn: text("greeting_message_bn").notNull().default(""),
  autoReplies: jsonb("auto_replies"),
  isActive: boolean("is_active").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).default(""),
  company: varchar("company", { length: 200 }).default(""),
  service: varchar("service", { length: 100 }).default(""),
  budget: varchar("budget", { length: 100 }).default(""),
  message: text("message").default(""),
  source: varchar("source", { length: 50 }).default("website"),
  status: varchar("status", { length: 50 }).default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value").notNull(),
  description: varchar("description", { length: 300 }).default(""),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  titleBn: varchar("title_bn", { length: 500 }).notNull().default(""),
  slug: varchar("slug", { length: 300 }).notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImage: varchar("cover_image", { length: 500 }).default(""),
  tags: text("tags").array(),
  metaTitle: varchar("meta_title", { length: 200 }).default(""),
  metaDescription: text("meta_description").default(""),
  isPublished: boolean("is_published").default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const seoMetadata = pgTable("seo_metadata", {
  id: serial("id").primaryKey(),
  page: varchar("page", { length: 100 }).notNull().unique(),
  metaTitle: varchar("meta_title", { length: 200 }).notNull(),
  metaDescription: text("meta_description").notNull(),
  ogImage: varchar("og_image", { length: 500 }).default(""),
  keywords: text("keywords").array(),
  canonical: varchar("canonical", { length: 500 }).default(""),
  updatedAt: timestamp("updated_at").defaultNow(),
});
