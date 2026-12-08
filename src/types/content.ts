export type Lang = 'ar' | 'en';
export type ThemePreference = 'system' | 'light' | 'dark';

export interface BilingualItem {
  ar: string;
  en: string;
}

export interface ProcessStepItem {
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  descriptionAr: string;
  descriptionEn: string;
  category: string;
  iconName: string;
  targetAudienceAr: string;
  targetAudienceEn: string;
  featuresJson: BilingualItem[];
  processStepsJson: ProcessStepItem[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface ProductItem {
  id: number;
  slug: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  summaryAr: string;
  summaryEn: string;
  descriptionAr: string;
  descriptionEn: string;
  category: string;
  externalUrl: string;
  productStatus: 'available' | 'in_development' | 'contact_for_details';
  targetAudienceAr: string;
  targetAudienceEn: string;
  featuresJson: BilingualItem[];
  demoType: 'cardbox' | 'mister-smart' | 'generic';
  seoTitle?: string | null;
  seoDescription?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface CaseStudyItem {
  id: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  clientName: string;
  hideClientIdentity: boolean;
  category: string;
  challengeAr: string;
  challengeEn: string;
  solutionAr: string;
  solutionEn: string;
  scopeAr: string;
  scopeEn: string;
  resultsAr: string;
  resultsEn: string;
  techStackJson: string[];
  consentVerified: boolean;
  isPublished: boolean;
  sortOrder: number;
}

export interface ArticleItem {
  id: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string;
  contentEn: string;
  category: string;
  tagsJson: string[];
  authorName: string;
  readTimeMinutes: number;
  status: 'draft' | 'published' | 'archived';
  seoTitle?: string | null;
  seoDescription?: string | null;
  publishedAt?: string | null;
  createdAt: string;
}

export interface FaqItem {
  id: number;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  scope: 'general' | 'service' | 'product';
  scopeSlug?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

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

export interface AdminUserProfile {
  id: number;
  uid: string;
  email: string;
  displayName: string | null;
  photoUrl: string | null;
  role: 'super_admin' | 'admin' | 'editor' | 'sales' | 'analyst';
  isActive: boolean;
  createdAt: string;
}

export interface LeadItem {
  id: number;
  referenceCode: string;
  type: 'contact' | 'project_request' | 'solution_lab' | 'product_inquiry';
  status: 'new' | 'reviewing' | 'contacted' | 'needs_info' | 'quoted' | 'negotiating' | 'won' | 'closed';
  fullName: string;
  companyName?: string | null;
  phone: string;
  email?: string | null;
  preferredContact: string;
  serviceSlug?: string | null;
  productSlug?: string | null;
  projectType?: string | null;
  subject: string;
  details: string;
  briefJson?: Record<string, unknown> | null;
  sourcePage?: string | null;
  assignedToUid?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LeadNoteItem {
  id: number;
  leadId: number;
  authorUid: string;
  authorEmail: string;
  note: string;
  createdAt: string;
}

export interface AuditLogItem {
  id: number;
  actorUid: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary: string;
  createdAt: string;
}

export interface BootstrapPayload {
  config: SiteConfig;
  services: ServiceItem[];
  products: ProductItem[];
  caseStudies: CaseStudyItem[];
  articles: ArticleItem[];
  faqs: FaqItem[];
}
