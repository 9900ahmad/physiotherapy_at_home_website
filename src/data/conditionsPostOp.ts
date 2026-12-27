import type { ConditionPage } from './types';

export const POSTOP_CONDITIONS: ConditionPage[] = [
  {
    slug: 'knee-replacement-tkr-physiotherapy',
    canonicalPath: '/knee-replacement-tkr-physiotherapy/',
    category: 'post-operative',
    categoryName: 'Post-Operative Rehabilitation',
    categoryHubPath: '/post-operative-physiotherapy-south-delhi/',
    svg: 'tkr-knee',
    svgAlt: 'Total knee replacement implant showing femoral cap, spacer, and tibial stem alignment',
    shortTitle: 'Knee Replacement (TKR) Rehab',
    metaTitle: 'Total Knee Replacement (TKR) Physio at Home South Delhi',
    metaDescription:
      'Safe week-by-week total knee replacement (TKR) and partial knee physiotherapy at home in South Delhi. Restore full bending, straightening, stairs, and walking.',
    primaryKeyword: 'knee replacement TKR physiotherapy at home South Delhi',
    supportingKeywords: [
      'total knee replacement recovery timeline',
      'TKR bending degrees milestone week by week',
      'partial knee replacement home rehab Delhi',
      'walker to stick transition after TKR',
      'post TKR swelling and stiffness relief',
    ],
    readTime: '8 min read',
    typicalSessions: '16–28 progressive sessions',
    recoveryWindow: '6–12 weeks (strength matures to 6 mo)',
    h1: 'Knee Replacement (TKR / Partial) Physiotherapy at Home in South Delhi',
    heroSummary:
      'Your surgical implant is engineered to bend cleanly and last 15–20+ years—yet dedicated physiotherapy during the first 6 weeks determines how fully you reclaim straightening, deep comfortable bending, and effortless walking. Safe 1-on-1 home care follows your surgeon’s discharge protocol without exhausting car transfers.',
    searchIntentSummary:
      'Covers week-by-week TKR bending/extension milestones, swelling & DVT precautions, incision safety, walker weaning, and stair climbing technique.',
    quickFacts: [
      { label: 'Goal Extension', value: '0° fully straight' },
      { label: 'Goal Flexion', value: '115°–125° bend' },
      { label: 'Home Start', value: '24–72 hrs post-discharge' },
      { label: 'Unassisted Walk', value: 'Typically 4–6 weeks' },
    ],
    symptomTable: [
      {
        symptom: 'Heavy tightness & warm swelling',
        location: 'Front thigh & around healing scar',
        trigger: 'Early post-op inflammation + gravity',
        physioFocus: 'Ankle pumps, elevated icing & lymphatic drainage',
      },
      {
        symptom: 'Incomplete knee straightening',
        location: 'Back of knee tightness (flexion lag)',
        trigger: 'Placing pillow directly behind knee crease',
        physioFocus: 'Never pillow under knee; prop under ankle instead',
      },
      {
        symptom: 'Weak thigh ("heavy cement leg")',
        location: 'Quadriceps inhibition',
        trigger: 'Normal early post-surgical reflex shutdown',
        physioFocus: 'Frequent hourly quad sets & assisted SLR drills',
      },
    ],
    redFlags: [
      'Worsening calf tenderness, redness, warmth, or sudden breathlessness/chest pain (emergency DVT/PE check).',
      'Fever, chills, pus drainage, or rapidly expanding redness around the surgical incision.',
      'New severe sudden pain or clicking shift after a slip.',
    ],
    rehabPhases: [
      {
        phase: 'Phase 1: Circulation, Straightening & Safe Transfers',
        timeframe: 'Weeks 1–2',
        goal: 'Reach full 0° extension, ~90° bend, safe walker bathroom transfers.',
        interventions: 'Ankle pumps, towel quad press, gentle heel slides, incision-safe gait.',
      },
      {
        phase: 'Phase 2: Deep Bending & Quad Power',
        timeframe: 'Weeks 2–6',
        goal: 'Progress toward 115°+ flexion, smooth sit-to-stand, transition walker → cane/stick.',
        interventions: 'Seated gravity flexion, mini-squats, step-ups, gentle scar mobilization (once healed).',
      },
      {
        phase: 'Phase 3: Stairs, Outdoor Confidence & Stamina',
        timeframe: 'Weeks 6–12+',
        goal: 'Walk smoothly indoors and outdoors, climb stairs alternating naturally.',
        interventions: 'Reciprocal stair training, balance endurance, stationary cycling readiness.',
      },
    ],
    sections: [
      {
        id: 'tkr-first-rule',
        h2: 'The Golden Pillow Rule That Protects Your New Knee Straightening',
        intro:
          'Everyone watches bending degrees closely—yet losing just 5–10 degrees of full knee straightening forces you to walk with a tiring limp forever. Home positioning matters from day one.',
        link: {
          label: 'hip replacement (THR) home rehabilitation',
          slug: 'hip-replacement-thr-physiotherapy',
          context: 'Planning or recovering from hip arthroplasty instead? Review our complete',
        },
        h3Items: [
          {
            h3: 'Why You Should Never Tuck a Pillow Under the Knee Crease',
            intro:
              'Resting comfortably on a soft pillow bent behind the knee shortens rear capsule tissues rapidly during weeks 1–3.',
            h4Items: [
              {
                h4: 'Correct Elevation Position After Discharge',
                intro:
                  'Smart elevation drains swelling while passively pulling your new knee cleanly flat.',
                h5Items: [
                  {
                    h5: 'Ankle-Only Prop & Stair Mantra',
                    paragraphs: [
                      'Prop pillows strictly underneath the calf and ankle so the knee itself hangs gently straight ("toes above nose" for swelling). On South Delhi stairs, always remember: "Up with the good leg, down with the operated leg" until your physiotherapist clears alternating steps.',
                    ],
                  },
                ],
              },
            ],
            link: {
              label: 'knee osteoarthritis pre-hab & non-surgical care',
              slug: 'knee-osteoarthritis-physiotherapy',
              context: 'Still preparing for surgery in a few weeks? Pre-hab strength speeds recovery—read',
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'When are surgical staples removed and scar massage started?',
        answer:
          'Surgeons typically remove staples/sutures around days 12–16. Never rub directly over an open or crusted incision; gentle cross-friction scar mobilization starts only after your surgeon confirms the wound is fully sealed.',
      },
      {
        question: 'How painful is home knee replacement bending?',
        answer:
          'Productive stretching feels firm and mildly uncomfortable—easing within 15 minutes afterward. Gentle, frequent daily repetitions outperform brutal forceful cranking that triggers swelling.',
      },
    ],
    relatedSlugs: [
      'knee-osteoarthritis-physiotherapy',
      'hip-replacement-thr-physiotherapy',
      'senior-balance-fall-prevention-physio',
      'spine-surgery-physiotherapy-at-home',
      'fracture-fixation-orif-rehab',
    ],
  },
  {
    slug: 'hip-replacement-thr-physiotherapy',
    canonicalPath: '/hip-replacement-thr-physiotherapy/',
    category: 'post-operative',
    categoryName: 'Post-Operative Rehabilitation',
    categoryHubPath: '/post-operative-physiotherapy-south-delhi/',
    svg: 'thr-hip',
    svgAlt: 'Total hip replacement prosthesis illustration depicting ball-and-socket precautions',
    shortTitle: 'Hip Replacement (THR) Rehab',
    metaTitle: 'Hip Replacement (THR) Physiotherapy at Home South Delhi',
    metaDescription:
      'Safe total hip replacement (THR) physiotherapy at home in South Delhi. Hip precautions, lateral strength, gait retraining, walker weaning, and home safety.',
    primaryKeyword: 'hip replacement THR physiotherapy at home South Delhi',
    supportingKeywords: [
      'total hip replacement precautions 90 degrees',
      'post THR walking recovery timeline',
      'hip arthroplasty home rehab exercises',
      'anterior vs posterior hip precautions',
      'senior hip fracture replacement physio',
    ],
    readTime: '7 min read',
    typicalSessions: '14–24 progressive sessions',
    recoveryWindow: '6–12 weeks',
    h1: 'Total Hip Replacement (THR) Physiotherapy at Home in South Delhi',
    heroSummary:
      'Modern hip replacements relieve relentless arthritis pain quickly—and careful post-operative rehabilitation ensures the new ball-and-socket stays rock-solid while you rebuild balanced walking. Our certified physiotherapists align strictly with your surgeon’s surgical approach and precaution rules directly inside your home.',
    searchIntentSummary:
      'Covers posterior vs anterior hip precautions, safe sleeping/chair heights, blood-clot prevention, lateral hip strengthening, and balanced gait without limping.',
    quickFacts: [
      { label: 'Classic Precaution Window', value: '6–12 weeks' },
      { label: 'Key Posterior Limit', value: 'Avoid >90° bend/twist' },
      { label: 'Home Visits Start', value: '24–72 hrs post-discharge' },
      { label: 'Independent Walk', value: 'Typically 4–8 weeks' },
    ],
    symptomTable: [
      {
        symptom: 'Early stiffness & thigh fullness',
        location: 'Outer hip & upper thigh incision zone',
        trigger: 'Post-surgical swelling & guarding',
        physioFocus: 'Circulation ankle pumps & gentle supine heel slides',
      },
      {
        symptom: 'Side-to-side waddling gait',
        location: 'Weakened glute medius muscles',
        trigger: 'Rushing off walker before hip stabilizes',
        physioFocus: 'Targeted hip abduction & mirror-guided upright stride',
      },
      {
        symptom: 'Uncertainty using chairs/washroom',
        location: 'Deep low seating flexing hip past 90°',
        trigger: 'Low sofas or standard commode height',
        physioFocus: 'Raised commode/cushion audit & safe hinge coaching',
      },
    ],
    redFlags: [
      'Sudden severe hip pain, visible shortening or outward/inward rotation of the operated leg (dislocation emergency).',
      'Calf warmth, swelling, tenderness, or sudden shortness of breath (urgent DVT/PE screen).',
      'Wound drainage, fever, or expanding redness around the incision.',
    ],
    rehabPhases: [
      {
        phase: 'Phase 1: Precaution-Safe Mobility & Clot Prevention',
        timeframe: 'Weeks 1–3',
        goal: 'Protect healing capsule, prevent clots, master safe bed/washroom transfers.',
        interventions: 'Ankle pumps, glute squeezes, gentle abduction slides, walker pacing.',
      },
      {
        phase: 'Phase 2: Lateral Strength & Upright Walking',
        timeframe: 'Weeks 3–6',
        goal: 'Rebuild stabilizing hip muscles so walking feels smooth and symmetrical.',
        interventions: 'Standing hip abduction, mini-squats, heel-toe stride, cane progression.',
      },
      {
        phase: 'Phase 3: Endurance, Stairs & Full Daily Freedom',
        timeframe: 'Weeks 6–12',
        goal: 'Return comfortably to park walks, travel, driving clearance, and active living.',
        interventions: 'Single-leg stability, balance sequencing, safe return-to-bending education.',
      },
    ],
    sections: [
      {
        id: 'thr-precautions',
        h2: 'Understanding Hip Precautions (Why Your Home Height Setup Matters)',
        intro:
          'Depending on whether your surgeon used a posterior, lateral, or anterior approach, specific temporary angle limits protect healing soft tissues around your new socket during the first 6 to 12 weeks.',
        link: {
          label: 'spine surgery and fracture ORIF rehab',
          slug: 'fracture-fixation-orif-rehab',
          context: 'Recovering from a hip fracture plate/nail rather than full replacement? See our',
        },
        h3Items: [
          {
            h3: 'The Three Classic Posterior-Approach Rules',
            intro:
              'Never assume every surgery shares identical limits—we verify your exact discharge note on visit one.',
            h4Items: [
              {
                h4: 'Practical Bedroom & Washroom Setup',
                intro:
                  'Simple home tweaks protect your joint effortlessly 24 hours a day.',
                h5Items: [
                  {
                    h5: 'Avoiding Low Sofas and Crossing Legs',
                    paragraphs: [
                      'For posterior THR precautions, avoid bending the hip past 90 degrees (knees never higher than hips), never cross ankles or knees, and avoid twisting the operated foot inward. A raised Western commode extender and firm chair cushion make every transfer calm and safe.',
                    ],
                  },
                ],
              },
            ],
            link: {
              label: 'osteoporosis and senior bone-safe care',
              slug: 'osteoporosis-physiotherapy-at-home',
              context: 'Support long-term hip bone strength and prevent future falls with our guide to',
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How should I sleep safely after hip replacement?',
        answer:
          'Most patients begin sleeping comfortably on their back with a thin pillow separating legs lightly to prevent crossing. Once cleared by your surgeon for side-sleeping, rest with a firm pillow stacked between both knees and ankles.',
      },
      {
        question: 'Why does my physiotherapist keep me on a stick instead of rushing?',
        answer:
          'Dropping walking aids before lateral hip muscles are strong enough locks in a permanent Trendelenburg limp and strains your lower back. Smooth pain-free stride always dictates when to step down aids.',
      },
    ],
    relatedSlugs: [
      'knee-replacement-tkr-physiotherapy',
      'spine-surgery-physiotherapy-at-home',
      'fracture-fixation-orif-rehab',
      'osteoporosis-physiotherapy-at-home',
      'hip-ankle-wrist-joint-pain-physio',
    ],
  },
  {
    slug: 'spine-surgery-physiotherapy-at-home',
    canonicalPath: '/spine-surgery-physiotherapy-at-home/',
    category: 'post-operative',
    categoryName: 'Post-Operative Rehabilitation',
    categoryHubPath: '/post-operative-physiotherapy-south-delhi/',
    svg: 'spine-orif',
    svgAlt: 'Post-operative physiotherapist assisting calm upright recovery after spine surgery in South Delhi',
    shortTitle: 'Spine Surgery Rehab',
    metaTitle: 'Spine Surgery Physiotherapy at Home South Delhi | Discectomy',
    metaDescription:
      'Surgeon-guided home physiotherapy in South Delhi after spine surgery (discectomy, laminectomy, spinal fusion). BLT precautions, log-roll transfers, and safe walking.',
    primaryKeyword: 'spine surgery physiotherapy at home South Delhi',
    supportingKeywords: [
      'post discectomy laminectomy home rehab',
      'spinal fusion recovery walking precautions',
      'BLT precautions spine surgery',
      'log roll bed transfer after back surgery',
      'core stabilization after spine decompression',
    ],
    readTime: '7 min read',
    typicalSessions: '12–24 home sessions',
    recoveryWindow: '6–16 weeks',
    h1: 'Spine Surgery (Discectomy, Laminectomy & Fusion) Rehab at Home in South Delhi',
    heroSummary:
      'Healing safely after lumbar or cervical decompression (discectomy, laminectomy, or spinal fusion) takes strict adherence to Bend-Lift-Twist precautions paired with calm, consistent walking and gentle core control. Our certified physiotherapists guide your recovery directly inside your bedroom without stressful car rides.',
    searchIntentSummary:
      'Dedicated strictly to post-operative spine surgery recovery: BLT precautions, log-roll bed transfers, paced indoor walking, scar safety, and progressive core stabilization.',
    quickFacts: [
      { label: 'Spine Key Rule', value: 'No Bend / Lift / Twist' },
      { label: 'Bed Exit Method', value: 'Log-Roll Technique' },
      { label: 'Home Visit', value: '50 min, 1-on-1' },
      { label: 'Full Mobility', value: '8–16 weeks' },
    ],
    symptomTable: [
      {
        symptom: 'Guarded post-op back stiffness',
        location: 'Surgical lumbar or cervical incision area',
        trigger: 'Early rolling in bed or sudden bending',
        physioFocus: 'Log-roll bed transfers & paced corridor walking',
      },
      {
        symptom: 'Residual mild nerve tingling',
        location: 'Calf, foot, or arm dermatome',
        trigger: 'Swollen healing nerve root settling slowly',
        physioFocus: 'Gentle calm neural mobility & positional rest',
      },
      {
        symptom: 'Fatigue standing long stretches',
        location: 'Mid-to-lower back postural muscles',
        trigger: 'Surgical deconditioning in early weeks',
        physioFocus: 'Short frequent walks & isometric core endurance',
      },
    ],
    redFlags: [
      'Fever, foul fluid leak, severe increasing wound throbbing, or sudden new numbness/weakness after spine surgery.',
      'New loss of bladder or bowel control or groin numbness (emergency medical check).',
      'Severe calf swelling, warmth, or breathlessness.',
    ],
    rehabPhases: [
      {
        phase: 'Phase 1: Wound Protection & Early Safe Movement',
        timeframe: 'Weeks 1–3',
        goal: 'Master log-roll transfers, respect BLT rules, and prevent blood clots.',
        interventions: 'Gentle adjacent joint mobility, breathing work, supervised walking intervals.',
      },
      {
        phase: 'Phase 2: Deep Core Endurance & Neutral Mechanics',
        timeframe: 'Weeks 3–8',
        goal: 'Stabilize healing spinal segments without compressing fresh grafts.',
        interventions: 'Isometric bracing, hip-hinge coaching, scar care once healed.',
      },
      {
        phase: 'Phase 3: Endurance & Return to Daily Life',
        timeframe: 'Weeks 8–16',
        goal: 'Return safely to stairs, daily lifts, driving clearance, and active living.',
        interventions: 'Progressive resistance bands, balance, walking endurance.',
      },
    ],
    sections: [
      {
        id: 'blt-and-orif',
        h2: 'Protecting Healing Spine Segments With BLT Precautions',
        intro:
          'Every spinal surgery heals on its own biological timeline. Pushing heavy flexion too soon stresses healing discs or fusion hardware—while staying fearful too long locks muscles into weeks of avoidable stiffness.',
        link: {
          label: 'fracture fixation (ORIF) home rehab',
          slug: 'fracture-fixation-orif-rehab',
          context: 'Recovering from bone plates, rods, or plaster cast removal instead? Visit our dedicated page on',
        },
        h3Items: [
          {
            h3: 'Log-Roll Bed Transfers & Safe Morning Routines',
            intro:
              'After discectomy, laminectomy, or spinal fusion, surgeons enforce "BLT": avoid Bending forward, Lifting heavy items, and Twisting your torso for 4–12 weeks.',
            h4Items: [
              {
                h4: 'Getting Out of Bed Without Straining Your Spine',
                intro:
                  'One smooth movement protects healing surgical ligaments every morning.',
                h5Items: [
                  {
                    h5: 'The Three-Step Log-Roll Method',
                    paragraphs: [
                      'Bend both knees while flat on your back, roll shoulders and hips together as one solid cylinder toward the edge of the bed, drop feet smoothly off the mattress while pressing upward sideways with both arms—never twisting or pulling forward with stomach muscles.',
                    ],
                  },
                ],
              },
            ],
            link: {
              label: 'sciatica and disc herniation recovery',
              slug: 'sciatica-treatment-south-delhi',
              context: 'For residual nerve tingling or pre-surgical flare-ups, read our complete guide on',
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'When can I bend forward or lift groceries after spine surgery?',
        answer:
          'Strictly after your spine surgeon clears bending and lifting limits—typically 6 weeks for simple microdiscectomy and 12+ weeks for spinal fusion.',
      },
      {
        question: 'Is gentle walking good immediately after spine surgery?',
        answer:
          'Yes—short, frequent flat indoor walks are the safest, highest-value activity during early spine recovery to boost circulation, prevent clots, and gently mobilize healing nerves.',
      },
    ],
    relatedSlugs: [
      'sciatica-treatment-south-delhi',
      'slip-disc-physiotherapy-at-home',
      'fracture-fixation-orif-rehab',
      'hip-replacement-thr-physiotherapy',
    ],
  },
];
