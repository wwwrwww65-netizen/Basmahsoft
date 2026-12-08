import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name'),
  photoUrl: text('photo_url'),
  role: text('role').notNull().default('editor'), // super_admin | admin | editor | sales | analyst
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  titleAr: text('title_ar').notNull(),
  titleEn: text('title_en').notNull(),
  summaryAr: text('summary_ar').notNull(),
  summaryEn: text('summary_en').notNull(),
  descriptionAr: text('description_ar').notNull(),
  descriptionEn: text('description_en').notNull(),
  category: text('category').notNull().default('systems'),
  iconName: text('icon_name').notNull().default('Layers'),
  targetAudienceAr: text('target_audience_ar').notNull().default(''),
  targetAudienceEn: text('target_audience_en').notNull().default(''),
  featuresJson: jsonb('features_json').$type<Array<{ ar: string; en: string }>>().notNull().default([]),
  processStepsJson: jsonb('process_steps_json').$type<Array<{ titleAr: string; titleEn: string; descAr: string; descEn: string }>>().notNull().default([]),
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
  sortOrder: integer('sort_order').notNull().default(0),
  isPublished: boolean('is_published').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  nameAr: text('name_ar').notNull(),
  nameEn: text('name_en').notNull(),
  taglineAr: text('tagline_ar').notNull(),
  taglineEn: text('tagline_en').notNull(),
  summaryAr: text('summary_ar').notNull(),
  summaryEn: text('summary_en').notNull(),
  descriptionAr: text('description_ar').notNull(),
  descriptionEn: text('description_en').notNull(),
  category: text('category').notNull().default('platform'),
  externalUrl: text('external_url').notNull(),
  productStatus: text('product_status').notNull().default('available'), // available | in_development | contact_for_details
  targetAudienceAr: text('target_audience_ar').notNull().default(''),
  targetAudienceEn: text('target_audience_en').notNull().default(''),
  featuresJson: jsonb('features_json').$type<Array<{ ar: string; en: string }>>().notNull().default([]),
  demoType: text('demo_type').notNull().default('generic'), // cardbox | mister-smart | generic
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
  sortOrder: integer('sort_order').notNull().default(0),
  isPublished: boolean('is_published').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const caseStudies = pgTable('case_studies', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  titleAr: text('title_ar').notNull(),
  titleEn: text('title_en').notNull(),
  clientName: text('client_name').notNull().default(''),
  hideClientIdentity: boolean('hide_client_identity').notNull().default(true),
  category: text('category').notNull().default('systems'),
  challengeAr: text('challenge_ar').notNull(),
  challengeEn: text('challenge_en').notNull(),
  solutionAr: text('solution_ar').notNull(),
  solutionEn: text('solution_en').notNull(),
  scopeAr: text('scope_ar').notNull().default(''),
  scopeEn: text('scope_en').notNull().default(''),
  resultsAr: text('results_ar').notNull().default(''),
  resultsEn: text('results_en').notNull().default(''),
  techStackJson: jsonb('tech_stack_json').$type<string[]>().notNull().default([]),
  consentVerified: boolean('consent_verified').notNull().default(false),
  isPublished: boolean('is_published').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const articles = pgTable('articles', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  titleAr: text('title_ar').notNull(),
  titleEn: text('title_en').notNull(),
  excerptAr: text('excerpt_ar').notNull(),
  excerptEn: text('excerpt_en').notNull(),
  contentAr: text('content_ar').notNull(),
  contentEn: text('content_en').notNull(),
  category: text('category').notNull().default('guides'),
  tagsJson: jsonb('tags_json').$type<string[]>().notNull().default([]),
  authorName: text('author_name').notNull().default('فريق BasmaSoft'),
  readTimeMinutes: integer('read_time_minutes').notNull().default(4),
  status: text('status').notNull().default('published'), // draft | published | archived
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
  publishedAt: timestamp('published_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const faqs = pgTable('faqs', {
  id: serial('id').primaryKey(),
  questionAr: text('question_ar').notNull(),
  questionEn: text('question_en').notNull(),
  answerAr: text('answer_ar').notNull(),
  answerEn: text('answer_en').notNull(),
  scope: text('scope').notNull().default('general'), // general | service | product
  scopeSlug: text('scope_slug'),
  sortOrder: integer('sort_order').notNull().default(0),
  isPublished: boolean('is_published').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const leads = pgTable('leads', {
  id: serial('id').primaryKey(),
  referenceCode: text('reference_code').notNull().unique(),
  type: text('type').notNull().default('contact'), // contact | project_request | solution_lab | product_inquiry
  status: text('status').notNull().default('new'), // new | reviewing | contacted | needs_info | quoted | negotiating | won | closed
  fullName: text('full_name').notNull(),
  companyName: text('company_name'),
  phone: text('phone').notNull(),
  email: text('email'),
  preferredContact: text('preferred_contact').notNull().default('phone'),
  serviceSlug: text('service_slug'),
  productSlug: text('product_slug'),
  projectType: text('project_type'),
  subject: text('subject').notNull().default(''),
  details: text('details').notNull(),
  briefJson: jsonb('brief_json').$type<Record<string, unknown>>(),
  sourcePage: text('source_page').default('/'),
  assignedToUid: text('assigned_to_uid'),
  privacyAccepted: boolean('privacy_accepted').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const leadNotes = pgTable('lead_notes', {
  id: serial('id').primaryKey(),
  leadId: integer('lead_id')
    .references(() => leads.id, { onDelete: 'cascade' })
    .notNull(),
  authorUid: text('author_uid').notNull(),
  authorEmail: text('author_email').notNull(),
  note: text('note').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteSettings = pgTable('site_settings', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  valueJson: jsonb('value_json').$type<Record<string, unknown>>().notNull(),
  updatedByUid: text('updated_by_uid'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  actorUid: text('actor_uid').notNull(),
  actorEmail: text('actor_email').notNull(),
  action: text('action').notNull(),
  entityType: text('entity_type').notNull(),
  entityId: text('entity_id'),
  summary: text('summary').notNull(),
  metadataJson: jsonb('metadata_json').$type<Record<string, unknown>>(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const leadsRelations = relations(leads, ({ many }) => ({
  notes: many(leadNotes),
}));

export const leadNotesRelations = relations(leadNotes, ({ one }) => ({
  lead: one(leads, {
    fields: [leadNotes.leadId],
    references: [leads.id],
  }),
}));
