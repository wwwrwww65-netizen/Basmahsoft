import crypto from 'crypto';
import express, { NextFunction, Request, Response } from 'express';
import { eq } from 'drizzle-orm';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { db } from './src/db/index.ts';
import {
  articles,
  caseStudies,
  faqs,
  leadNotes,
  leads,
  products,
  services,
  users,
} from './src/db/schema.ts';
import {
  createLead,
  getArticleBySlug,
  getCaseStudyBySlug,
  getDashboardOverview,
  getLeadWithNotes,
  getProductBySlug,
  getServiceBySlug,
  getSiteConfig,
  listArticles,
  listAuditLogs,
  listCaseStudies,
  listFaqs,
  listLeads,
  listProducts,
  listServices,
  listUsers,
  recordAuditLog,
  saveSiteConfig,
  SiteConfig,
} from './src/db/repository.ts';
import { AuthRequest, requireAuth, requireRole } from './src/middleware/auth.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

// Simple in-memory rate limiter for public lead submission routes
const rateLimitBucket = new Map<string, { count: number; resetAt: number }>();

function rateLimitLeadSubmission(req: Request, res: Response, next: NextFunction) {
  const ip =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0].trim()
      : req.ip) || 'unknown';
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const maxRequests = 12;

  const entry = rateLimitBucket.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitBucket.set(ip, { count: 1, resetAt: now + windowMs });
    return next();
  }
  if (entry.count >= maxRequests) {
    return res.status(429).json({
      error: 'تم تجاوز الحد المسموح من الإرسال مؤقتاً. يرجى المحاولة بعد بضع دقائق.',
    });
  }
  entry.count += 1;
  return next();
}

const safeHttpUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: 'الرابط يجب أن يبدأ بـ https:// أو http://' }
  );

const slugSchema = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'الرابط (slug) يجب أن يحتوي على أحرف إنجليزية صغيرة وأرقام وشرطات فقط');

const publicLeadSchema = z.object({
  type: z.enum(['contact', 'project_request', 'solution_lab', 'product_inquiry']).default('contact'),
  fullName: z.string().trim().min(2, 'الاسم مطلوب (حرفين على الأقل)').max(120),
  companyName: z.string().trim().max(120).optional().nullable(),
  phone: z
    .string()
    .trim()
    .min(6, 'يرجى إدخال رقم هاتف صحيح')
    .max(30)
    .regex(/^[+0-9\s\-()]+$/, 'رقم الهاتف يحتوي على رموز غير صالحة'),
  email: z.string().trim().email('صيغة البريد الإلكتروني غير صحيحة').optional().or(z.literal('')).nullable(),
  preferredContact: z.enum(['phone', 'whatsapp', 'email']).default('phone'),
  serviceSlug: z.string().trim().max(120).optional().nullable(),
  productSlug: z.string().trim().max(120).optional().nullable(),
  projectType: z.string().trim().max(120).optional().nullable(),
  subject: z.string().trim().max(200).optional().default(''),
  details: z.string().trim().min(5, 'يرجى كتابة تفاصيل الطلب (5 أحرف على الأقل)').max(5000),
  briefJson: z.record(z.string(), z.unknown()).optional().nullable(),
  sourcePage: z.string().trim().max(200).optional().default('/'),
  privacyAccepted: z.literal(true, { error: 'يجب الموافقة على سياسة الخصوصية قبل الإرسال' }),
  websiteHoneypot: z.string().optional().default(''),
});

const serviceMutationSchema = z.object({
  slug: slugSchema,
  titleAr: z.string().trim().min(2).max(160),
  titleEn: z.string().trim().min(2).max(160),
  summaryAr: z.string().trim().min(5).max(500),
  summaryEn: z.string().trim().min(5).max(500),
  descriptionAr: z.string().trim().min(10).max(5000),
  descriptionEn: z.string().trim().min(10).max(5000),
  category: z.string().trim().min(2).max(60).default('systems'),
  iconName: z.string().trim().min(2).max(60).default('Layers'),
  targetAudienceAr: z.string().trim().max(600).default(''),
  targetAudienceEn: z.string().trim().max(600).default(''),
  featuresJson: z.array(z.object({ ar: z.string().trim(), en: z.string().trim() })).default([]),
  processStepsJson: z
    .array(
      z.object({
        titleAr: z.string().trim(),
        titleEn: z.string().trim(),
        descAr: z.string().trim(),
        descEn: z.string().trim(),
      })
    )
    .default([]),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

const productMutationSchema = z.object({
  slug: slugSchema,
  nameAr: z.string().trim().min(2).max(160),
  nameEn: z.string().trim().min(2).max(160),
  taglineAr: z.string().trim().min(2).max(200),
  taglineEn: z.string().trim().min(2).max(200),
  summaryAr: z.string().trim().min(5).max(600),
  summaryEn: z.string().trim().min(5).max(600),
  descriptionAr: z.string().trim().min(10).max(5000),
  descriptionEn: z.string().trim().min(10).max(5000),
  category: z.string().trim().min(2).max(60).default('platform'),
  externalUrl: safeHttpUrlSchema.refine((v) => v.length > 0, 'رابط المنصة الرسمية مطلوب'),
  productStatus: z.enum(['available', 'in_development', 'contact_for_details']).default('available'),
  targetAudienceAr: z.string().trim().max(600).default(''),
  targetAudienceEn: z.string().trim().max(600).default(''),
  featuresJson: z.array(z.object({ ar: z.string().trim(), en: z.string().trim() })).default([]),
  demoType: z.enum(['cardbox', 'mister-smart', 'generic']).default('generic'),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

const caseStudyMutationSchema = z.object({
  slug: slugSchema,
  titleAr: z.string().trim().min(2).max(180),
  titleEn: z.string().trim().min(2).max(180),
  clientName: z.string().trim().max(120).default(''),
  hideClientIdentity: z.boolean().default(true),
  category: z.string().trim().min(2).max(60).default('systems'),
  challengeAr: z.string().trim().min(10).max(3000),
  challengeEn: z.string().trim().min(10).max(3000),
  solutionAr: z.string().trim().min(10).max(3000),
  solutionEn: z.string().trim().min(10).max(3000),
  scopeAr: z.string().trim().max(2000).default(''),
  scopeEn: z.string().trim().max(2000).default(''),
  resultsAr: z.string().trim().max(2000).default(''),
  resultsEn: z.string().trim().max(2000).default(''),
  techStackJson: z.array(z.string().trim()).default([]),
  consentVerified: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(999).default(0),
});

const articleMutationSchema = z.object({
  slug: slugSchema,
  titleAr: z.string().trim().min(3).max(200),
  titleEn: z.string().trim().min(3).max(200),
  excerptAr: z.string().trim().min(5).max(600),
  excerptEn: z.string().trim().min(5).max(600),
  contentAr: z.string().trim().min(20).max(20000),
  contentEn: z.string().trim().min(20).max(20000),
  category: z.string().trim().min(2).max(60).default('guides'),
  tagsJson: z.array(z.string().trim()).default([]),
  authorName: z.string().trim().min(2).max(100).default('فريق BasmaSoft'),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
});

const faqMutationSchema = z.object({
  questionAr: z.string().trim().min(5).max(300),
  questionEn: z.string().trim().min(5).max(300),
  answerAr: z.string().trim().min(5).max(2000),
  answerEn: z.string().trim().min(5).max(2000),
  scope: z.enum(['general', 'service', 'product']).default('general'),
  scopeSlug: z.string().trim().max(120).optional().nullable(),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

const siteConfigSchema = z.object({
  brandName: z.string().trim().min(2).max(80),
  arabicBrandName: z.string().trim().min(2).max(80),
  domain: safeHttpUrlSchema,
  phones: z.array(z.string().trim().min(6).max(30)).max(5),
  whatsappEnabled: z.boolean(),
  whatsappNumber: z.string().trim().max(30),
  officialEmail: z.string().trim().email().or(z.literal('')),
  workingHoursAr: z.string().trim().max(200),
  workingHoursEn: z.string().trim().max(200),
  addressAr: z.string().trim().max(300),
  addressEn: z.string().trim().max(300),
  socialLinks: z.object({
    facebook: safeHttpUrlSchema,
    instagram: safeHttpUrlSchema,
    linkedin: safeHttpUrlSchema,
    youtube: safeHttpUrlSchema,
    x: safeHttpUrlSchema,
  }),
  seoDefaultTitleAr: z.string().trim().min(5).max(160),
  seoDefaultTitleEn: z.string().trim().min(5).max(160),
  seoDefaultDescAr: z.string().trim().min(10).max(320),
  seoDefaultDescEn: z.string().trim().min(10).max(320),
  enableEnglish: z.boolean(),
});

function estimateReadTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function generateReferenceCode(): string {
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `BSM-${rand}`;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Security headers (preserve iframe embeddability for AI Studio preview)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // ---------------------------------------------------------------------------
  // Technical SEO: robots.txt & dynamic sitemap.xml
  // ---------------------------------------------------------------------------
  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /admin/',
        'Disallow: /api/',
        `Sitemap: ${baseUrl.replace(/\/$/, '')}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', async (req, res) => {
    try {
      const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
      const [publishedServices, publishedProducts, publishedArticles, publishedCases] =
        await Promise.all([
          listServices(true),
          listProducts(true),
          listArticles(true),
          listCaseStudies(true),
        ]);

      const staticPaths = [
        '/',
        '/about',
        '/services',
        '/products',
        '/portfolio',
        '/knowledge',
        '/request-project',
        '/contact',
        '/faq',
        '/privacy',
        '/terms',
      ];

      const urls = [
        ...staticPaths,
        ...publishedServices.map((s) => `/services/${s.slug}`),
        ...publishedProducts.map((p) => `/products/${p.slug}`),
        ...publishedArticles.map((a) => `/knowledge/${a.slug}`),
        ...publishedCases.map((c) => `/portfolio/${c.slug}`),
      ];

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${baseUrl}${u}</loc></url>`)
        .join('\n')}\n</urlset>`;

      res.type('application/xml').send(xml);
    } catch (error) {
      console.error('Sitemap generation error:', error);
      res.status(500).type('text/plain').send('Failed to generate sitemap');
    }
  });

  // ---------------------------------------------------------------------------
  // Public Content APIs
  // ---------------------------------------------------------------------------
  app.get('/api/public/bootstrap', async (_req, res) => {
    try {
      const [config, publishedServices, publishedProducts, publishedCases, publishedArticles, publishedFaqs] =
        await Promise.all([
          getSiteConfig(),
          listServices(true),
          listProducts(true),
          listCaseStudies(true),
          listArticles(true),
          listFaqs(true),
        ]);

      res.json({
        config,
        services: publishedServices,
        products: publishedProducts,
        caseStudies: publishedCases,
        articles: publishedArticles,
        faqs: publishedFaqs,
      });
    } catch (error: any) {
      console.error('Bootstrap fetch failed:', error);
      res.status(500).json({ error: error.message || 'تعذر تحميل بيانات الموقع.' });
    }
  });

  app.get('/api/public/services/:slug', async (req, res) => {
    try {
      const service = await getServiceBySlug(req.params.slug);
      if (!service || !service.isPublished) {
        return res.status(404).json({ error: 'الخدمة غير موجودة.' });
      }
      return res.json(service);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/public/products/:slug', async (req, res) => {
    try {
      const product = await getProductBySlug(req.params.slug);
      if (!product || !product.isPublished) {
        return res.status(404).json({ error: 'المنتج غير موجود.' });
      }
      return res.json(product);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/public/articles/:slug', async (req, res) => {
    try {
      const article = await getArticleBySlug(req.params.slug);
      if (!article || article.status !== 'published') {
        return res.status(404).json({ error: 'المقال غير موجود.' });
      }
      return res.json(article);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/public/portfolio/:slug', async (req, res) => {
    try {
      const item = await getCaseStudyBySlug(req.params.slug);
      if (!item || !item.isPublished) {
        return res.status(404).json({ error: 'دراسة الحالة غير موجودة.' });
      }
      return res.json(item);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // Public Lead Submission (Contact, Project Builder, Solution Lab, Product Inquiry)
  app.post('/api/public/leads', rateLimitLeadSubmission, async (req, res) => {
    try {
      const parsed = publicLeadSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: parsed.error.issues[0]?.message || 'يرجى التحقق من الحقول المدخلة.',
          issues: parsed.error.issues,
        });
      }

      const data = parsed.data;
      // Honeypot silent rejection for bots
      if (data.websiteHoneypot && data.websiteHoneypot.trim().length > 0) {
        return res.status(201).json({
          referenceCode: generateReferenceCode(),
          message: 'تم استلام طلبك بنجاح.',
        });
      }

      const referenceCode = generateReferenceCode();
      const created = await createLead({
        referenceCode,
        type: data.type,
        status: 'new',
        fullName: data.fullName,
        companyName: data.companyName || null,
        phone: data.phone,
        email: data.email || null,
        preferredContact: data.preferredContact,
        serviceSlug: data.serviceSlug || null,
        productSlug: data.productSlug || null,
        projectType: data.projectType || null,
        subject: data.subject || '',
        details: data.details,
        briefJson: data.briefJson || null,
        sourcePage: data.sourcePage || '/',
        privacyAccepted: true,
      });

      return res.status(201).json({
        id: created.id,
        referenceCode: created.referenceCode,
        createdAt: created.createdAt,
      });
    } catch (error: any) {
      console.error('Lead creation error:', error);
      return res.status(500).json({ error: error.message || 'تعذر حفظ الطلب حالياً.' });
    }
  });

  // ---------------------------------------------------------------------------
  // Protected Admin CMS APIs (Firebase Auth + PostgreSQL RBAC)
  // ---------------------------------------------------------------------------
  app.get('/api/admin/me', requireAuth, (req: AuthRequest, res) => {
    res.json({ user: req.dbUser });
  });

  app.get(
    '/api/admin/overview',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'sales', 'analyst']),
    async (_req, res) => {
      try {
        const overview = await getDashboardOverview();
        res.json(overview);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  // Leads CRM
  app.get(
    '/api/admin/leads',
    requireAuth,
    requireRole(['super_admin', 'admin', 'sales', 'analyst']),
    async (_req, res) => {
      try {
        const items = await listLeads();
        res.json(items);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.get(
    '/api/admin/leads/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'sales', 'analyst']),
    async (req, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف الطلب غير صالح.' });
        const result = await getLeadWithNotes(id);
        if (!result) return res.status(404).json({ error: 'الطلب غير موجود.' });
        return res.json(result);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.patch(
    '/api/admin/leads/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'sales']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });

        const schema = z.object({
          status: z
            .enum(['new', 'reviewing', 'contacted', 'needs_info', 'quoted', 'negotiating', 'won', 'closed'])
            .optional(),
          assignedToUid: z.string().trim().max(128).nullable().optional(),
        });
        const parsed = schema.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ error: 'بيانات التحديث غير صالحة.' });

        const updated = await db
          .update(leads)
          .set({
            ...(parsed.data.status ? { status: parsed.data.status } : {}),
            ...(parsed.data.assignedToUid !== undefined
              ? { assignedToUid: parsed.data.assignedToUid }
              : {}),
            updatedAt: new Date(),
          })
          .where(eq(leads.id, id))
          .returning();

        if (!updated[0]) return res.status(404).json({ error: 'الطلب غير موجود.' });

        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'lead.update',
          entityType: 'lead',
          entityId: id,
          summary: `تحديث حالة الطلب ${updated[0].referenceCode} إلى ${updated[0].status}`,
          metadata: { status: updated[0].status },
        });

        return res.json(updated[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.post(
    '/api/admin/leads/:id/notes',
    requireAuth,
    requireRole(['super_admin', 'admin', 'sales']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const parsed = z.object({ note: z.string().trim().min(2).max(2000) }).safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ error: 'يرجى كتابة ملاحظة صالحة.' });

        const inserted = await db
          .insert(leadNotes)
          .values({
            leadId: id,
            authorUid: req.dbUser!.uid,
            authorEmail: req.dbUser!.email,
            note: parsed.data.note,
          })
          .returning();

        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'lead.note.create',
          entityType: 'lead',
          entityId: id,
          summary: `إضافة ملاحظة داخلية للطلب #${id}`,
        });

        return res.status(201).json(inserted[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // Services CRUD
  app.get(
    '/api/admin/services',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'analyst']),
    async (_req, res) => {
      try {
        res.json(await listServices(false));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.post(
    '/api/admin/services',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const parsed = serviceMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات الخدمة غير مكتملة.' });
        }
        const inserted = await db.insert(services).values(parsed.data).returning();
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'service.create',
          entityType: 'service',
          entityId: inserted[0].id,
          summary: `إضافة خدمة: ${inserted[0].titleAr}`,
        });
        return res.status(201).json(inserted[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.put(
    '/api/admin/services/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const parsed = serviceMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات الخدمة غير صالحة.' });
        }
        const updated = await db
          .update(services)
          .set({ ...parsed.data, updatedAt: new Date() })
          .where(eq(services.id, id))
          .returning();
        if (!updated[0]) return res.status(404).json({ error: 'الخدمة غير موجودة.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'service.update',
          entityType: 'service',
          entityId: id,
          summary: `تعديل خدمة: ${updated[0].titleAr}`,
        });
        return res.json(updated[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.delete(
    '/api/admin/services/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const deleted = await db.delete(services).where(eq(services.id, id)).returning();
        if (!deleted[0]) return res.status(404).json({ error: 'الخدمة غير موجودة.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'service.delete',
          entityType: 'service',
          entityId: id,
          summary: `حذف خدمة: ${deleted[0].titleAr}`,
        });
        return res.json({ deleted: true });
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // Products CRUD
  app.get(
    '/api/admin/products',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'analyst']),
    async (_req, res) => {
      try {
        res.json(await listProducts(false));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.post(
    '/api/admin/products',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const parsed = productMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المنتج غير صالحة.' });
        }
        const inserted = await db.insert(products).values(parsed.data).returning();
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'product.create',
          entityType: 'product',
          entityId: inserted[0].id,
          summary: `إضافة منتج: ${inserted[0].nameAr}`,
        });
        return res.status(201).json(inserted[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.put(
    '/api/admin/products/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const parsed = productMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المنتج غير صالحة.' });
        }
        const updated = await db
          .update(products)
          .set({ ...parsed.data, updatedAt: new Date() })
          .where(eq(products.id, id))
          .returning();
        if (!updated[0]) return res.status(404).json({ error: 'المنتج غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'product.update',
          entityType: 'product',
          entityId: id,
          summary: `تعديل منتج: ${updated[0].nameAr}`,
        });
        return res.json(updated[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.delete(
    '/api/admin/products/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const deleted = await db.delete(products).where(eq(products.id, id)).returning();
        if (!deleted[0]) return res.status(404).json({ error: 'المنتج غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'product.delete',
          entityType: 'product',
          entityId: id,
          summary: `حذف منتج: ${deleted[0].nameAr}`,
        });
        return res.json({ deleted: true });
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // Case Studies CRUD
  app.get(
    '/api/admin/case-studies',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'analyst']),
    async (_req, res) => {
      try {
        res.json(await listCaseStudies(false));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.post(
    '/api/admin/case-studies',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const parsed = caseStudyMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المشروع غير صالحة.' });
        }
        const inserted = await db.insert(caseStudies).values(parsed.data).returning();
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'case_study.create',
          entityType: 'case_study',
          entityId: inserted[0].id,
          summary: `إضافة دراسة حالة: ${inserted[0].titleAr}`,
        });
        return res.status(201).json(inserted[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.put(
    '/api/admin/case-studies/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const parsed = caseStudyMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المشروع غير صالحة.' });
        }
        const updated = await db
          .update(caseStudies)
          .set({ ...parsed.data, updatedAt: new Date() })
          .where(eq(caseStudies.id, id))
          .returning();
        if (!updated[0]) return res.status(404).json({ error: 'المشروع غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'case_study.update',
          entityType: 'case_study',
          entityId: id,
          summary: `تعديل دراسة حالة: ${updated[0].titleAr}`,
        });
        return res.json(updated[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.delete(
    '/api/admin/case-studies/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const deleted = await db.delete(caseStudies).where(eq(caseStudies.id, id)).returning();
        if (!deleted[0]) return res.status(404).json({ error: 'المشروع غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'case_study.delete',
          entityType: 'case_study',
          entityId: id,
          summary: `حذف دراسة حالة: ${deleted[0].titleAr}`,
        });
        return res.json({ deleted: true });
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // Articles CRUD
  app.get(
    '/api/admin/articles',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'analyst']),
    async (_req, res) => {
      try {
        res.json(await listArticles(false));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.post(
    '/api/admin/articles',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const parsed = articleMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المقال غير صالحة.' });
        }
        const readTimeMinutes = estimateReadTime(parsed.data.contentAr);
        const inserted = await db
          .insert(articles)
          .values({
            ...parsed.data,
            readTimeMinutes,
            publishedAt: parsed.data.status === 'published' ? new Date() : null,
          })
          .returning();
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'article.create',
          entityType: 'article',
          entityId: inserted[0].id,
          summary: `إضافة مقال: ${inserted[0].titleAr}`,
        });
        return res.status(201).json(inserted[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.put(
    '/api/admin/articles/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const parsed = articleMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات المقال غير صالحة.' });
        }
        const readTimeMinutes = estimateReadTime(parsed.data.contentAr);
        const updated = await db
          .update(articles)
          .set({
            ...parsed.data,
            readTimeMinutes,
            publishedAt: parsed.data.status === 'published' ? new Date() : null,
            updatedAt: new Date(),
          })
          .where(eq(articles.id, id))
          .returning();
        if (!updated[0]) return res.status(404).json({ error: 'المقال غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'article.update',
          entityType: 'article',
          entityId: id,
          summary: `تعديل مقال: ${updated[0].titleAr}`,
        });
        return res.json(updated[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.delete(
    '/api/admin/articles/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const deleted = await db.delete(articles).where(eq(articles.id, id)).returning();
        if (!deleted[0]) return res.status(404).json({ error: 'المقال غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'article.delete',
          entityType: 'article',
          entityId: id,
          summary: `حذف مقال: ${deleted[0].titleAr}`,
        });
        return res.json({ deleted: true });
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // FAQs CRUD
  app.get(
    '/api/admin/faqs',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'analyst']),
    async (_req, res) => {
      try {
        res.json(await listFaqs(false));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.post(
    '/api/admin/faqs',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const parsed = faqMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات السؤال غير صالحة.' });
        }
        const inserted = await db.insert(faqs).values(parsed.data).returning();
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'faq.create',
          entityType: 'faq',
          entityId: inserted[0].id,
          summary: `إضافة سؤال شائع: ${inserted[0].questionAr}`,
        });
        return res.status(201).json(inserted[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.put(
    '/api/admin/faqs/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const parsed = faqMutationSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات السؤال غير صالحة.' });
        }
        const updated = await db
          .update(faqs)
          .set({ ...parsed.data, updatedAt: new Date() })
          .where(eq(faqs.id, id))
          .returning();
        if (!updated[0]) return res.status(404).json({ error: 'السؤال غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'faq.update',
          entityType: 'faq',
          entityId: id,
          summary: `تعديل سؤال شائع: ${updated[0].questionAr}`,
        });
        return res.json(updated[0]);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  app.delete(
    '/api/admin/faqs/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف غير صالح.' });
        const deleted = await db.delete(faqs).where(eq(faqs.id, id)).returning();
        if (!deleted[0]) return res.status(404).json({ error: 'السؤال غير موجود.' });
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'faq.delete',
          entityType: 'faq',
          entityId: id,
          summary: `حذف سؤال شائع: ${deleted[0].questionAr}`,
        });
        return res.json({ deleted: true });
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // Site Settings & SEO
  app.get(
    '/api/admin/settings',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    async (_req, res) => {
      try {
        res.json(await getSiteConfig());
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.put(
    '/api/admin/settings',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: AuthRequest, res) => {
      try {
        const parsed = siteConfigSchema.safeParse(req.body);
        if (!parsed.success) {
          return res.status(400).json({ error: parsed.error.issues[0]?.message || 'إعدادات الموقع غير صالحة.' });
        }
        const saved = await saveSiteConfig(parsed.data as SiteConfig, req.dbUser!.uid);
        await recordAuditLog({
          actorUid: req.dbUser!.uid,
          actorEmail: req.dbUser!.email,
          action: 'settings.update',
          entityType: 'site_settings',
          entityId: 'site_config',
          summary: 'تحديث إعدادات الموقع وبيانات التواصل وSEO',
        });
        return res.json(saved);
      } catch (error: any) {
        return res.status(500).json({ error: error.message });
      }
    }
  );

  // Users & RBAC (Super Admin only)
  app.get('/api/admin/users', requireAuth, requireRole(['super_admin']), async (_req, res) => {
    try {
      res.json(await listUsers());
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch('/api/admin/users/:id', requireAuth, requireRole(['super_admin']), async (req: AuthRequest, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id)) return res.status(400).json({ error: 'معرف المستخدم غير صالح.' });
      const parsed = z
        .object({
          role: z.enum(['super_admin', 'admin', 'editor', 'sales', 'analyst']).optional(),
          isActive: z.boolean().optional(),
        })
        .safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: 'بيانات الصلاحية غير صالحة.' });

      if (req.dbUser?.id === id && parsed.data.isActive === false) {
        return res.status(400).json({ error: 'لا يمكنك تعطيل حسابك الحالي.' });
      }

      const updated = await db
        .update(users)
        .set({
          ...(parsed.data.role ? { role: parsed.data.role } : {}),
          ...(parsed.data.isActive !== undefined ? { isActive: parsed.data.isActive } : {}),
          updatedAt: new Date(),
        })
        .where(eq(users.id, id))
        .returning();

      if (!updated[0]) return res.status(404).json({ error: 'المستخدم غير موجود.' });

      await recordAuditLog({
        actorUid: req.dbUser!.uid,
        actorEmail: req.dbUser!.email,
        action: 'user.role.update',
        entityType: 'user',
        entityId: id,
        summary: `تحديث صلاحية ${updated[0].email} إلى ${updated[0].role}`,
      });

      return res.json(updated[0]);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });

  // Audit Logs
  app.get(
    '/api/admin/audit-logs',
    requireAuth,
    requireRole(['super_admin', 'admin', 'analyst']),
    async (_req, res) => {
      try {
        res.json(await listAuditLogs(100));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  // Unknown API route handler
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'نقطة النهاية المطلوبة غير موجودة.' });
  });

  // ---------------------------------------------------------------------------
  // Frontend Serving (Vite dev middleware or static dist in production)
  // ---------------------------------------------------------------------------
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BasmaSoft Platform running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
