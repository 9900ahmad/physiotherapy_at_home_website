import { EXPANDED_CONDITIONS } from './conditionsExpanded';
import { GERIATRIC_CONDITIONS } from './conditionsGeriatric';
import { JOINT_CONDITIONS } from './conditionsJoint';
import { NEURO_CONDITIONS } from './conditionsNeuro';
import { POSTOP_CONDITIONS } from './conditionsPostOp';
import { SPINAL_CONDITIONS } from './conditionsSpinal';
import { SPORTS_CONDITIONS } from './conditionsSports';
import type { CategorySlug, ConditionPage } from './types';

export const ALL_CONDITIONS: ConditionPage[] = [
  ...SPINAL_CONDITIONS,
  ...JOINT_CONDITIONS,
  ...NEURO_CONDITIONS,
  ...SPORTS_CONDITIONS,
  ...POSTOP_CONDITIONS,
  ...GERIATRIC_CONDITIONS,
  ...EXPANDED_CONDITIONS,
];

export function getConditionBySlug(slug: string): ConditionPage | undefined {
  return ALL_CONDITIONS.find((c) => c.slug === slug);
}

export function getConditionByPath(path: string): ConditionPage | undefined {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return ALL_CONDITIONS.find((c) => c.slug === clean);
}

export function getConditionsByCategory(category: CategorySlug): ConditionPage[] {
  return ALL_CONDITIONS.filter((c) => c.category === category);
}

export const SOUTH_DELHI_LOCALITIES = [
  { name: 'Greater Kailash (GK I & II)', response: 'Same-day home visits', note: 'Full spine, knee OA, post-TKR & senior rehab coverage.' },
  { name: 'Defence Colony & Jangpura', response: 'Same-day home visits', note: 'Popular for desk ergonomics, sciatica, and neuro-rehab.' },
  { name: 'Hauz Khas & Green Park', response: 'Same-day home visits', note: 'Sports runners, ACL/rotator cuff, and orthopedic care.' },
  { name: 'Saket & Panchsheel Park', response: 'Same-day home visits', note: 'Close post-op discharge coordination after TKR/THR & spine surgery.' },
  { name: 'Vasant Vihar & Vasant Kunj', response: 'Next-day & same-day', note: 'Dedicated senior fall-prevention, stroke, and joint mobility visits.' },
  { name: 'Safdarjung Enclave & SDA', response: 'Same-day home visits', note: 'Morning and evening 1-on-1 slots for working professionals.' },
  { name: 'Lajpat Nagar & Amar Colony', response: 'Same-day home visits', note: 'Affordable home packages for cervical, back, and arthritis care.' },
  { name: 'Malviya Nagar & Shivalik', response: 'Same-day home visits', note: 'Sports injury, plantar fasciitis, and post-fracture ORIF rehab.' },
  { name: 'Chittaranjan Park & Alaknanda', response: 'Same-day home visits', note: 'Senior-friendly geriatric care, Parkinson’s, and joint stiffness.' },
  { name: 'Kalkaji & Nehru Enclave', response: 'Same-day home visits', note: 'Post-hospitalization stamina rebuilding and Bell’s palsy care.' },
  { name: 'Sarita Vihar & Jasola', response: 'Scheduled home visits', note: 'Post-surgical ortho discharge and neurological recovery support.' },
  { name: 'New Friends Colony & Maharani Bagh', response: 'Same-day home visits', note: 'Private 1-on-1 spinal decompression and long-term senior wellness.' },
];
