import { asc, desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  articles,
  auditLogs,
  caseStudies,
  faqs,
  leadNotes,
  leads,
  products,
  services,
  siteSettings,
  users,
} from './schema.ts';

export type UserRecord = typeof users.$inferSelect;
export type ServiceRecord = typeof services.$inferSelect;
export type ProductRecord = typeof products.$inferSelect;
export type CaseStudyRecord = typeof caseStudies.$inferSelect;
export type ArticleRecord = typeof articles.$inferSelect;
export type FaqRecord = typeof faqs.$inferSelect;
export type LeadRecord = typeof leads.$inferSelect;
export type LeadNoteRecord = typeof leadNotes.$inferSelect;
export type AuditLogRecord = typeof auditLogs.$inferSelect;

export interface SiteConfig {
  brandName: string;
  arabicBrandName: string;
  domain: string;
  phones: string[];
  whatsappEnabled: boolean;
  whatsappNumber: string;
  officialEmail: string;
  workingHoursAr: string;
  workingHoursEn: string;
  addressAr: string;
  addressEn: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
    x: string;
  };
  seoDefaultTitleAr: string;
  seoDefaultTitleEn: string;
  seoDefaultDescAr: string;
  seoDefaultDescEn: string;
  enableEnglish: boolean;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'BasmaSoft',
  arabicBrandName: 'BasmaSoft',
  domain: 'https://basmasoft.com',
  phones: ['00977480898998', '00967771116809'],
  whatsappEnabled: false,
  whatsappNumber: '',
  officialEmail: '',
  workingHoursAr: '',
  workingHoursEn: '',
  addressAr: '',
  addressEn: '',
  socialLinks: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
    x: '',
  },
  seoDefaultTitleAr: 'BasmaSoft — شركة برمجيات وحلول رقمية متكاملة',
  seoDefaultTitleEn: 'BasmaSoft — Software Engineering & Digital Solutions',
  seoDefaultDescAr:
    'BasmaSoft شركة برمجيات وحلول تقنية متخصصة في تطوير الأنظمة المحاسبية وERP ونقاط البيع وتطبيقات Android والمتاجر والمواقع الإلكترونية.',
  seoDefaultDescEn:
    'BasmaSoft engineers custom business systems, accounting & ERP platforms, POS software, Android apps, e-commerce stores, and web portals.',
  enableEnglish: true,
};

function wrapDbError(context: string, error: unknown): Error {
  console.error(`Database error [${context}]:`, error);
  return new Error('تعذر تنفيذ العملية على قاعدة البيانات حالياً. يرجى المحاولة لاحقاً.', {
    cause: error,
  });
}

export async function getOrCreateAdminUser(input: {
  uid: string;
  email: string;
  displayName: string | null;
  photoUrl: string | null;
}): Promise<UserRecord> {
  try {
    const existing = await db.select().from(users).where(eq(users.uid, input.uid)).limit(1);
    if (existing[0]) {
      const updated = await db
        .update(users)
        .set({
          email: input.email || existing[0].email,
          displayName: input.displayName ?? existing[0].displayName,
          photoUrl: input.photoUrl ?? existing[0].photoUrl,
          updatedAt: new Date(),
        })
        .where(eq(users.uid, input.uid))
        .returning();
      return updated[0];
    }

    const totalUsers = await db.select({ count: sql<number>`count(*)::int` }).from(users);
    const bootstrapEmail = (process.env.ADMIN_BOOTSTRAP_EMAIL || 'wwwrwww65@gmail.com').toLowerCase();
    const isFirstOrBootstrap =
      (totalUsers[0]?.count ?? 0) === 0 ||
      input.email.toLowerCase() === bootstrapEmail;

    const inserted = await db
      .insert(users)
      .values({
        uid: input.uid,
        email: input.email,
        displayName: input.displayName,
        photoUrl: input.photoUrl,
        role: isFirstOrBootstrap ? 'super_admin' : 'editor',
        isActive: true,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: input.email,
          displayName: input.displayName,
          photoUrl: input.photoUrl,
          updatedAt: new Date(),
        },
      })
      .returning();

    return inserted[0];
  } catch (error) {
    throw wrapDbError('getOrCreateAdminUser', error);
  }
}

export async function recordAuditLog(entry: {
  actorUid: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId?: string | number | null;
  summary: string;
  metadata?: Record<string, unknown>;
}) {
  try {
    await db.insert(auditLogs).values({
      actorUid: entry.actorUid,
      actorEmail: entry.actorEmail,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId != null ? String(entry.entityId) : null,
      summary: entry.summary,
      metadataJson: entry.metadata ?? null,
    });
  } catch (error) {
    console.error('Failed to record audit log:', error);
  }
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const rows = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, 'site_config'))
      .limit(1);
    if (!rows[0]) {
      return DEFAULT_SITE_CONFIG;
    }
    const stored = rows[0].valueJson as Partial<SiteConfig>;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...stored,
      socialLinks: {
        ...DEFAULT_SITE_CONFIG.socialLinks,
        ...(stored.socialLinks || {}),
      },
    };
  } catch (error) {
    throw wrapDbError('getSiteConfig', error);
  }
}

export async function saveSiteConfig(config: SiteConfig, actorUid: string): Promise<SiteConfig> {
  try {
    await db
      .insert(siteSettings)
      .values({
        key: 'site_config',
        valueJson: config as unknown as Record<string, unknown>,
        updatedByUid: actorUid,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: {
          valueJson: config as unknown as Record<string, unknown>,
          updatedByUid: actorUid,
          updatedAt: new Date(),
        },
      });
    return config;
  } catch (error) {
    throw wrapDbError('saveSiteConfig', error);
  }
}

export async function listServices(onlyPublished = true): Promise<ServiceRecord[]> {
  try {
    if (onlyPublished) {
      return await db
        .select()
        .from(services)
        .where(eq(services.isPublished, true))
        .orderBy(asc(services.sortOrder), asc(services.id));
    }
    return await db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id));
  } catch (error) {
    throw wrapDbError('listServices', error);
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceRecord | null> {
  try {
    const rows = await db.select().from(services).where(eq(services.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    throw wrapDbError('getServiceBySlug', error);
  }
}

export async function listProducts(onlyPublished = true): Promise<ProductRecord[]> {
  try {
    if (onlyPublished) {
      return await db
        .select()
        .from(products)
        .where(eq(products.isPublished, true))
        .orderBy(asc(products.sortOrder), asc(products.id));
    }
    return await db.select().from(products).orderBy(asc(products.sortOrder), asc(products.id));
  } catch (error) {
    throw wrapDbError('listProducts', error);
  }
}

export async function getProductBySlug(slug: string): Promise<ProductRecord | null> {
  try {
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    throw wrapDbError('getProductBySlug', error);
  }
}

export async function listCaseStudies(onlyPublished = true): Promise<CaseStudyRecord[]> {
  try {
    if (onlyPublished) {
      return await db
        .select()
        .from(caseStudies)
        .where(eq(caseStudies.isPublished, true))
        .orderBy(asc(caseStudies.sortOrder), desc(caseStudies.createdAt));
    }
    return await db
      .select()
      .from(caseStudies)
      .orderBy(asc(caseStudies.sortOrder), desc(caseStudies.createdAt));
  } catch (error) {
    throw wrapDbError('listCaseStudies', error);
  }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyRecord | null> {
  try {
    const rows = await db.select().from(caseStudies).where(eq(caseStudies.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    throw wrapDbError('getCaseStudyBySlug', error);
  }
}

export async function listArticles(onlyPublished = true): Promise<ArticleRecord[]> {
  try {
    if (onlyPublished) {
      return await db
        .select()
        .from(articles)
        .where(eq(articles.status, 'published'))
        .orderBy(desc(articles.publishedAt), desc(articles.id));
    }
    return await db.select().from(articles).orderBy(desc(articles.createdAt), desc(articles.id));
  } catch (error) {
    throw wrapDbError('listArticles', error);
  }
}

export async function getArticleBySlug(slug: string): Promise<ArticleRecord | null> {
  try {
    const rows = await db.select().from(articles).where(eq(articles.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    throw wrapDbError('getArticleBySlug', error);
  }
}

export async function listFaqs(onlyPublished = true): Promise<FaqRecord[]> {
  try {
    if (onlyPublished) {
      return await db
        .select()
        .from(faqs)
        .where(eq(faqs.isPublished, true))
        .orderBy(asc(faqs.sortOrder), asc(faqs.id));
    }
    return await db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id));
  } catch (error) {
    throw wrapDbError('listFaqs', error);
  }
}

export async function createLead(data: typeof leads.$inferInsert): Promise<LeadRecord> {
  try {
    const inserted = await db.insert(leads).values(data).returning();
    return inserted[0];
  } catch (error) {
    throw wrapDbError('createLead', error);
  }
}

export async function listLeads(): Promise<LeadRecord[]> {
  try {
    return await db.select().from(leads).orderBy(desc(leads.createdAt));
  } catch (error) {
    throw wrapDbError('listLeads', error);
  }
}

export async function getLeadWithNotes(id: number): Promise<{ lead: LeadRecord; notes: LeadNoteRecord[] } | null> {
  try {
    const rows = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
    if (!rows[0]) return null;
    const notes = await db
      .select()
      .from(leadNotes)
      .where(eq(leadNotes.leadId, id))
      .orderBy(desc(leadNotes.createdAt));
    return { lead: rows[0], notes };
  } catch (error) {
    throw wrapDbError('getLeadWithNotes', error);
  }
}

export async function listAuditLogs(limitCount = 80): Promise<AuditLogRecord[]> {
  try {
    return await db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(limitCount);
  } catch (error) {
    throw wrapDbError('listAuditLogs', error);
  }
}

export async function listUsers(): Promise<UserRecord[]> {
  try {
    return await db.select().from(users).orderBy(asc(users.createdAt));
  } catch (error) {
    throw wrapDbError('listUsers', error);
  }
}

export async function getDashboardOverview() {
  try {
    const [
      leadRows,
      serviceRows,
      productRows,
      articleRows,
      caseRows,
      recentAudit,
    ] = await Promise.all([
      db.select().from(leads).orderBy(desc(leads.createdAt)),
      db.select().from(services),
      db.select().from(products),
      db.select().from(articles),
      db.select().from(caseStudies),
      db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(12),
    ]);

    const statusCounts: Record<string, number> = {};
    for (const lead of leadRows) {
      statusCounts[lead.status] = (statusCounts[lead.status] || 0) + 1;
    }

    return {
      counts: {
        totalLeads: leadRows.length,
        newLeads: leadRows.filter((l) => l.status === 'new').length,
        projectRequests: leadRows.filter((l) => l.type === 'project_request' || l.type === 'solution_lab').length,
        publishedServices: serviceRows.filter((s) => s.isPublished).length,
        publishedProducts: productRows.filter((p) => p.isPublished).length,
        publishedArticles: articleRows.filter((a) => a.status === 'published').length,
        publishedCaseStudies: caseRows.filter((c) => c.isPublished).length,
      },
      leadsByStatus: statusCounts,
      recentLeads: leadRows.slice(0, 6),
      recentAudit,
    };
  } catch (error) {
    throw wrapDbError('getDashboardOverview', error);
  }
}
