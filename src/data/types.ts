export type CategorySlug =
  | 'spinal-care'
  | 'joint-rehab'
  | 'neuro-rehab'
  | 'sports-rehab'
  | 'post-operative'
  | 'geriatric-care';

export type SvgVariant =
  | 'lower-back-pain'
  | 'slip-disc'
  | 'sciatica'
  | 'cervical-spondylosis'
  | 'tech-neck'
  | 'muscle-strain'
  | 'knee-oa'
  | 'frozen-shoulder'
  | 'meniscus-injury'
  | 'hip-ankle-wrist'
  | 'stroke-recovery'
  | 'parkinsons'
  | 'bells-palsy'
  | 'peripheral-neuropathy'
  | 'acl-mcl'
  | 'rotator-cuff'
  | 'runners-knee'
  | 'tennis-elbow-achilles'
  | 'tkr-knee'
  | 'thr-hip'
  | 'spine-orif'
  | 'senior-balance'
  | 'osteoporosis'
  | 'post-hospital-rehab'
  | 'hub-spinal'
  | 'hub-joint'
  | 'hub-neuro'
  | 'hub-sports'
  | 'hub-postop'
  | 'hub-geriatric';

export interface InlineSegment {
  text: string;
  linkSlug?: string;
  linkLabel?: string;
}

export interface H5Block {
  h5: string;
  paragraphs: string[];
  bullets?: string[];
  link?: { label: string; slug: string; context: string };
}

export interface H4Block {
  h4: string;
  intro: string;
  h5Items: H5Block[];
}

export interface H3Block {
  h3: string;
  intro: string;
  bullets?: string[];
  link?: { label: string; slug: string; context: string };
  h4Items?: H4Block[];
}

export interface H2Section {
  id: string;
  h2: string;
  intro: string;
  link?: { label: string; slug: string; context: string };
  h3Items: H3Block[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SymptomRow {
  symptom: string;
  location: string;
  trigger: string;
  physioFocus: string;
}

export interface RehabPhase {
  phase: string;
  timeframe: string;
  goal: string;
  interventions: string;
}

export interface ConditionPage {
  slug: string;
  canonicalPath: string;
  category: CategorySlug;
  categoryName: string;
  categoryHubPath: string;
  svg: SvgVariant;
  svgAlt: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  readTime: string;
  typicalSessions: string;
  recoveryWindow: string;
  h1: string;
  heroSummary: string;
  quickFacts: { label: string; value: string }[];
  symptomTable: SymptomRow[];
  redFlags: string[];
  rehabPhases: RehabPhase[];
  sections: H2Section[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  searchIntentSummary: string;
}

export interface CategoryHub {
  slug: CategorySlug;
  path: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  svg: SvgVariant;
  svgAlt: string;
  h1: string;
  lead: string;
  whyHomeCare: string;
  conditionsListed: { title: string; detail: string; linkedSlug: string }[];
  careProcess: { step: string; title: string; detail: string }[];
  relatedHubSlugs: CategorySlug[];
}
