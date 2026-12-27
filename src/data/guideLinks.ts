import { ALL_CONDITIONS, getConditionBySlug } from './conditionsIndex';
import type { ConditionSummary } from './conditionsIndex';

// Hand-authored navigation for patient intent. Links do not imply equivalent
// diagnoses or interchangeable treatment. Every target is a real condition URL.
type LinkSpec = { slug: string; label: string; context: string };
const link = (slug: string, label: string, context: string): LinkSpec => ({slug,label,context});
export const CONTEXT_GUIDE_LINKS: Record<string, readonly LinkSpec[]> = {
  'sciatica-treatment-south-delhi': [
    link('lower-back-pain-treatment-south-delhi','lower back pain guidance','If back discomfort is your main concern rather than leg symptoms, compare the sections in our'),
    link('slip-disc-physiotherapy-at-home','slip disc and imaging guide','If a scan has mentioned a disc bulge, read the'),
    link('peripheral-neuropathy-gbs-rehab','peripheral neuropathy guide','For medically assessed numbness or weakness unrelated to the back, explore the'),
  ],
  'lower-back-pain-treatment-south-delhi': [
    link('sciatica-treatment-south-delhi','sciatica and leg pain guide','When leg pain or tingling is part of your difficulty, read the'),
    link('muscle-strain-ligament-sprain-rehab','muscle strain recovery guide','If the difficulty began with a lifting injury, explore the'),
    link('osteoporosis-physiotherapy-at-home','osteoporosis movement and safety guide','People with a known osteoporosis diagnosis should also consult the'),
  ],
  'slip-disc-physiotherapy-at-home': [
    link('sciatica-treatment-south-delhi','sciatica assessment guide','For leg symptoms that need assessment, explore the'),
    link('lower-back-pain-treatment-south-delhi','back pain home recovery guide','For everyday sitting, walking and lifting concerns, read the'),
    link('spine-surgery-physiotherapy-at-home','post-spine surgery rehabilitation guide','If you have already had spinal surgery, follow your discharge instructions and consult the'),
  ],
  'cervical-spondylosis-physiotherapy': [
    link('tech-neck-posture-pain-treatment','desk-related neck pain guide','For discomfort during prolonged screen work, see the'),
    link('rotator-cuff-shoulder-injury-rehab','shoulder pain and rotator cuff guide','If reaching or lifting the arm is the main difficulty, compare the'),
    link('spinal-cord-injury-physiotherapy','specialist spinal cord injury rehabilitation guide','For people with an independently diagnosed spinal cord injury under specialist care, read the'),
  ],
  'tech-neck-posture-pain-treatment': [
    link('cervical-spondylosis-physiotherapy','cervical spondylosis guide','If a clinician has identified cervical spondylosis or arm nerve symptoms, see the'),
    link('rotator-cuff-shoulder-injury-rehab','shoulder movement assessment guide','For painful reaching or lifting, see the'),
    link('tennis-golfers-elbow-physiotherapy','elbow and gripping difficulty guide','If repetitive computer or tool use mainly affects the elbow, explore the'),
  ],
  'muscle-strain-ligament-sprain-rehab': [
    link('acl-mcl-ligament-tear-rehab','knee and ankle ligament rehabilitation guide','For instability after a ligament injury, explore the'),
    link('hip-ankle-wrist-joint-pain-physio','hip, ankle and wrist pain guide','If pain centers on one of these joints, compare the'),
    link('fracture-fixation-orif-rehab','fracture fixation recovery guide','If a fracture has already been medically diagnosed and treated, consult the'),
  ],
  'knee-osteoarthritis-physiotherapy': [
    link('age-related-joint-stiffness-care','age-related joint stiffness guide','If stiffness affects several joints or morning routines, see the'),
    link('senior-balance-fall-prevention-physio','balance and fall prevention guide','For difficulty with stairs, chair transfers and walking confidence, see the'),
    link('knee-replacement-tkr-physiotherapy','knee replacement recovery guide','If knee replacement has already been planned or performed, read the'),
  ],
  'frozen-shoulder-treatment-at-home': [
    link('rotator-cuff-shoulder-injury-rehab','rotator cuff and shoulder pain guide','For a different presentation involving pain with reaching or weakness, compare the'),
    link('cervical-spondylosis-physiotherapy','neck and arm symptom guide','If neck or arm symptoms are also part of the difficulty, read the'),
    link('shoulder-surgery-bankart-rehab','post-shoulder surgery guide','After a shoulder repair, use the surgeon’s instructions rather than a general exercise plan; see the'),
  ],
  'ligament-meniscus-injury-rehab': [
    link('acl-mcl-ligament-tear-rehab','ACL and MCL injury rehabilitation guide','If the treating clinician has identified an ACL or MCL injury, see the'),
    link('runners-knee-shin-splints-treatment','runner’s knee and shin pain guide','For symptoms associated with running rather than a clear twisting injury, compare the'),
    link('knee-osteoarthritis-physiotherapy','knee arthritis guide','For ongoing joint stiffness and walking difficulty with known arthritis, see the'),
  ],
  'hip-ankle-wrist-joint-pain-physio': [
    link('achilles-tendinitis-plantar-fasciitis-rehab','heel pain and Achilles rehabilitation guide','When the main concern is heel or Achilles pain, read the'),
    link('tennis-golfers-elbow-physiotherapy','elbow pain and gripping guide','When discomfort is centered around the elbow during gripping, see the'),
    link('hip-replacement-thr-physiotherapy','hip replacement recovery guide','If a hip replacement has already taken place, use the'),
  ],
  'stroke-recovery-physiotherapy-at-home': [
    link('senior-balance-fall-prevention-physio','fall prevention and mobility guide','For adapting everyday home mobility and fall hazards, read the'),
    link('bells-palsy-facial-physiotherapy','medically diagnosed Bell’s palsy guide','For facial weakness only after a clinician has ruled out stroke and diagnosed Bell’s palsy, see the'),
    link('spinal-cord-injury-physiotherapy','spinal cord injury rehabilitation guide','For a separate, confirmed spinal cord injury diagnosis, explore the'),
  ],
  'parkinsons-disease-physiotherapy': [
    link('senior-balance-fall-prevention-physio','balance and home fall prevention guide','For walking safety, turning and home obstacles, see the'),
    link('sarcopenia-muscle-weakness-rehab','older adult muscle weakness guide','If loss of strength is an additional assessed concern, read the'),
    link('post-hospitalization-elderly-rehab','post-hospital mobility recovery guide','If a hospital stay has also affected function, see the'),
  ],
  'bells-palsy-facial-physiotherapy': [
    link('stroke-recovery-physiotherapy-at-home','stroke recovery guide','For patients with a medically confirmed stroke who are already in rehabilitation, use the'),
    link('peripheral-neuropathy-gbs-rehab','neurological weakness and neuropathy guide','For a separate diagnosis involving peripheral nerves or Guillain-Barré syndrome, read the'),
  ],
  'peripheral-neuropathy-gbs-rehab': [
    link('senior-balance-fall-prevention-physio','balance and safe walking guide','For fall risk and walking support after medical assessment, see the'),
    link('spinal-cord-injury-physiotherapy','specialist spinal cord rehabilitation guide','For confirmed spinal cord injury rather than peripheral nerve disease, read the'),
    link('bells-palsy-facial-physiotherapy','Bell’s palsy patient guide','For a distinct, medically diagnosed facial nerve palsy, see the'),
  ],
  'acl-mcl-ligament-tear-rehab': [
    link('ligament-meniscus-injury-rehab','meniscus and knee ligament injury guide','For catching, locking or other knee injury concerns, compare the'),
    link('muscle-strain-ligament-sprain-rehab','sprain and strain rehabilitation guide','For more general soft-tissue injury planning, read the'),
    link('runners-knee-shin-splints-treatment','return-to-running symptom guide','For thinking about a gradual return to running after appropriate clearance, see the'),
  ],
  'rotator-cuff-shoulder-injury-rehab': [
    link('frozen-shoulder-treatment-at-home','frozen shoulder stiffness guide','If marked stiffness is the main issue, compare the'),
    link('shoulder-surgery-bankart-rehab','rotator cuff or Bankart repair recovery guide','After a surgical repair, follow the specific precautions in your discharge plan and see the'),
    link('cervical-spondylosis-physiotherapy','neck and arm symptoms guide','If neck or arm nerve symptoms occur as well, read the'),
  ],
  'runners-knee-shin-splints-treatment': [
    link('achilles-tendinitis-plantar-fasciitis-rehab','Achilles and heel pain guide','If symptoms are mainly around the heel or back of the ankle, explore the'),
    link('ligament-meniscus-injury-rehab','knee meniscus injury guide','If the knee symptoms began after a twist with catching or swelling, see the'),
    link('acl-mcl-ligament-tear-rehab','ligament injury rehabilitation guide','If a ligament injury has been diagnosed, read the'),
  ],
  'knee-replacement-tkr-physiotherapy': [
    link('knee-osteoarthritis-physiotherapy','knee arthritis and movement guide','For pre-operative arthritis information, read the'),
    link('senior-balance-fall-prevention-physio','fall prevention and transfer safety guide','For home safety alongside your surgeon’s specific restrictions, see the'),
    link('post-hospitalization-elderly-rehab','post-hospital strength and mobility guide','If reduced stamina after admission is also a concern, read the'),
  ],
  'hip-replacement-thr-physiotherapy': [
    link('hip-ankle-wrist-joint-pain-physio','hip and other joint pain guide','For non-surgical joint discomfort, browse the'),
    link('senior-balance-fall-prevention-physio','home walking and fall prevention guide','For practical home safety alongside your prescribed precautions, see the'),
    link('knee-replacement-tkr-physiotherapy','knee replacement rehabilitation guide','For a family member recovering from knee rather than hip replacement, use the'),
  ],
  'spine-surgery-physiotherapy-at-home': [
    link('slip-disc-physiotherapy-at-home','disc-related symptom guide','For non-operative disc symptom information, read the'),
    link('spinal-cord-injury-physiotherapy','spinal cord injury specialist rehabilitation guide','If your operation followed a confirmed spinal cord injury, see the'),
    link('fracture-fixation-orif-rehab','fracture fixation rehabilitation guide','If surgery was for a fracture, discuss the procedure-specific restrictions and read the'),
  ],
  'senior-balance-fall-prevention-physio': [
    link('sarcopenia-muscle-weakness-rehab','senior muscle strength and mobility guide','If weakness affects standing or walking, see the'),
    link('osteoporosis-physiotherapy-at-home','osteoporosis and fracture prevention guide','If bone fragility is a concern, read the'),
    link('age-related-joint-stiffness-care','joint stiffness in older adults guide','If stiffness limits everyday walking or transfers, see the'),
  ],
  'osteoporosis-physiotherapy-at-home': [
    link('senior-balance-fall-prevention-physio','fall prevention guide','For home hazards and safe walking support, read the'),
    link('fracture-fixation-orif-rehab','fracture recovery after fixation guide','If a fracture has already been treated, read the'),
    link('sarcopenia-muscle-weakness-rehab','senior weakness and strengthening guide','For individually assessed strength and mobility goals, see the'),
  ],
  'post-hospitalization-elderly-rehab': [
    link('sarcopenia-muscle-weakness-rehab','muscle weakness rehabilitation guide','If difficulty rising from chairs or carrying objects persists, see the'),
    link('senior-balance-fall-prevention-physio','older adult fall prevention guide','For safe walking and assessing the home, see the'),
    link('stroke-recovery-physiotherapy-at-home','stroke rehabilitation after discharge','If admission was due to a stroke, consult the'),
  ],
  'age-related-joint-stiffness-care': [
    link('knee-osteoarthritis-physiotherapy','knee arthritis stair and walking guide','If knee stiffness and confirmed osteoarthritis affect mobility, read the'),
    link('hip-ankle-wrist-joint-pain-physio','hip, ankle and wrist joint pain guide','If discomfort is localized to a particular joint, compare the'),
    link('sarcopenia-muscle-weakness-rehab','senior muscle weakness guide','If weakness accompanies stiffness, see the'),
  ],
  'spinal-cord-injury-physiotherapy': [
    link('spine-surgery-physiotherapy-at-home','post-spine surgery precautions and recovery guide','If spinal surgery has also taken place, follow the surgical restrictions and read the'),
    link('post-hospitalization-elderly-rehab','post-hospital functional recovery guide','For broader discharge planning where appropriate, see the'),
    link('peripheral-neuropathy-gbs-rehab','peripheral nerve and GBS rehabilitation guide','For separately diagnosed peripheral nerve disease rather than a spinal cord injury, read the'),
  ],
  'tennis-golfers-elbow-physiotherapy': [
    link('hip-ankle-wrist-joint-pain-physio','wrist and joint pain guide','For wrist symptoms when gripping or carrying, explore the'),
    link('tech-neck-posture-pain-treatment','desk work and neck pain guide','For work routines affecting the neck or upper back, see the'),
    link('rotator-cuff-shoulder-injury-rehab','shoulder pain and reaching guide','If shoulder tasks are also difficult, explore the'),
  ],
  'achilles-tendinitis-plantar-fasciitis-rehab': [
    link('runners-knee-shin-splints-treatment','running-related knee and shin pain guide','For additional concerns during running, see the'),
    link('hip-ankle-wrist-joint-pain-physio','ankle and joint assessment guide','If the ankle joint is the main concern, read the'),
    link('muscle-strain-ligament-sprain-rehab','soft tissue injury guide','For a separate sprain or strain after an injury, see the'),
  ],
  'shoulder-surgery-bankart-rehab': [
    link('rotator-cuff-shoulder-injury-rehab','non-operative rotator cuff guide','For shoulder pain without an operation, read the'),
    link('frozen-shoulder-treatment-at-home','frozen shoulder guide','For medically diagnosed frozen shoulder outside a post-operative protocol, see the'),
    link('fracture-fixation-orif-rehab','fracture fixation and cast recovery guide','If the procedure was fracture fixation, use the applicable surgical restrictions and read the'),
  ],
  'fracture-fixation-orif-rehab': [
    link('osteoporosis-physiotherapy-at-home','osteoporosis and safe movement guide','For a known bone fragility diagnosis, see the'),
    link('shoulder-surgery-bankart-rehab','shoulder operation recovery guide','For separate cuff or Bankart surgery, read the'),
    link('muscle-strain-ligament-sprain-rehab','sprain and strain guide','For a clinician-confirmed soft tissue injury without a fracture, see the'),
  ],
  'sarcopenia-muscle-weakness-rehab': [
    link('age-related-joint-stiffness-care','age-related joint stiffness guide','If stiffness also affects everyday activity, see the'),
    link('senior-balance-fall-prevention-physio','balance and fall prevention guide','For improving home movement safety, read the'),
    link('post-hospitalization-elderly-rehab','post-hospital elderly rehabilitation guide','For weakness after a hospital stay, read the'),
  ],
};

export function getContextGuideLinks(slug: string) {
  return (CONTEXT_GUIDE_LINKS[slug] ?? []).map(spec => {
    const target = getConditionBySlug(spec.slug);
    if (!target || target.slug === slug) throw new Error('Invalid contextual link: '+slug+' → '+spec.slug);
    return {...spec, target};
  });
}

// Keep contextual reading links separate from the related-guides cards. Prioritize
// reciprocal relationships; retain existing editorial links, not all pages blindly.
export function getAdditionalGuideLinks(page: ConditionSummary): ConditionSummary[] {
  const used = new Set(getContextGuideLinks(page.slug).map(c => c.slug));
  const reciprocal = ALL_CONDITIONS.filter(p => CONTEXT_GUIDE_LINKS[p.slug]?.some(s=>s.slug===page.slug)).map(p=>p.slug);
  const ordered = [...new Set([...reciprocal, ...page.relatedSlugs])];
  return ordered.filter(slug=>slug!==page.slug && !used.has(slug)).map(getConditionBySlug)
    .filter((p): p is ConditionSummary=>!!p).slice(0,5);
}

// Navigation labels describe where to go, not what condition a symptom proves.
export const CONDITION_PATHWAYS = [
  {title:'Sitting, bending or neck movement', slugs:['lower-back-pain-treatment-south-delhi','sciatica-treatment-south-delhi','cervical-spondylosis-physiotherapy']},
  {title:'Stairs, walking or getting out of a chair', slugs:['knee-osteoarthritis-physiotherapy','hip-ankle-wrist-joint-pain-physio','senior-balance-fall-prevention-physio']},
  {title:'Lifting the arm, reaching or gripping', slugs:['frozen-shoulder-treatment-at-home','rotator-cuff-shoulder-injury-rehab','tennis-golfers-elbow-physiotherapy']},
  {title:'Recovery after hospital or surgery', slugs:['knee-replacement-tkr-physiotherapy','hip-replacement-thr-physiotherapy','post-hospitalization-elderly-rehab']},
  {title:'Neurological care after medical diagnosis', slugs:['stroke-recovery-physiotherapy-at-home','parkinsons-disease-physiotherapy','peripheral-neuropathy-gbs-rehab']},
  {title:'Training, running or injuries', slugs:['acl-mcl-ligament-tear-rehab','runners-knee-shin-splints-treatment','achilles-tendinitis-plantar-fasciitis-rehab']},
];
