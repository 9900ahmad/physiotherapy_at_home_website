import { HUB_GUIDES } from './patientGuides';
import type { CategoryHub } from './types';

export const CATEGORY_HUBS: CategoryHub[] = ([
  {
    slug: 'spinal-care',
    path: '/spinal-physiotherapy-south-delhi/',
    name: 'Spinal & Back Pain Care',
    shortName: 'Spinal Care',
    metaTitle: 'Spinal & Back Pain Physiotherapy at Home in South Delhi',
    metaDescription:
      'Certified 1-on-1 spinal physiotherapy at home across South Delhi for lower back pain, slip disc, sciatica, cervical spondylosis, tech neck, and muscle strains.',
    svg: 'hub-spinal',
    svgAlt: 'Lateral lumbar and cervical spinal alignment diagram showing load distribution',
    h1: 'Spinal & Back Pain Physiotherapy at Home in South Delhi',
    lead: 'Persistent neck stiffness or lower back pain can make sitting, sleeping, or bending exhausting. Travelling through Delhi traffic to a clinic often aggravates spinal pain further. We bring certified, evidence-based spinal care directly to your doorstep across South Delhi.',
    whyHomeCare:
      'Spinal pain reacts poorly to bumpy commutes, hard clinic waiting-room chairs, and rushed 15-minute group sessions. During a home visit, your physiotherapist assesses the exact mattress, work chair, and sofa height driving your symptoms—then applies targeted manual therapy, nerve gliding, and core stabilization in your own living space.',
    conditionsListed: [
      {
        title: 'Lower Back Pain (Lumbago)',
        detail: 'Acute muscle spasms, chronic aching, disc-related stiffness, and morning rigidity.',
        linkedSlug: 'lower-back-pain-treatment-south-delhi',
      },
      {
        title: 'Slip Disc / Herniated Disc',
        detail: 'Safe, progressive spinal decompression, directional preference therapy, and core stabilization.',
        linkedSlug: 'slip-disc-physiotherapy-at-home',
      },
      {
        title: 'Sciatica & Radiating Nerve Pain',
        detail: 'Targeted nerve mobilization to relieve shooting pain, tingling, or numbness down the leg.',
        linkedSlug: 'sciatica-treatment-south-delhi',
      },
      {
        title: 'Cervical Spondylosis',
        detail: 'Relief from age-related neck wear and tear, cervicogenic dizziness, and radiating arm pain.',
        linkedSlug: 'cervical-spondylosis-physiotherapy',
      },
      {
        title: 'Posture-Related Pain ("Tech Neck")',
        detail: 'Correction for desk-job strain, rounded shoulders, forward head posture, and upper back tightness.',
        linkedSlug: 'tech-neck-posture-pain-treatment',
      },
      {
        title: 'Muscle Strains & Ligament Sprains',
        detail: 'Structured recovery from sudden lifting pulls, twisting injuries, and paraspinal spasms.',
        linkedSlug: 'muscle-strain-ligament-sprain-rehab',
      },
    ],
    careProcess: [
      {
        step: '01',
        title: 'Root-Cause Spinal & Neural Assessment',
        detail: 'Dermatome, reflex, straight-leg raise, and movement screening at home to distinguish disc, facet, nerve, or muscular pain.',
      },
      {
        step: '02',
        title: 'Hands-On Decompression & Pain Relief',
        detail: 'Gentle joint mobilization, soft-tissue release, neural sliders, and thermal or TENS relief tailored to your irritability level.',
      },
      {
        step: '03',
        title: 'Active Core & Ergonomic Retraining',
        detail: 'Deep stabilizer conditioning and workstation/sleeping setup adjustments to prevent recurring flare-ups without relying on painkillers.',
      },
    ],
    relatedHubSlugs: ['joint-rehab', 'post-operative', 'neuro-rehab'],
  },
  {
    slug: 'joint-rehab',
    path: '/joint-orthopedic-physiotherapy-south-delhi/',
    name: 'Joint & Orthopedic Rehabilitation',
    shortName: 'Joint Rehab',
    metaTitle: 'Joint & Orthopedic Physiotherapy at Home in South Delhi',
    metaDescription:
      'Doorstep 1-on-1 joint rehabilitation across South Delhi for knee osteoarthritis, frozen shoulder, meniscus injuries, runner’s knee, hip, ankle, and wrist pain.',
    svg: 'hub-joint',
    svgAlt: 'Knee joint cartilage and articulating femur-tibia diagram',
    h1: 'Joint & Orthopedic Rehabilitation at Home in South Delhi',
    lead: 'Chronic knee pain, frozen shoulder, or stiff joints turn climbing stairs, rising from a chair, and evening walks into daily hurdles. Travelling to a clinic with swollen or aching joints adds unnecessary strain. We deliver certified 1-on-1 joint rehabilitation right at home across South Delhi.',
    whyHomeCare:
      'Joint rehabilitation succeeds when strength training mirrors real daily movements—your actual staircase, kitchen counter height, dining chair, and bedroom floor. One-on-one home sessions remove commute stress so joints enter each session calm, warm, and ready to build load tolerance.',
    conditionsListed: [
      {
        title: 'Knee Osteoarthritis (OA)',
        detail: 'Non-surgical management to reduce stiffness, ease weight-bearing pain, and slow further joint wear.',
        linkedSlug: 'knee-osteoarthritis-physiotherapy',
      },
      {
        title: 'Frozen Shoulder (Adhesive Capsulitis)',
        detail: 'Stage-matched capsular mobilization and progressive stretching to restore overhead reach and sleep comfort.',
        linkedSlug: 'frozen-shoulder-treatment-at-home',
      },
      {
        title: 'Ligament & Meniscus Injuries',
        detail: 'Targeted strengthening and proprioceptive stability training for knee sprains and meniscus tears.',
        linkedSlug: 'ligament-meniscus-injury-rehab',
      },
      {
        title: 'Patellofemoral Pain (Runner’s Knee)',
        detail: 'Tracking correction, hip abductor control, and quadriceps conditioning for anterior knee pain.',
        linkedSlug: 'runners-knee-shin-splints-treatment',
      },
      {
        title: 'Hip, Ankle & Wrist Joint Pain',
        detail: 'Customized therapy for hip arthritis, tendinitis, plantar fasciitis, and repetitive strain injuries.',
        linkedSlug: 'hip-ankle-wrist-joint-pain-physio',
      },
      {
        title: 'Age-Related Joint Stiffness & Swelling',
        detail: 'Safe, low-impact movement plans that keep synovial joints lubricated, flexible, and resilient.',
        linkedSlug: 'age-related-joint-stiffness-care',
      },
    ],
    careProcess: [
      {
        step: '01',
        title: 'Joint Range & Biomechanical Mapping',
        detail: 'Goniometer range testing, load tolerance checks, and gait or stair mechanics assessment in your home.',
      },
      {
        step: '02',
        title: 'Mobility & Swelling Management',
        detail: 'Graded joint glides, gentle stretching, lymphatic drainage techniques, and pain-calming isometric holds.',
      },
      {
        step: '03',
        title: 'Progressive Strength & Function',
        detail: 'Resistance band, sit-to-stand, and balance progressions that restore durable joint support for everyday life.',
      },
    ],
    relatedHubSlugs: ['sports-rehab', 'post-operative', 'geriatric-care'],
  },
  {
    slug: 'neuro-rehab',
    path: '/neurological-physiotherapy-south-delhi/',
    name: 'Neurological Rehabilitation',
    shortName: 'Neuro Rehab',
    metaTitle: 'Neurological Physiotherapy at Home in South Delhi',
    metaDescription:
      'Specialized 1-on-1 neuro physiotherapy at home in South Delhi for stroke recovery, Parkinson’s disease, spinal cord injury, Bell’s palsy, neuropathy, and balance disorders.',
    svg: 'hub-neuro',
    svgAlt: 'Neurological motor cortex and spinal recovery pathway illustration',
    h1: 'Neurological Physiotherapy at Home in South Delhi',
    lead: 'Recovering from a stroke, nerve injury, or chronic neurological condition takes patience, repetition, and specialized clinical guidance. Transporting someone with limited mobility or balance challenges to an outpatient clinic can be exhausting and unsafe. We bring calm, 1-on-1 neuro-rehabilitation directly to your home.',
    whyHomeCare:
      'Neuroplasticity—the brain and nervous system’s ability to rewire—thrives on frequent, task-specific practice inside a familiar environment. Practicing bed transfers, bathroom mobility, kitchen reach, and hallway walking at home translates directly into real independence and lowers caregiver strain.',
    conditionsListed: [
      {
        title: 'Stroke Recovery (Paralysis / Hemiplegia)',
        detail: 'Structured neuro-rehab to restore arm and leg movement, reduce spasticity, and regain walking confidence.',
        linkedSlug: 'stroke-recovery-physiotherapy-at-home',
      },
      {
        title: 'Parkinson’s Disease',
        detail: 'Amplitude training, rhythmic gait cueing, balance exercises, and posture drills to reduce freezing episodes.',
        linkedSlug: 'parkinsons-disease-physiotherapy',
      },
      {
        title: 'Bell’s Palsy (Facial Paralysis)',
        detail: 'Gentle facial muscle retraining, mirror feedback, soft-tissue massage, and selective nerve stimulation.',
        linkedSlug: 'bells-palsy-facial-physiotherapy',
      },
      {
        title: 'Peripheral Neuropathy, GBS & Nerve Injuries',
        detail: 'Rehabilitation for Guillain-Barré Syndrome, foot drop, and nerve compression.',
        linkedSlug: 'peripheral-neuropathy-gbs-rehab',
      },
      {
        title: 'Spinal Cord Injuries',
        detail: 'Progressive strengthening, bed-to-wheelchair transfer training, and mobility support.',
        linkedSlug: 'spinal-cord-injury-physiotherapy',
      },
      {
        title: 'Balance Disorders & Fall Prevention',
        detail: 'Vestibular habituation and coordination exercises to reduce dizziness, unsteadiness, and ataxia.',
        linkedSlug: 'senior-balance-fall-prevention-physio',
      },
    ],
    careProcess: [
      {
        step: '01',
        title: 'Neuro-Functional & Home Safety Audit',
        detail: 'Tone, spasticity, sensory, balance, and transfer assessment alongside family caregiver guidance.',
      },
      {
        step: '02',
        title: 'Task-Specific Neuroplastic Repetition',
        detail: 'High-value guided movement retraining for reaching, standing, stepping, facial control, and gait symmetry.',
      },
      {
        step: '03',
        title: 'Caregiver Coaching & Progression',
        detail: 'Clear between-session routines, safe transfer techniques, and adaptive aid recommendations.',
      },
    ],
    relatedHubSlugs: ['geriatric-care', 'spinal-care', 'post-operative'],
  },
  {
    slug: 'sports-rehab',
    path: '/sports-injury-physiotherapy-south-delhi/',
    name: 'Sports Injury Rehabilitation',
    shortName: 'Sports Rehab',
    metaTitle: 'Sports Injury Physiotherapy at Home in South Delhi',
    metaDescription:
      'Return-to-sport 1-on-1 home physiotherapy across South Delhi for ACL/MCL tears, rotator cuff injuries, runner’s knee, shin splints, tennis elbow, and Achilles tendinitis.',
    svg: 'hub-sports',
    svgAlt: 'Knee cruciate ligament ACL and MCL athletic injury diagram',
    h1: 'Sports Injury Rehabilitation at Home in South Delhi',
    lead: 'Whether you are a competitive athlete, a strength-training regular, or a weekend runner, a sudden injury can sideline you for weeks if mismanaged. Resting alone or pushing through pain often causes recurring strains and lingering instability. We bring structured 1-on-1 sports rehab straight to your doorstep across South Delhi.',
    whyHomeCare:
      'Smart sports rehab relies on precise load progression—bands, dumbbells, step platforms, and movement video review—not oversized clinic machines. Home sessions keep early recovery consistent so you rebuild tendon capacity, power, and sport-specific control on schedule.',
    conditionsListed: [
      {
        title: 'ACL, MCL & Ankle Ligament Tears',
        detail: 'Non-surgical stability rehab and post-reconstruction return-to-run progressions.',
        linkedSlug: 'acl-mcl-ligament-tear-rehab',
      },
      {
        title: 'Rotator Cuff & Shoulder Injuries',
        detail: 'Scapular control and cuff loading for swimmers, cricketers, badminton players, and lifters.',
        linkedSlug: 'rotator-cuff-shoulder-injury-rehab',
      },
      {
        title: 'Runner’s Knee & Shin Splints',
        detail: 'Biomechanical correction, cadence tuning, and load management for overuse running injuries.',
        linkedSlug: 'runners-knee-shin-splints-treatment',
      },
      {
        title: 'Tennis Elbow & Golfer’s Elbow',
        detail: 'Pain-relief therapy and eccentric strengthening for forearm tendonitis.',
        linkedSlug: 'tennis-golfers-elbow-physiotherapy',
      },
      {
        title: 'Achilles Tendinitis & Plantar Fasciitis',
        detail: 'Progressive loading and footwear protocols for heel and ankle cord pain.',
        linkedSlug: 'achilles-tendinitis-plantar-fasciitis-rehab',
      },
      {
        title: 'Hamstring, Calf & Groin Muscle Pulls',
        detail: 'Grade-appropriate tissue healing and return-to-sprint strength benchmarks.',
        linkedSlug: 'muscle-strain-ligament-sprain-rehab',
      },
    ],
    careProcess: [
      {
        step: '01',
        title: 'Movement Screen & Tissue Diagnosis',
        detail: 'Special orthopedic testing, symmetry checks, and sport load history to pinpoint why the tissue failed.',
      },
      {
        step: '02',
        title: 'Pain-Modulated Loading & Mobility',
        detail: 'Manual therapy, taping support when needed, and isometric-to-eccentric tendon or ligament loading.',
      },
      {
        step: '03',
        title: 'Return-to-Sport Benchmarks',
        detail: 'Objective single-leg strength, plyometric readiness, and re-injury prevention programming.',
      },
    ],
    relatedHubSlugs: ['joint-rehab', 'post-operative', 'spinal-care'],
  },
  {
    slug: 'post-operative',
    path: '/post-operative-physiotherapy-south-delhi/',
    name: 'Post-Operative Rehabilitation',
    shortName: 'Post-Surgery',
    metaTitle: 'Post-Operative Physiotherapy at Home in South Delhi',
    metaDescription:
      'Safe post-surgery physiotherapy at home across South Delhi after knee replacement (TKR), hip replacement (THR), spine surgery, ACL arthroscopy, and fracture ORIF.',
    svg: 'hub-postop',
    svgAlt: 'Total knee replacement implant alignment and rehabilitation diagram',
    h1: 'Post-Operative Rehabilitation at Home in South Delhi',
    lead: 'Surgery is only the first step toward recovery—structured physiotherapy is what restores your strength, joint range, and independence. Travelling to a clinic right after an operation is painful, exhausting, and exposes healing incisions to unnecessary risk. Our physiotherapists follow your surgeon’s exact protocol safely at home.',
    whyHomeCare:
      'The first 2 to 6 weeks after orthopedic or spine surgery determine long-term range of motion and scar pliability. Home physiotherapy eliminates car transfers during peak post-op discomfort, monitors swelling and circulation early, and trains real household tasks like bed transfers, washroom safety, and stairs.',
    conditionsListed: [
      {
        title: 'Knee Replacement (TKR / Partial Knee)',
        detail: 'Regaining full knee straightening, deep bending, quadriceps firing, and confident walker-free walking.',
        linkedSlug: 'knee-replacement-tkr-physiotherapy',
      },
      {
        title: 'Hip Replacement (THR)',
        detail: 'Safe hip precaution adherence, lateral stability rebuilding, and balanced gait retraining.',
        linkedSlug: 'hip-replacement-thr-physiotherapy',
      },
      {
        title: 'Spine Surgery (Discectomy & Fusion)',
        detail: 'Gentle BLT-safe core stabilization and log-roll transfers after spinal surgery.',
        linkedSlug: 'spine-surgery-physiotherapy-at-home',
      },
      {
        title: 'Shoulder & Bankart Repair Surgeries',
        detail: 'Sling-phase protection and progressive overhead reach restoration.',
        linkedSlug: 'shoulder-surgery-bankart-rehab',
      },
      {
        title: 'Fracture Fixation (ORIF) & Post-Cast',
        detail: 'Joint thawing, swelling control, and X-ray-cleared strength rebuilding.',
        linkedSlug: 'fracture-fixation-orif-rehab',
      },
      {
        title: 'ACL / Arthroscopic & Shoulder Surgeries',
        detail: 'Milestone-based graft protection and range restoration after ligament or rotator cuff repairs.',
        linkedSlug: 'acl-mcl-ligament-tear-rehab',
      },
    ],
    careProcess: [
      {
        step: '01',
        title: 'Surgeon Protocol Alignment',
        detail: 'Direct review of your discharge summary, weight-bearing status, incision check, and precaution rules.',
      },
      {
        step: '02',
        title: 'Early Swelling Control & Safe Range',
        detail: 'Circulation pumps, gentle assisted motion, icing guidance, and progressive bed-to-standing mobility.',
      },
      {
        step: '03',
        title: 'Independence & Stair Mastery',
        detail: 'Guided transition from walker or crutches to unassisted walking, strength building, and return to daily life.',
      },
    ],
    relatedHubSlugs: ['joint-rehab', 'spinal-care', 'geriatric-care'],
  },
  {
    slug: 'geriatric-care',
    path: '/geriatric-physiotherapy-south-delhi/',
    name: 'Geriatric & Senior Physiotherapy',
    shortName: 'Senior Care',
    metaTitle: 'Geriatric & Senior Physiotherapy at Home in South Delhi',
    metaDescription:
      'Gentle 1-on-1 geriatric physiotherapy at home across South Delhi for balance and fall prevention, sarcopenia, osteoporosis, arthritis stiffness, and post-hospital recovery.',
    svg: 'hub-geriatric',
    svgAlt: 'Senior balance posture and stable center-of-mass cone illustration',
    h1: 'Geriatric & Senior Physiotherapy at Home in South Delhi',
    lead: 'Aging should not mean losing independence or living in fear of falling. As muscle strength, joint mobility, and balance naturally change, everyday movements like rising from bed or climbing stairs can feel uncertain. We bring gentle, respectful, 1-on-1 senior physiotherapy directly to homes across South Delhi.',
    whyHomeCare:
      'Older adults feel calmer and move more naturally inside their own homes. Working directly in your parent’s bedroom, corridor, and washroom allows our physiotherapists to address genuine fall hazards—rugs, low sofas, dim turns, and uneven thresholds—while rebuilding strength and confidence at a respectful pace.',
    conditionsListed: [
      {
        title: 'Balance Issues & Fall Prevention',
        detail: 'Targeted stability training, reaction drills, and home hazard checks to reduce fall risk.',
        linkedSlug: 'senior-balance-fall-prevention-physio',
      },
      {
        title: 'Osteoporosis Management',
        detail: 'Bone-safe weight-bearing and posture alignment exercises without risking fractures.',
        linkedSlug: 'osteoporosis-physiotherapy-at-home',
      },
      {
        title: 'Sarcopenia (Muscle Weakness)',
        detail: 'Low-impact progressive strengthening to rebuild leg, chair-stand, and core power.',
        linkedSlug: 'sarcopenia-muscle-weakness-rehab',
      },
      {
        title: 'Post-Hospitalization Weakness & Daily Living',
        detail: 'Gradual stamina rebuilding after illness, ICU stay, or prolonged bed rest to restore daily independence.',
        linkedSlug: 'post-hospitalization-elderly-rehab',
      },
      {
        title: 'Arthritis & Chronic Joint Stiffness',
        detail: 'Gentle pain-relief therapy and mobility plans for aging knee, hip, and spinal osteoarthritis.',
        linkedSlug: 'knee-osteoarthritis-physiotherapy',
      },
    ],
    careProcess: [
      {
        step: '01',
        title: 'Gentle Baseline & Fall-Risk Review',
        detail: 'Seated-to-standing strength, balance screen, blood-pressure-aware pacing, and home lighting/rug audit.',
      },
      {
        step: '02',
        title: 'Safe Strength & Joint Lubrication',
        detail: 'Low-impact resistance, breathing-integrated movement, and comfortable posture exercises tailored to energy levels.',
      },
      {
        step: '03',
        title: 'Daily Independence & Family Updates',
        detail: 'Clear progress notes for family members and simple daily routines that preserve walking confidence.',
      },
    ],
    relatedHubSlugs: ['neuro-rehab', 'joint-rehab', 'post-operative'],
  },
] as CategoryHub[]).map((hub) => {
  const g = HUB_GUIDES[hub.slug];
  return {...hub, h1:g.title, metaTitle:g.title, metaDescription:g.description, lead:g.lead, whyHomeCare:g.assessment};
});

export function getCategoryHub(slug: string): CategoryHub | undefined {
  return CATEGORY_HUBS.find((hub) => hub.slug === slug);
}

export function getCategoryHubByPath(path: string): CategoryHub | undefined {
  const normalized = path.endsWith('/') ? path : `${path}/`;
  return CATEGORY_HUBS.find((hub) => hub.path === normalized);
}
