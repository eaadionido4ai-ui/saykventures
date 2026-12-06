import React, { useState, useEffect, useRef } from 'react';
import {
  Eye,
  Ear,
  Link2,
  ShieldAlert,
  HeartHandshake,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
  Play,
  Info,
  Sparkles,
  Wind,
  Droplets,
  PauseCircle,
  Stethoscope,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Award,
  Compass,
  Clock,
  MessageSquare,
  Activity,
  HelpCircle,
  VolumeX,
  Building2,
  Users,
  Languages,
  Copy,
  Check,
  Printer,
  Shield,
  FileText,
  GraduationCap,
  Lightbulb,
  X
} from 'lucide-react';

/**
 * ============================================================================
 * 1. BRANDING ASSETS (LOGO A, LOGO B, LOGO C)
 * ============================================================================
 * Faithful vector recreations of your three SayKventures logo variants so they
 * render crisply with transparent backgrounds in any environment.
 * If deploying locally with your JPEG files in `/public`, you can optionally
 * set `useImageFiles: true` and point to your local file paths below.
 */
const LOGO_ASSETS = {
  useImageFiles: true,
  logoA: 'img/logo-lockup.webp',
  logoB: 'img/logo-emblem.webp',
  logoC: 'img/logo-wordmark.webp'
};

/**
 * Logo B: The SayKventures Shield, Rising Sun, Protective Hands & Person Emblem
 */
function SayKventuresLogoB({ size = 40, className = '' }) {
  if (LOGO_ASSETS.useImageFiles) {
    return (
      <img
        src={LOGO_ASSETS.logoB}
        alt="SayKventures Emblem"
        style={{ width: size, height: size }}
        className={`object-contain rounded-lg ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 140 140"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      role="img"
      aria-label="SayKventures Emblem"
    >
      {/* Sunbeams radiating above the rising sun */}
      <g stroke="#E9BC78" strokeWidth="3.2" strokeLinecap="round">
        <line x1="70" y1="11" x2="70" y2="21" />
        <line x1="56" y1="14" x2="60" y2="23" />
        <line x1="84" y1="14" x2="80" y2="23" />
        <line x1="43" y1="22" x2="50" y2="29" />
        <line x1="97" y1="22" x2="90" y2="29" />
        <line x1="35" y1="33" x2="43" y2="38" />
        <line x1="105" y1="33" x2="97" y2="38" />
        <line x1="31" y1="46" x2="40" y2="48" />
        <line x1="109" y1="46" x2="100" y2="48" />
      </g>

      {/* Rising Golden Sun */}
      <path
        d="M47 54 A23 23 0 0 1 93 54 Z"
        fill="#F2BA68"
        stroke="#52625E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Inner Shield Warm Horizon Fill */}
      <path
        d="M27 56 C46 53, 84 48, 113 47 C113 84, 99 112, 70 123 C41 112, 27 84, 27 56 Z"
        fill="#E6E3CE"
      />

      {/* Shield Outer Frame (open gently near the sun) */}
      <path
        d="M44 25 L23 33 L23 64 C23 95, 42 117, 70 126 C98 117, 117 95, 117 64 L117 33 L96 25"
        fill="none"
        stroke="#B4C6CB"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 34 L20.5 64 C20.5 96, 40.5 119, 70 128 C99.5 119, 119.5 96, 119.5 64 L119.5 34"
        fill="none"
        stroke="#4D5F5B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M26 37 L26 64 C26 92, 43 113, 70 121.5 C97 113, 114 92, 114 64 L114 37"
        fill="none"
        stroke="#4D5F5B"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Protected Sage-Green Person Silhouette */}
      <circle cx="80" cy="76" r="8.2" fill="#88AE9F" stroke="#465955" strokeWidth="2.2" />
      <path
        d="M64 106 C65 92, 71 86, 80 86 C89 86, 95 92, 96 106 Z"
        fill="#88AE9F"
        stroke="#465955"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M72 98 L71 106 M88 98 L89 106" stroke="#465955" strokeWidth="1.9" strokeLinecap="round" />

      {/* Upper Sheltering Hand (Warm Cream) */}
      <path
        d="M25 56 C38 61, 47 55, 57 49 C66 44, 80 46, 92 52 C98 55, 102 58, 101 61 C100 64, 92 63, 84 61 C79 60, 72 60, 68 62 C62 66, 54 75, 45 77 C36 79, 28 74, 25 69 Z"
        fill="#F3DEC4"
        stroke="#4C5B57"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M72 56 C78 56, 87 58, 95 60"
        fill="none"
        stroke="#4C5B57"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M68 60 C73 59, 77 62, 75 65 C73 67, 67 66, 65 64"
        fill="#F3DEC4"
        stroke="#4C5B57"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Lower Cradling Hand (Warm Terracotta) */}
      <path
        d="M41 111 C46 103, 55 100, 65 102 C72 103, 81 104, 88 102 C94 100, 100 97, 103 99 C106 101, 102 109, 93 115 C84 121, 76 125, 70 126 C59 124, 49 119, 41 111 Z"
        fill="#BC8C7B"
        stroke="#4C5B57"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M62 107 C71 109, 82 109, 91 105"
        fill="none"
        stroke="#4C5B57"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

/**
 * Logo C: The Rounded Slate-Blue "SayKventures" Wordmark
 */
function SayKventuresLogoC({ height = 24, className = '' }) {
  if (LOGO_ASSETS.useImageFiles) {
    return (
      <img
        src={LOGO_ASSETS.logoC}
        alt="SayKventures"
        style={{ height }}
        className={`w-auto object-contain ${className}`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center font-bold tracking-tight select-none leading-none ${className}`}
      style={{
        fontSize: `${height}px`,
        color: '#71909A',
        fontFamily: "'Nunito', 'Quicksand', 'Varela Round', ui-rounded, 'SF Pro Rounded', system-ui, sans-serif"
      }}
    >
      SayKventures
    </span>
  );
}

/**
 * Side-by-Side Header / Compact Lockup (Logo B + Logo C with customizable sizing)
 */
function SayKventuresSideBySideLogo({ iconSize = 38, wordmarkHeight = 22, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <SayKventuresLogoB size={iconSize} />
      <SayKventuresLogoC height={wordmarkHeight} />
    </div>
  );
}

/**
 * Logo A: Full Vertical Lockup (Emblem + SayKventures + Full Filipino Subtitle)
 * Used prominently on the Loading Splash Screen.
 */
function SayKventuresLogoA({ scale = 1, className = '' }) {
  if (LOGO_ASSETS.useImageFiles) {
    return (
      <img
        src={LOGO_ASSETS.logoA}
        alt="SayKventures: Sayantipikong Pagpapaunlad ng Kasanayan sa Sikolohiya ng Pakikitungo sa Panahon ng Panganib"
        style={{ width: 320 * scale }}
        className={`max-w-full h-auto object-contain rounded-2xl ${className}`}
      />
    );
  }

  return (
    <div className={`flex flex-col items-center text-center select-none ${className}`}>
      <SayKventuresLogoB size={Math.round(138 * scale)} className="drop-shadow-sm" />
      <div className="mt-2">
        <SayKventuresLogoC height={Math.round(42 * scale)} />
      </div>
      <p
        className="mt-2.5 text-[#38413B] font-medium leading-snug max-w-md px-2"
        style={{ fontSize: `${Math.max(13, Math.round(16 * scale))}px` }}
      >
        Sayantipikong Pagpapaunlad ng
        <br />
        Kasanayan sa Sikolohiya ng Pakikitungo
        <br />
        sa Panahon ng Panganib
      </p>
    </div>
  );
}

/**
 * ============================================================================
 * 2. DATA-DRIVEN CONFIGURATION (ROLES, STATIONS, 3 SCENARIOS, 4 MICRO-LESSONS)
 * ============================================================================
 */
const STAFF_ROLES = [
  {
    id: 'guard',
    title: 'Security Guard',
    badge: 'Campus Security',
    introPhrase: {
      en: "I'm one of the campus security officers on duty.",
      taglish: 'Isa po ako sa mga campus security officer na naka-duty ngayon.'
    },
    strengthNote: 'First calm, visible safety figure at gates and evacuation areas.'
  },
  {
    id: 'faculty',
    title: 'Faculty / Teacher',
    badge: 'Faculty',
    introPhrase: {
      en: "I'm a faculty member here on campus.",
      taglish: 'Isa po akong guro dito sa campus.'
    },
    strengthNote: 'Brings familiarity and steady presence for students and peers.'
  },
  {
    id: 'admin',
    title: 'Admin Personnel',
    badge: 'Admin Staff',
    introPhrase: {
      en: "I'm with the campus admin staff helping coordinate today.",
      taglish: 'Kasama po ako sa campus admin staff na tumutulong mag-coordinate ngayon.'
    },
    strengthNote: 'Links constituents to verified advisories and headcount logs.'
  },
  {
    id: 'janitorial',
    title: 'Janitorial / Facilities',
    badge: 'Facilities Staff',
    introPhrase: {
      en: "I'm part of the campus facilities team looking out for everyone.",
      taglish: 'Kasama po ako sa facilities at maintenance team dito sa campus.'
    },
    strengthNote: 'Knows every quiet corner, dry hallway, and water station on campus.'
  }
];

const LINK_STATIONS = [
  {
    id: 'medical_tent',
    name: 'Campus First Aid / Medical Station',
    description:
      'Emergency nurses treating cuts, asthma flare-ups, smoke inhalation, dizziness, and physical symptoms.'
  },
  {
    id: 'info_family_desk',
    name: 'Info, Headcount & Emergency Radio Desk',
    description:
      'Verified campus advisories, class/staff headcount logs, emergency radio link, and phone charging.'
  },
  {
    id: 'quiet_rest_zone',
    name: 'Quiet Rest & Relief Corner',
    description:
      'Low-noise, sheltered zone away from crowds and sirens with drinking water, chairs, and dry towels.'
  },
  {
    id: 'counselor_referral',
    name: 'Guidance & Crisis Care Specialist',
    description:
      'Licensed campus counselors for persistent shock, disorientation, grief overload, or acute mental health crisis.'
  }
];

const SCENARIOS = [
  {
    id: 'campus_earthquake_01',
    theme: 'earthquake',
    shortLabel: 'Earthquake',
    title: 'Magnitude 6.2 Earthquake: Covered Court Evacuation',
    incidentSummary: {
      en: 'Ten minutes after a strong earthquake shook the academic buildings, students and staff have assembled at the open Covered Court. Aftershocks remain possible. Observe the four constituents and decide who needs urgent medical help, who needs PFA, and who is coping safely.',
      taglish:
        'Sampung minuto matapos ang malakas na lindol, nagtipon ang mga estudyante at staff sa Covered Court. Posible pa ang aftershocks. Suriin ang apat na tao para malaman kung sino ang kailangan ng medics muna, sino ang kailangan ng PFA, at sino ang maayos naman.'
    },
    landmarks: [
      { label: 'First Aid Tent', pos: 'top-3 left-3', style: 'bg-rose-50/90 text-rose-800 border-rose-200' },
      { label: 'Shaded Quiet Bench', pos: 'top-3 right-3', style: 'bg-teal-50/90 text-teal-800 border-teal-200' },
      { label: 'Bleachers & Crowd', pos: 'bottom-3 left-3', style: 'bg-white/85 text-slate-700 border-slate-200' }
    ],
    constituents: [
      {
        id: 'kuya_ben',
        name: 'Kuya Ben',
        roleLabel: 'Maintenance Technician',
        stressProfile: 'Urgent Physical Injury',
        playablePFA: false,
        triageCategory: 'medical_urgent',
        position: { x: 24, y: 34 },
        defaultEmotion: 'anxious',
        avatarPreset: { skin: '#C68642', hair: '#1E293B', shirt: '#475569', hairStyle: 'short' },
        lookCues: [
          'Pressing a blood-soaked cloth against a deep forearm cut from shattered glass',
          'Skin looks pale and sweaty; swaying slightly while sitting on the curb',
          'Says quietly, "I feel dizzy, maybe I just need a minute"'
        ],
        triageFeedback: {
          medical_urgent:
            'Spot on! Urgent physical injuries and signs of blood loss or dizziness ALWAYS take priority over Psychological First Aid. Alert the Campus First Aid Tent immediately.',
          pfa_needed:
            'Pause and look closer: Kuya Ben has active bleeding and dizziness. In WHO Look-Listen-Link, urgent medical needs must be treated before emotional PFA.',
          coping_normal:
            'Careful, even though Kuya Ben tries to downplay it, active bleeding and pale dizziness are urgent medical red flags.'
        }
      },
      {
        id: 'mateo',
        name: 'Mateo Cruz',
        roleLabel: '2nd-Year Student',
        stressProfile: 'Acute Panic / Hyperventilation',
        playablePFA: true,
        triageCategory: 'pfa_needed',
        position: { x: 35, y: 72 },
        defaultEmotion: 'panicked',
        avatarPreset: { skin: '#E0AC69', hair: '#0F172A', shirt: '#2563EB', hairStyle: 'short' },
        lookCues: [
          'Sitting near the loud bleachers, breathing rapidly and clutching his chest',
          'Eyes darting repeatedly up at the steel roof trusses whenever a whistle blows',
          'Tightly gripping his phone with trembling hands, repeating "No signal... no signal"'
        ],
        triageFeedback: {
          medical_urgent:
            'Mateo has no visible physical injury or bleeding, his rapid breathing and trembling point to acute panic, which responds well to calm PFA and grounding.',
          pfa_needed:
            'Correct! Mateo is showing classic signs of acute panic (hyperarousal). Approach calmly, lower sensory overload, and help steady his breathing.',
          coping_normal:
            'Mateo is actively hyperventilating and overwhelmed by fear of aftershocks, he needs gentle PFA support right now.'
        },
        initialStats: { distress: 80, trust: 25 },
        startNode: 'm_approach',
        idealLinkStation: 'info_family_desk',
        acceptableLinkStations: ['info_family_desk', 'quiet_rest_zone'],
        linkExplanation:
          'Mateo’s biggest practical stressor is verifying his sister’s class headcount while cell networks are down. Walking him to the Info & Headcount Desk empowers him with verified answers.',
        dialogueNodes: {
          m_approach: {
            emotion: 'panicked',
            contextNote: 'Mateo gasps for air near the noisy bleachers, glancing nervously at the roof.',
            npcText: {
              en: "I can't, my chest feels tight! What if another quake hits and this roof collapses? I can't reach my sister in the Annex Building!",
              taglish:
                'Hindi ako makahinga, ang sikip ng dibdib ko! Paano kung lumindol ulit at bumagsak itong bubong? Hindi ko ma-contact ang kapatid ko sa Annex Building!'
            },
            allowedTools: ['quiet_spot', 'breathing', 'water'],
            choices: [
              {
                id: 'm1_good',
                text: {
                  en: "Hi Mateo, {ROLE_INTRO} You're out in an open assembly area right now. That shake was really frightening, would you like to step a few paces away from the crowd with me?",
                  taglish:
                    'Hi Mateo, {ROLE_INTRO} Nasa ligtas na open area ka na ngayon. Nakakatakot talaga yung lindol, gusto mo bang lumipat muna tayo sa mas tahimik na puwesto?'
                },
                pfaTag: 'GOOD_INTRO_VALIDATE_CHOICE',
                tagLabel: 'Calm Intro & Choice',
                effects: { distress: -18, trust: +22 },
                feedback:
                  'Introducing your campus role, grounding him in present safety, and offering a choice restores a sense of control.',
                nextNode: 'm_middle'
              },
              {
                id: 'm1_bad_calm',
                text: {
                  en: "Hey, calm down! You're overreacting, at least nobody died and you're alive, okay?",
                  taglish:
                    'Uy, kumalma ka nga! Masyado kang OA, at least buhay ka naman at walang namatay, di ba?'
                },
                pfaTag: 'TRIGGER_INVALIDATION',
                tagLabel: 'Invalidation / Toxic Positivity',
                effects: { distress: +20, trust: -20 },
                feedback:
                  'Commanding someone to "calm down" or saying "at least you’re alive" dismisses genuine fear and intensifies panic.',
                nextNode: 'm_escalated'
              },
              {
                id: 'm1_bad_promise',
                text: {
                  en: "Stop shaking, I 100% guarantee your sister's building has zero damage and she's totally fine!",
                  taglish:
                    'Tama na ang panginginig, 100% promise ko walang sira ang Annex Building at ligtas na ligtas ang kapatid mo!'
                },
                pfaTag: 'TRIGGER_FALSE_PROMISE',
                tagLabel: 'Unverified Promise',
                effects: { distress: +12, trust: -18 },
                feedback:
                  'Making guarantees you have not verified yet can shatter trust if accurate updates take time or differ.',
                nextNode: 'm_escalated'
              }
            ]
          },
          m_escalated: {
            emotion: 'panicked',
            contextNote: 'Mateo pulls his knees tighter and hyperventilates harder, looking panicked.',
            npcText: {
              en: "You don't even know if she's okay! My hands are tingling, please, I can't think straight with all these whistles!",
              taglish:
                'Hindi mo naman talaga alam kung okay siya eh! Namamanhid na kamay ko, ang ingay-ingay pa ng mga pito!'
            },
            allowedTools: ['breathing', 'quiet_spot', 'water'],
            choices: [
              {
                id: 'm_esc_good',
                text: {
                  en: "You're right, I shouldn't have rushed you or guessed. I'm right here beside you. Let's step away from the whistles and just take one slow breath together.",
                  taglish:
                    'Tama ka, pasensya na kung nagmadali ako. Nandito lang ako sa tabi mo. Layo muna tayo nang kaunti sa ingay at sabay tayong huminga nang mabagal.'
                },
                pfaTag: 'GOOD_REPAIR_PACE',
                tagLabel: 'Humility & Repair',
                effects: { distress: -22, trust: +22 },
                feedback: 'Owning a misstep calmly and slowing the pace down repairs trust quickly during acute stress.',
                nextNode: 'm_middle'
              },
              {
                id: 'm_esc_bad',
                text: {
                  en: 'Tell me step-by-step what happened inside your classroom when the walls cracked so you can get it out of your system.',
                  taglish:
                    'Ikuwento mo nga step-by-step kung ano yung nakita mo sa classroom nung yumayanig para mailabas mo.'
                },
                pfaTag: 'TRIGGER_FORCED_RETELLING',
                tagLabel: 'Forced Retelling',
                effects: { distress: +22, trust: -15 },
                feedback: 'Pressuring someone in acute panic to replay traumatic details right after an incident risks worsening distress.',
                nextNode: 'm_escalated'
              }
            ]
          },
          m_middle: {
            emotion: 'anxious',
            contextNote: 'Mateo’s shoulders drop slightly as he catches his breath, still glancing at his phone.',
            npcText: {
              en: "Okay... okay, my hands aren't shaking as much now. Thanks for staying with me. Cell signal is completely dead, how can I check if my sister's section evacuated safely?",
              taglish:
                'Sige... medyo bumabagal na hinga ko. Salamat po sa paghintay. Walang signal talaga, paano ko po malalaman kung nakalabas nang maayos ang section ng kapatid ko?'
            },
            allowedTools: ['water', 'silence'],
            choices: [
              {
                id: 'm2_good',
                text: {
                  en: "I don't have the Annex Building list on me yet, so I won't guess, but the campus Info & Headcount Desk is logging every class by radio. When you're ready, we can walk over together.",
                  taglish:
                    'Wala pa sa akin ang listahan ng Annex Building kaya hindi ako manghuhula, pero nagko-collect ng verified headcount ang Info Desk gamit ang radio. Pag handa ka na, samahan kita doon.'
                },
                pfaTag: 'GOOD_HONEST_LINK_PREP',
                tagLabel: 'Honest Info & Empowerment',
                effects: { distress: -18, trust: +20 },
                feedback: 'Being transparent about what you know and offering a collaborative next step builds real safety.',
                nextNode: 'm_closing'
              },
              {
                id: 'm2_bad',
                text: {
                  en: "Just wait here quietly, I'll run over, check everything for you, and handle it all myself.",
                  taglish: 'Diyan ka lang, ako na bahala tumakbo at mag-ayos ng lahat para sa iyo.'
                },
                pfaTag: 'TRIGGER_OVERPROMISE_RESCUE',
                tagLabel: 'Over-Rescuing / Abandoning',
                effects: { distress: +10, trust: -10 },
                feedback: 'Walking off suddenly can leave a panicked student feeling abandoned; empowering one manageable step works better.',
                nextNode: 'm_closing'
              }
            ]
          },
          m_closing: {
            emotion: 'calm',
            contextNote: 'Mateo takes a steadier breath and nods with clear focus.',
            npcText: {
              en: "That helps a lot. Knowing there's a verified list I can check makes me feel less helpless. I'm ready to walk over now.",
              taglish:
                'Malaking tulong po iyon. Mas gumaan pakiramdam ko ngayong alam kong may verified headcount na puwedeng tingnan. Kaya ko na pong maglakad.'
            },
            allowedTools: [],
            isEndOfListen: true,
            choices: []
          }
        }
      },
      {
        id: 'clara',
        name: 'Prof. Clara',
        roleLabel: 'Senior Faculty Member',
        stressProfile: 'Quiet Shock / Dissociation',
        playablePFA: true,
        triageCategory: 'pfa_needed',
        position: { x: 74, y: 36 },
        defaultEmotion: 'blank',
        avatarPreset: { skin: '#F1C27D', hair: '#475569', shirt: '#0F766E', hairStyle: 'bun', glasses: true },
        lookCues: [
          'Sitting motionless on the edge of a shaded bench, staring blankly at her shoes',
          'Holding her shoulder bag upside down with papers half-spilled out',
          'Does not react when a marshal calls out attendance nearby'
        ],
        triageFeedback: {
          medical_urgent:
            'Prof. Clara shows no sign of bleeding or physical trauma, her blank stare and stillness are signs of emotional shock/shutdown rather than a physical injury.',
          pfa_needed:
            'Great catch! Quiet shutdown is easy to miss during chaotic evacuations. She needs gentle, unhurried PFA and grounding.',
          coping_normal:
            'Look closely: holding her bag upside down and not reacting to her surroundings are signs of acute shock/dissociation, not calm coping.'
        },
        initialStats: { distress: 68, trust: 20 },
        startNode: 'c_approach',
        idealLinkStation: 'counselor_referral',
        acceptableLinkStations: ['counselor_referral', 'quiet_rest_zone'],
        linkExplanation:
          'Persistent shock and fogginess benefit from a warm handoff to the Guidance & Crisis Care Specialist so she does not shoulder duties alone.',
        dialogueNodes: {
          c_approach: {
            emotion: 'blank',
            contextNote: 'Prof. Clara stares quietly at the ground, clutching her upside-down bag.',
            npcText: {
              en: '...Oh. Is the bell still ringing? I thought I was still locking the third-floor laboratory...',
              taglish:
                '...Ay. Tumutunog pa ba ang bell? Akala ko nasa third-floor lab pa ako at nagla-lock ng pinto...'
            },
            allowedTools: ['silence', 'water', 'sensory_grounding'],
            choices: [
              {
                id: 'c1_good',
                text: {
                  en: "Hello Prof. Clara, {ROLE_INTRO} You're safely outside at the Covered Court now, and your students made it out. There's no rush at all, may I sit quietly beside you for a minute?",
                  taglish:
                    'Hello Prof. Clara, {ROLE_INTRO} Nasa ligtas na Covered Court na po kayo ngayon at nakalabas na rin ang mga estudyante. Walang pagmamadali, puwede po ba akong maupo sandali sa tabi niyo?'
                },
                pfaTag: 'GOOD_GENTLE_ORIENTATION',
                tagLabel: 'Gentle Orientation & Consent',
                effects: { distress: -18, trust: +24 },
                feedback: 'Speaking softly, orienting her to present safety, and asking permission to sit respects her dignity.',
                nextNode: 'c_middle'
              },
              {
                id: 'c1_bad_rush',
                text: {
                  en: 'Ma’am! Snap out of it, your bag is upside down and the Dean needs your class headcount immediately!',
                  taglish:
                    'Ma’am! Gumising po kayo, baliktad po bag niyo at hinahanap na ng Dean ang attendance niyo ngayon din!'
                },
                pfaTag: 'TRIGGER_RUSH_SHAME',
                tagLabel: 'Rushing & Pressure',
                effects: { distress: +24, trust: -22 },
                feedback: 'Startling a person in shock or piling urgent tasks on them triggers shame and deepens overwhelm.',
                nextNode: 'c_escalated'
              }
            ]
          },
          c_escalated: {
            emotion: 'anxious',
            contextNote: 'Prof. Clara flinches and her eyes well up as she fumbles with her spilled papers.',
            npcText: {
              en: "I'm sorry... I'm supposed to be the teacher in charge and I can't even keep my hands steady...",
              taglish:
                'Pasensya na... guro ako, dapat malakas ako pero hindi ko man lang mapigilan ang panginginig ng kamay ko...'
            },
            allowedTools: ['silence', 'water', 'sensory_grounding'],
            choices: [
              {
                id: 'c_esc_good',
                text: {
                  en: "Please don't apologize, Ma'am. Even experienced faculty feel shaken after a quake like that. Another colleague can help with the list, let's just take a slow moment here first.",
                  taglish:
                    'Huwag po kayong humingi ng pasensya, Ma’am. Kahit sanay na guro ay nabibigla sa ganitong lindol. May kasamahan tayong makakatulong sa listahan, huminga muna po tayo sandali.'
                },
                pfaTag: 'GOOD_RELIEVE_GUILT',
                tagLabel: 'Relieving Role Guilt',
                effects: { distress: -22, trust: +24 },
                feedback: 'Normalizing a staff member’s reaction and temporarily lifting duty pressure prevents caregiver shame.',
                nextNode: 'c_middle'
              },
              {
                id: 'c_esc_bad',
                text: {
                  en: 'You really have to stay strong so the students do not see you crying.',
                  taglish: 'Kailangan niyo pong magpakatatag agad para hindi kayo makita ng mga estudyante na naiiyak.'
                },
                pfaTag: 'TRIGGER_EMOTIONAL_SUPPRESSION',
                tagLabel: 'Forcing Stoicism',
                effects: { distress: +22, trust: -18 },
                feedback: 'Telling distressed faculty to hide their emotions intensifies guilt and pushes them into shutdown.',
                nextNode: 'c_escalated'
              }
            ]
          },
          c_middle: {
            emotion: 'anxious',
            contextNote: 'Prof. Clara blinks slowly and turns toward you, her voice steadier.',
            npcText: {
              en: 'Thank you for not rushing me. My mind still feels a bit foggy and heavy... I feel like I need a quiet place and maybe someone trained to sit with me for a bit.',
              taglish:
                'Salamat po dahil hindi niyo ako minadali. Medyo lutang at mabigat pa rin ang pakiramdam ko... kailangan ko muna sigurong umupo nang tahimik at makipag-usap sa counselor.'
            },
            allowedTools: ['water', 'sensory_grounding'],
            choices: [
              {
                id: 'c2_good',
                text: {
                  en: "That's a very wise call, Ma'am. I'll stay right beside you and walk you over to our Guidance & Crisis Care counselor so you can rest without worrying about admin tasks.",
                  taglish:
                    'Napakagandang desisyon po iyan, Ma’am. Sasamahan ko po kayo nang dahan-dahan papunta sa Guidance & Crisis Care counselor para makapagpahinga kayo.'
                },
                pfaTag: 'GOOD_WARM_REFERRAL',
                tagLabel: 'Warm Referral',
                effects: { distress: -16, trust: +18 },
                feedback: 'Recognizing when a constituent needs a licensed specialist and offering a warm handoff is textbook PFA.',
                nextNode: 'c_closing'
              },
              {
                id: 'c2_bad',
                text: {
                  en: "You don't need a counselor, I can do a quick therapy session with you right here on the bench.",
                  taglish: 'Hindi niyo na kailangan ng counselor, puwede na po tayong mag-therapy session dito mismo sa bench.'
                },
                pfaTag: 'TRIGGER_OVERSTEP_SCOPE',
                tagLabel: 'Overstepping PFA Scope',
                effects: { distress: +14, trust: -16 },
                feedback: 'PFA is NOT clinical therapy. Staying within your safe helper scope protects the affected person.',
                nextNode: 'c_closing'
              }
            ]
          },
          c_closing: {
            emotion: 'calm',
            contextNote: 'Prof. Clara straightens her bag carefully and smiles with quiet relief.',
            npcText: {
              en: 'Thank you for walking with me. Just having a steady voice beside me made the room stop spinning.',
              taglish: 'Maraming salamat sa pagsama sa akin. Malaking ginhawa ang may kalmadong kasama.'
            },
            allowedTools: [],
            isEndOfListen: true,
            choices: []
          }
        }
      },
      {
        id: 'aira',
        name: 'Aira Santos',
        roleLabel: 'Student Council Officer',
        stressProfile: 'Adaptive Normal Coping',
        playablePFA: false,
        triageCategory: 'coping_normal',
        position: { x: 64, y: 74 },
        defaultEmotion: 'calm',
        avatarPreset: { skin: '#D99B66', hair: '#1E293B', shirt: '#6366F1', hairStyle: 'long' },
        lookCues: [
          'Looks visibly tired and concerned, but is drinking water steadily',
          'Speaking clearly with classmates and passing out extra bottled water',
          'Tells a peer, "That was scary, let’s stick together until the all-clear"'
        ],
        triageFeedback: {
          medical_urgent: 'Aira has no physical injuries or urgent medical symptoms.',
          pfa_needed:
            'Being tired or scared after an earthquake is normal, because Aira is oriented, communicating clearly, and supporting peers, she does not need active PFA right now.',
          coping_normal:
            'Correct! Not everyone at a disaster scene needs PFA. Respecting adaptive coping lets you focus energy on those in acute distress.'
        }
      }
    ]
  },
  {
    id: 'campus_typhoon_02',
    theme: 'typhoon',
    shortLabel: 'Super Typhoon',
    title: 'Super Typhoon & Flash Flood: Main Gate & Gym Shelter',
    incidentSummary: {
      en: 'Heavy monsoon rains have flooded the street outside the Main Gate, stranding students and staff inside the elevated campus gymnasium. Observe the four people near the gate awning and gym stairs to triage medical urgency vs. acute PFA needs.',
      taglish:
        'Baha na sa kalsada sa labas ng Main Gate dahil sa malakas na bagyo kaya na-stranded ang mga estudyante at staff sa gym. Suriin ang apat na tao para malaman kung sino ang kailangan ng medikal muna at sino ang nangangailangan ng PFA.'
    },
    landmarks: [
      { label: 'Flooded Main Gate', pos: 'bottom-3 left-3', style: 'bg-sky-100/90 text-sky-900 border-sky-300' },
      { label: 'Elevated Dry Gym', pos: 'top-3 right-3', style: 'bg-white/90 text-slate-800 border-slate-300' },
      { label: 'Emergency Radio Table', pos: 'top-3 left-3', style: 'bg-indigo-50/90 text-indigo-800 border-indigo-200' }
    ],
    constituents: [
      {
        id: 'toby',
        name: 'Toby Lim',
        roleLabel: 'Grade 11 Student',
        stressProfile: 'Urgent Asthma & Cold Shock',
        playablePFA: false,
        triageCategory: 'medical_urgent',
        position: { x: 66, y: 36 },
        defaultEmotion: 'panicked',
        avatarPreset: { skin: '#F1C27D', hair: '#0F172A', shirt: '#0284C7', hairStyle: 'short' },
        lookCues: [
          'Soaked to the bone and shivering violently near the gym doorway',
          'Audible wheezing on every exhale; lips look slightly bluish',
          'Empty asthma inhaler lying on his lap; struggling to finish a two-word sentence'
        ],
        triageFeedback: {
          medical_urgent:
            'Excellent triage! Audible wheezing, bluish lips, and an empty inhaler signal an acute asthma emergency plus cold shock, get him to the Campus Medical Station immediately!',
          pfa_needed:
            'Look closely at Toby’s physical red flags: audible wheezing, bluish lips, and an empty inhaler require urgent medical treatment before PFA.',
          coping_normal:
            'Urgent miss! Difficulty speaking with audible wheezing and bluish lips is a medical emergency requiring nurses immediately.'
        }
      },
      {
        id: 'mang_roberto',
        name: 'Mang Roberto',
        roleLabel: 'Anxious Parent at Main Gate',
        stressProfile: 'Defensive Anger / Fear for Child',
        playablePFA: true,
        triageCategory: 'pfa_needed',
        position: { x: 24, y: 66 },
        defaultEmotion: 'angry',
        avatarPreset: { skin: '#B5763C', hair: '#334155', shirt: '#B45309', hairStyle: 'short' },
        lookCues: [
          'Waded through knee-deep floodwater; pacing under the gate awning shouting at staff',
          'Jaw clenched, waving a broken umbrella while demanding to enter the wet courtyard',
          'Voice cracks with terror whenever he mentions his Grade 8 daughter, Rica'
        ],
        triageFeedback: {
          medical_urgent:
            'Mang Roberto is wet and exhausted, but shows no acute injury or medical emergency, his shouting is driven by intense parental fear.',
          pfa_needed:
            'Right call! Fear often shows up as anger during disasters. Non-defensive PFA de-escalation keeps everyone safe and helps him reunite calmly.',
          coping_normal:
            'Mang Roberto is highly agitated and at risk of rushing into unsafe flooded corridors, he needs calm de-escalation now.'
        },
        initialStats: { distress: 82, trust: 15 },
        startNode: 'r_approach',
        idealLinkStation: 'info_family_desk',
        acceptableLinkStations: ['info_family_desk', 'quiet_rest_zone'],
        linkExplanation:
          'Guiding Mang Roberto to the Info & Headcount Desk gives him verified confirmation of his daughter’s dry room inside the gym while keeping gate safety intact.',
        dialogueNodes: {
          r_approach: {
            emotion: 'angry',
            contextNote: 'Rain lashes behind the gate. Mang Roberto raises his voice, gripping his umbrella.',
            npcText: {
              en: "Why won't anyone let me inside?! My daughter Rica is in Grade 8 and nobody is answering the school phone! Are you just going to stand there?!",
              taglish:
                'Bakit ayaw niyo akong papasukin?! Nasa Grade 8 ang anak kong si Rica at walang sumasagot sa telepono ng school! Tatayo lang ba kayo diyan?!'
            },
            allowedTools: ['quiet_spot', 'water', 'silence'],
            choices: [
              {
                id: 'r1_good',
                text: {
                  en: "Sir, {ROLE_INTRO} I hear how worried you are about Rica after wading through this flood. Let's step out of the rain right under this dry porch so I can check her section log with you.",
                  taglish:
                    'Sir, {ROLE_INTRO} Ramdam ko po kung gaano kayo nag-aalala kay Rica lalo’t lumusong pa kayo sa baha. Silong muna po tayo dito sa tuyo para ma-check natin nang sabay ang section niya.'
                },
                pfaTag: 'GOOD_NONDEFENSIVE_VALIDATION',
                tagLabel: 'Non-Defensive Validation',
                effects: { distress: -20, trust: +25 },
                feedback: 'Acknowledging the love and fear beneath his anger, without arguing back, instantly lowers defensive tension.',
                nextNode: 'r_middle'
              },
              {
                id: 'r1_bad_power',
                text: {
                  en: "Lower your voice right now, Sir! If you keep shouting at staff, I won't help you look for your daughter!",
                  taglish:
                    'Hinaan niyo boses niyo ngayon din, Sir! Kapag sumigaw pa kayo sa staff, hindi ko kayo tutulungan hanapin ang anak niyo!'
                },
                pfaTag: 'TRIGGER_POWER_STRUGGLE',
                tagLabel: 'Power Struggle Escalation',
                effects: { distress: +20, trust: -25 },
                feedback: 'Matching anger with threats or authority battles triggers escalation and puts both responder and parent at risk.',
                nextNode: 'r_escalated'
              }
            ]
          },
          r_escalated: {
            emotion: 'angry',
            contextNote: 'Mang Roberto steps forward, flushed and breathing heavily.',
            npcText: {
              en: "Don't lecture me about my tone when my kid is stuck in a typhoon! Just tell me where Grade 8 is!",
              taglish: 'Huwag niyo akong pangaralan habang stranded ang anak ko sa bagyo! Sabihin niyo na lang kung nasaan ang Grade 8!'
            },
            allowedTools: ['silence', 'quiet_spot', 'water'],
            choices: [
              {
                id: 'r_esc_good',
                text: {
                  en: "You're right, Sir, you're a father trying to make sure your child is safe, and I shouldn't have argued. I want to help you confirm Rica is okay right now. Come with me out of the rain.",
                  taglish:
                    'Tama po kayo, Sir, magulang kayong nag-aalala sa anak at hindi ako dapat nakipagtalo. Gusto ko pong makita niyo agad na ligtas si Rica. Halika po dito sa tuyo.'
                },
                pfaTag: 'GOOD_DEESCALATE_ALIGN',
                tagLabel: 'De-escalate & Align Goal',
                effects: { distress: -24, trust: +26 },
                feedback: 'Dropping defensiveness and aligning around the shared goal (his child’s safety) dissolves anger quickly.',
                nextNode: 'r_middle'
              },
              {
                id: 'r_esc_bad',
                text: {
                  en: "Other parents are waiting patiently, why can't you follow simple rules like everyone else?",
                  taglish: 'Yung ibang magulang marunong maghintay, bakit hindi kayo marunong sumunod sa patakaran?'
                },
                pfaTag: 'TRIGGER_SHAMING_COMPARISON',
                tagLabel: 'Shaming Comparison',
                effects: { distress: +20, trust: -20 },
                feedback: 'Comparing a frightened parent unfavorably to others escalates hostility and destroys rapport.',
                nextNode: 'r_escalated'
              }
            ]
          },
          r_middle: {
            emotion: 'anxious',
            contextNote: 'Mang Roberto lowers his umbrella and lets out a long, exhausted breath.',
            npcText: {
              en: "Sorry for yelling... the water rose so fast on our street and my phone died. I just need to know Rica's class is dry and accounted for.",
              taglish:
                'Pasensya na sa pagsigaw ko... ang bilis tumaas ng tubig sa amin tapos namatay pa ang phone ko. Gusto ko lang makita na tuyo at kumpleto ang klase ni Rica.'
            },
            allowedTools: ['water', 'silence'],
            choices: [
              {
                id: 'r2_good',
                text: {
                  en: "No need to apologize, Sir, anyone would be terrified. Let's walk to the Info & Headcount Desk inside the dry gym so you can verify Rica's room log and grab a dry towel.",
                  taglish:
                    'Ayos lang po iyon, Sir, kahit sino kakabahan sa ganitong bagyo. Samahan ko po kayo sa Info & Headcount Desk sa loob ng gym para ma-verify ang kuwarto ni Rica at makakuha ng tuyong tuwalya.'
                },
                pfaTag: 'GOOD_PRACTICAL_REUNION',
                tagLabel: 'Practical Verified Next Step',
                effects: { distress: -18, trust: +20 },
                feedback: 'Pairing practical relief (dry shelter) with verified headcount information turns fear into calm cooperation.',
                nextNode: 'r_closing'
              }
            ]
          },
          r_closing: {
            emotion: 'calm',
            contextNote: 'Mang Roberto nods steadily, visibly relieved.',
            npcText: {
              en: 'Thank you for staying patient with me. Lead the way, I will follow you calmly.',
              taglish: 'Salamat sa pasensya mo sa akin. Mauna ka na, susunod ako nang maayos.'
            },
            allowedTools: [],
            isEndOfListen: true,
            choices: []
          }
        }
      },
      {
        id: 'ate_liza',
        name: 'Ate Liza',
        roleLabel: 'Janitorial Staff',
        stressProfile: 'Peer Staff Grief & Caregiver Guilt',
        playablePFA: true,
        triageCategory: 'pfa_needed',
        position: { x: 45, y: 40 },
        defaultEmotion: 'anxious',
        avatarPreset: { skin: '#C68642', hair: '#1E293B', shirt: '#0D9488', hairStyle: 'bun' },
        lookCues: [
          'Hunched on the back gym stairs wiping away tears while holding a dead phone',
          'Saw a neighbor’s post that floodwater reached waist-level in her barangay',
          'Whispers that she feels guilty sitting down while floors still need mopping'
        ],
        triageFeedback: {
          medical_urgent: 'Ate Liza is not physically injured, she is experiencing intense emotional overwhelm and caregiver guilt.',
          pfa_needed: 'Great awareness! Campus staff are disaster survivors too. Peer-to-peer PFA protects colleagues from silent burnout.',
          coping_normal: 'Ate Liza is quietly crying and blaming herself while worrying about her family, she needs warm peer support.'
        },
        initialStats: { distress: 72, trust: 30 },
        startNode: 'l_approach',
        idealLinkStation: 'info_family_desk',
        acceptableLinkStations: ['info_family_desk', 'quiet_rest_zone', 'counselor_referral'],
        linkExplanation:
          'Connecting Ate Liza to the Info, Radio & Charging Station lets her charge her phone or relay a barangay check-in while taking a short break.',
        dialogueNodes: {
          l_approach: {
            emotion: 'anxious',
            contextNote: 'Ate Liza quickly wipes her eyes when she notices you approaching on the steps.',
            npcText: {
              en: "Oh, sorry, I'm just taking two seconds! Water reached waist-deep near my mother's house and my battery died... I should get back to mopping the entrance.",
              taglish:
                'Ay, pasensya na, saglit lang po ito! Hanggang baywang na raw ang baha sa bahay ng nanay ko tapos na-lowbat pa phone ko... balik na ako sa pag-mop sa entrance.'
            },
            allowedTools: ['silence', 'water', 'sensory_grounding'],
            choices: [
              {
                id: 'l1_good',
                text: {
                  en: "Ate Liza, {ROLE_INTRO} Please don't rush back to work, the floors can wait. Hearing about flooding near your mom's house is terrifying. Can I sit here with you for a minute?",
                  taglish:
                    'Ate Liza, {ROLE_INTRO} Huwag ka munang magmadali sa pag-mop, makakapaghintay ang sahig. Nakakatakot talaga yung balita sa bahay ng nanay mo. Puwede ba akong umupo saglit sa tabi mo?'
                },
                pfaTag: 'GOOD_PEER_CARE',
                tagLabel: 'Peer Validation & Relief',
                effects: { distress: -18, trust: +24 },
                feedback: 'Reminding fellow personnel that their humanity comes before chores relieves deep duty guilt.',
                nextNode: 'l_middle'
              },
              {
                id: 'l1_bad_guilt',
                text: {
                  en: "Come on, we all have flooded houses right now, let's stay professional and finish our shift first.",
                  taglish: 'Naku, lahat naman tayo binabaha ngayon, maging professional muna tayo at tapusin ang trabaho.'
                },
                pfaTag: 'TRIGGER_MINIMIZE_PEER',
                tagLabel: 'Minimizing Peer Distress',
                effects: { distress: +22, trust: -22 },
                feedback: 'Dismissing a colleague’s family fear with "everyone has it tough" deepens isolation and self-blame.',
                nextNode: 'l_escalated'
              }
            ]
          },
          l_escalated: {
            emotion: 'overwhelmed',
            contextNote: 'Ate Liza hugs her knees tightly, her shoulders shaking with quiet sobs.',
            npcText: {
              en: "I'm sorry... I shouldn't have come to work today, I left my mother alone...",
              taglish: 'Pasensya na... hindi na dapat ako pumasok ngayon, naiwan kong mag-isa si Nanay...'
            },
            allowedTools: ['silence', 'water', 'sensory_grounding'],
            choices: [
              {
                id: 'l_esc_good',
                text: {
                  en: "I'm so sorry I spoke harshly, Ate Liza. You didn't do anything wrong, none of us knew the flood would rise this fast. Let's pause here together and figure out a way to charge your phone.",
                  taglish:
                    'Pasensya na kung naging mabigat ang nasabi ko, Ate Liza. Wala kang kasalanan, walang may alam na ganito kabilis tataas ang tubig. Pahinga muna tayo saglit at hanapan natin ng charger ang phone mo.'
                },
                pfaTag: 'GOOD_PEER_REPAIR',
                tagLabel: 'Empathetic Repair',
                effects: { distress: -22, trust: +24 },
                feedback: 'Removing blame and shifting to practical care restores a colleague’s sense of support.',
                nextNode: 'l_middle'
              }
            ]
          },
          l_middle: {
            emotion: 'anxious',
            contextNote: 'Ate Liza wipes her cheeks and takes a steadier breath.',
            npcText: {
              en: 'Thank you for understanding... I just wish I could charge my phone or send a message through the emergency radio so I know my mother moved to the second floor.',
              taglish:
                'Salamat sa pag-intindi... sana lang ma-charge ko itong phone o makapag-check sa emergency radio para malaman kong nakaakyat si Nanay sa second floor.'
            },
            allowedTools: ['water'],
            choices: [
              {
                id: 'l2_good',
                text: {
                  en: "Let's walk over to the Info, Radio & Charging Desk right now, we have backup power banks there, and I'll let our team know you're taking a short break.",
                  taglish:
                    'Tara sa Info, Radio & Charging Desk ngayon din, may backup power bank doon, at ako na magsasabi sa team na magpapahinga ka muna saglit.'
                },
                pfaTag: 'GOOD_PRACTICAL_PEER_LINK',
                tagLabel: 'Practical Peer Link',
                effects: { distress: -18, trust: +20 },
                feedback: 'Handling shift cover while linking a colleague to communication tools is practical, compassionate PFA.',
                nextNode: 'l_closing'
              }
            ]
          },
          l_closing: {
            emotion: 'calm',
            contextNote: 'Ate Liza stands up with noticeably lighter shoulders.',
            npcText: {
              en: 'Thank you so much. Knowing I can reach my family makes it so much easier to breathe.',
              taglish: 'Maraming salamat talaga. Mas nakakahinga na ako ngayong alam kong makakatawag ako sa amin.'
            },
            allowedTools: [],
            isEndOfListen: true,
            choices: []
          }
        }
      },
      {
        id: 'sir_dante',
        name: 'Sir Dante',
        roleLabel: 'PE Coach / Admin Marshal',
        stressProfile: 'Adaptive Normal Coping',
        playablePFA: false,
        triageCategory: 'coping_normal',
        position: { x: 80, y: 72 },
        defaultEmotion: 'calm',
        avatarPreset: { skin: '#C68642', hair: '#1E293B', shirt: '#334155', hairStyle: 'short' },
        lookCues: [
          'Looks wet and tired, yet calmly organizing dry mats inside the gym',
          'Checking in on students with a steady, reassuring tone',
          'Already drank warm water and says he’ll rotate off-duty in 15 minutes'
        ],
        triageFeedback: {
          medical_urgent: 'Sir Dante shows no medical red flags.',
          pfa_needed: 'Sir Dante is tired, which is normal, but clearly oriented, pacing himself, and coping effectively.',
          coping_normal: 'Accurate! Sir Dante is practicing healthy adaptive coping and pacing his shifts.'
        }
      }
    ]
  },
  {
    id: 'campus_fire_03',
    theme: 'fire',
    shortLabel: 'Campus Fire',
    title: 'Science Wing Fire & Smoke Evacuation: Open Assembly Field',
    incidentSummary: {
      en: 'An electrical fault sparked smoke and flames in a Chemistry stockroom. Fire marshals contained the wing and everyone evacuated to the open green field while alarms still echo. Assess the four constituents carefully.',
      taglish:
        'Nagkaroon ng sunog at makapal na usok sa Chemistry stockroom dahil sa electrical fault. Ligtas nang nakalabas ang lahat sa open field habang umaalingawngaw pa ang sirena. Suriin ang apat na tao.'
    },
    landmarks: [
      { label: 'Cordoned Science Wing', pos: 'bottom-3 left-3', style: 'bg-amber-100/90 text-amber-900 border-amber-300' },
      { label: 'Shaded Quiet Trees', pos: 'top-3 right-3', style: 'bg-emerald-50/90 text-emerald-800 border-emerald-200' },
      { label: 'Medical Triage Tent', pos: 'top-3 left-3', style: 'bg-rose-50/90 text-rose-800 border-rose-200' }
    ],
    constituents: [
      {
        id: 'mang_nestor',
        name: 'Mang Nestor',
        roleLabel: 'Campus Security Guard',
        stressProfile: 'Urgent Smoke Inhalation (Minimized)',
        playablePFA: false,
        triageCategory: 'medical_urgent',
        position: { x: 26, y: 38 },
        defaultEmotion: 'anxious',
        avatarPreset: { skin: '#B5763C', hair: '#475569', shirt: '#1E3A8A', hairStyle: 'short' },
        lookCues: [
          'Dark soot smudges around his nose and uniform collar after sweeping the hallway',
          'Hoarse, raspy cough and faint wheezing while insisting, "I’m fine, check the students!"',
          'Pausing mid-sentence to catch his breath, hand braced on a fence post'
        ],
        triageFeedback: {
          medical_urgent:
            'Critical save! Soot around the nose, hoarseness, and wheezing are classic red flags of smoke inhalation. Even when duty-driven staff say "I’m fine," medics MUST evaluate them immediately.',
          pfa_needed:
            'Look at his physical symptoms: soot around the airway, hoarse voice, and wheezing indicate urgent smoke inhalation, medical care comes first!',
          coping_normal:
            'Dangerous trap! Responders frequently minimize their own injuries out of duty. Soot and hoarseness require immediate medical triage.'
        }
      },
      {
        id: 'jomar',
        name: 'Jomar Reyes',
        roleLabel: 'Lab Technician',
        stressProfile: 'Acute Self-Blame & Guilt',
        playablePFA: true,
        triageCategory: 'pfa_needed',
        position: { x: 40, y: 74 },
        defaultEmotion: 'anxious',
        avatarPreset: { skin: '#D99B66', hair: '#0F172A', shirt: '#0F766E', hairStyle: 'short', glasses: true },
        lookCues: [
          'Hunched on the field curb with his head in his hands, gripping lab keys tightly',
          'Muttering, "What if I left a circuit on? Everyone is going to blame me..."',
          'Flinches and shrinks inward whenever faculty walk past'
        ],
        triageFeedback: {
          medical_urgent: 'Jomar was outside when smoke began and has no physical injury or soot, his distress is intense guilt and fear of blame.',
          pfa_needed: 'Correct! Staff involved near an incident often spiral into painful self-blame. Offer non-judgmental PFA without interrogating him.',
          coping_normal: 'Jomar is visibly trembling and overwhelmed by shame, he needs supportive, non-interrogative PFA.'
        },
        initialStats: { distress: 74, trust: 22 },
        startNode: 'j_approach',
        idealLinkStation: 'counselor_referral',
        acceptableLinkStations: ['counselor_referral', 'quiet_rest_zone'],
        linkExplanation:
          'Acute guilt and incident-related shock benefit from a quiet, judgment-free space and a warm check-in with the Campus Guidance & Crisis Care Specialist.',
        dialogueNodes: {
          j_approach: {
            emotion: 'anxious',
            contextNote: 'Jomar stares down at his lab keys, trembling as fire trucks idle nearby.',
            npcText: {
              en: "I locked that stockroom an hour ago... what if I missed a faulty socket? Everyone's staring at me, I ruined the whole wing!",
              taglish:
                'Ako nag-lock ng stockroom isang oras ang nakalipas... paano kung may nakaligtaan akong saksakan? Lahat nakatingin sa akin, kasalanan ko ito!'
            },
            allowedTools: ['quiet_spot', 'water', 'silence'],
            choices: [
              {
                id: 'j1_good',
                text: {
                  en: "Jomar, {ROLE_INTRO} I'm not here to investigate or blame you, fire investigators handle causes later. Right now I just want to make sure you're okay. Want to sit in the shade away from the crowd?",
                  taglish:
                    'Jomar, {ROLE_INTRO} Hindi ako nandito para mag-imbestiga o manisi, trabaho ng fire investigators iyon mamaya. Ang mahalaga ngayon ay ligtas ka. Gusto mo bang umupo muna sa lilim malayo sa tao?'
                },
                pfaTag: 'GOOD_NONJUDGMENTAL_SUPPORT',
                tagLabel: 'Non-Judgmental Presence',
                effects: { distress: -20, trust: +26 },
                feedback: 'Clearly separating PFA care from incident investigation lifts immediate fear and builds deep trust.',
                nextNode: 'j_middle'
              },
              {
                id: 'j1_bad_interrogate',
                text: {
                  en: 'Be honest with me right now: did you unplug the incubator and sign the safety log before leaving?',
                  taglish: 'Maging tapat ka nga ngayon: binunot mo ba ang incubator at pumirma ka ba sa safety log bago ka umalis?'
                },
                pfaTag: 'TRIGGER_INTERROGATION',
                tagLabel: 'Interrogating During Distress',
                effects: { distress: +24, trust: -24 },
                feedback: 'Turning PFA into a fact-finding interrogation spikes shame and triggers emotional withdrawal.',
                nextNode: 'j_escalated'
              }
            ]
          },
          j_escalated: {
            emotion: 'overwhelmed',
            contextNote: 'Jomar grips his knees tightly and pulls away, eyes reddening.',
            npcText: {
              en: "See? Even you think it's my fault! Please just leave me alone...",
              taglish: 'Kita mo na? Pati ikaw iniisip na kasalanan ko! Iwanan mo na lang muna ako...'
            },
            allowedTools: ['silence', 'water', 'quiet_spot'],
            choices: [
              {
                id: 'j_esc_good',
                text: {
                  en: "I'm really sorry, Jomar, asking that was unfair and not my role. Nobody has blamed you, and everyone evacuated safely. Let's just step into the shade and catch our breath.",
                  taglish:
                    'Pasensya na talaga, Jomar, mali na tinanong ko iyon. Walang naninisi sa iyo, at ligtas na nakalabas ang lahat. Puwede tayong maupo muna sa lilim para makahinga ka.'
                },
                pfaTag: 'GOOD_REPAIR_BOUNDARY',
                tagLabel: 'Apology & Clear Support Role',
                effects: { distress: -24, trust: +24 },
                feedback: 'Apologizing promptly and clarifying that your only role is human care helps repair safety.',
                nextNode: 'j_middle'
              }
            ]
          },
          j_middle: {
            emotion: 'anxious',
            contextNote: 'Jomar loosens his grip on the keys and exhales heavily.',
            npcText: {
              en: "Thanks for not grilling me... my stomach is still in knots and I feel exhausted. I don't think I can face a crowd of questions right now.",
              taglish:
                'Salamat dahil hindi mo ako ginisa... naninikip pa rin ang tiyan ko at nanghihina ako. Parang hindi ko kayang humarap sa maraming tanong ngayon.'
            },
            allowedTools: ['water', 'sensory_grounding'],
            choices: [
              {
                id: 'j2_good',
                text: {
                  en: "You don't have to face any crowd right now. Let's walk over to the Quiet Rest Corner or check in privately with our campus counselor so you can decompress first.",
                  taglish:
                    'Hindi mo kailangang humarap sa kahit kanino ngayon. Samahan kita sa Quiet Rest Corner o sa campus counselor para makapagpahinga ka nang tahimik.'
                },
                pfaTag: 'GOOD_PROTECTIVE_LINK',
                tagLabel: 'Protective Rest & Support',
                effects: { distress: -18, trust: +20 },
                feedback: 'Shielding a shaken staff member from rumor/crowds and offering private counselor support protects wellbeing.',
                nextNode: 'j_closing'
              }
            ]
          },
          j_closing: {
            emotion: 'calm',
            contextNote: 'Jomar pockets his keys and stands up more steadily.',
            npcText: {
              en: 'I really appreciate you standing by me. Having one person treat me like a human being instead of a suspect helped so much.',
              taglish: 'Maraming salamat sa pag-alalay mo. Malaking ginhawa na may nakaintindi sa akin.'
            },
            allowedTools: [],
            isEndOfListen: true,
            choices: []
          }
        }
      },
      {
        id: 'bea',
        name: 'Bea Alonzo-Cruz',
        roleLabel: '1st-Year Student',
        stressProfile: 'Alarm & Smoke Sensory Overload',
        playablePFA: true,
        triageCategory: 'pfa_needed',
        position: { x: 74, y: 42 },
        defaultEmotion: 'panicked',
        avatarPreset: { skin: '#F1C27D', hair: '#1E293B', shirt: '#7C3AED', hairStyle: 'long' },
        lookCues: [
          'Sitting on the grass near the loud fire alarm speaker, hands clamped tightly over both ears',
          'Rocking back and forth with eyes squeezed shut, breathing fast',
          'Flinches sharply when a classmate taps her shoulder unexpectedly'
        ],
        triageFeedback: {
          medical_urgent: 'Bea was on the ground floor away from smoke and has no burns or wheezing, she is experiencing severe sensory overload.',
          pfa_needed: 'Spot on! Loud alarms and startling touch trigger sensory overwhelm. Approach visibly from the front, lower noise, and avoid sudden touch.',
          coping_normal: 'Bea is covering her ears, rocking, and shutting out her surroundings due to acute sensory panic, she needs gentle PFA.'
        },
        initialStats: { distress: 78, trust: 20 },
        startNode: 'b_approach',
        idealLinkStation: 'quiet_rest_zone',
        acceptableLinkStations: ['quiet_rest_zone', 'counselor_referral'],
        linkExplanation:
          'Moving Bea away from sirens into the Quiet Rest & Relief Corner with drinking water directly addresses sensory overload.',
        dialogueNodes: {
          b_approach: {
            emotion: 'panicked',
            contextNote: 'Fire alarms echo across the field. Bea presses her palms hard against her ears.',
            npcText: {
              en: "Make it stop, it's too loud! Don't touch me, please, everything is spinning!",
              taglish: 'Patigilin niyo, ang sakit sa tainga! Huwag niyo akong hawakan, umiikot ang paligid!'
            },
            allowedTools: ['quiet_spot', 'breathing', 'sensory_grounding'],
            choices: [
              {
                id: 'b1_good',
                text: {
                  en: "Hi Bea, {ROLE_INTRO} I won't touch you, I'm staying right in front where you can see me. The alarm is really piercing here. When you're ready, we can move together to those quiet trees further back.",
                  taglish:
                    'Hi Bea, {ROLE_INTRO} Hindi kita hahawakan, dito lang ako sa harap kung saan mo ako nakikita. Sobrang sakit talaga sa tainga ng sirena dito. Pag handa ka na, lipat tayo sa tahimik na lilim doon sa malayo.'
                },
                pfaTag: 'GOOD_NO_TOUCH_SENSORY',
                tagLabel: 'Respecting Space & Reducing Noise',
                effects: { distress: -20, trust: +24 },
                feedback: 'Respecting physical boundaries (no startling touch), staying visible, and reducing noise are essential for sensory overload.',
                nextNode: 'b_middle'
              },
              {
                id: 'b1_bad_touch',
                text: {
                  en: '(Firmly grab her shoulders) Hey! Look at me, listen to all the evacuation announcements right now!',
                  taglish: '(Hawakan nang mahigpit ang balikat niya) Hoy! Tumingin ka sa akin, makinig ka sa lahat ng announcements ngayon!'
                },
                pfaTag: 'TRIGGER_STARTLING_TOUCH',
                tagLabel: 'Startling Touch & Info Overload',
                effects: { distress: +22, trust: -24 },
                feedback: 'Grabbing someone who is in sensory overload or flooding them with instructions worsens panic.',
                nextNode: 'b_escalated'
              }
            ]
          },
          b_escalated: {
            emotion: 'overwhelmed',
            contextNote: 'Bea curls tighter and pulls back, crying through rapid breaths.',
            npcText: {
              en: "Stop grabbing me! I can't hear anything except the siren!",
              taglish: 'Huwag mo akong hawakan! Wala na akong marinig kundi yung sirena!'
            },
            allowedTools: ['quiet_spot', 'breathing', 'sensory_grounding'],
            choices: [
              {
                id: 'b_esc_good',
                text: {
                  en: "I'm stepping back right now, hands off, you're safe. Take your time. Whenever you want, just follow me slowly away from the speaker.",
                  taglish:
                    'Aatras ako ngayon, hindi kita hahawakan, ligtas ka. Huwag kang magmadali. Pag kaya mo na, sunod ka lang nang dahan-dahan palayo sa speaker.'
                },
                pfaTag: 'GOOD_SPACE_REPAIR',
                tagLabel: 'Immediate Space & Safety',
                effects: { distress: -22, trust: +24 },
                feedback: 'Stepping back immediately and restoring personal control lets an overwhelmed student decompress safely.',
                nextNode: 'b_middle'
              }
            ]
          },
          b_middle: {
            emotion: 'anxious',
            contextNote: 'Further from the alarms, Bea lowers her hands slowly from her ears.',
            npcText: {
              en: 'Okay... the ringing is quieter over here. Thank you for not grabbing me or shouting. My throat feels dry and my heart is still racing a little.',
              taglish:
                'Okay... mas mahina na yung ingay dito. Salamat dahil hindi mo ako hinawakan o sinigawan. Tuyo lang lalamunan ko at mabilis pa konti tibok ng puso ko.'
            },
            allowedTools: ['water', 'breathing'],
            choices: [
              {
                id: 'b2_good',
                text: {
                  en: "You did great walking over here. Let's get you a bottle of water at the Quiet Rest Corner so you can sit peacefully until the alarms are shut off.",
                  taglish:
                    'Ang galing mo dahil nakalakad ka rito. Kuha tayo ng tubig sa Quiet Rest Corner para makaupo ka nang payapa hanggang mamatay ang sirena.'
                },
                pfaTag: 'GOOD_CALM_LINK',
                tagLabel: 'Sensory-Safe Next Step',
                effects: { distress: -18, trust: +18 },
                feedback: 'Offering hydration and a low-stimulation rest corner completes gentle stabilization.',
                nextNode: 'b_closing'
              }
            ]
          },
          b_closing: {
            emotion: 'calm',
            contextNote: 'Bea nods with a relaxed posture and steady breathing.',
            npcText: {
              en: 'That sounds really good. Thank you for listening to what I actually needed.',
              taglish: 'Maganda po iyon. Salamat dahil pinakinggan mo ang kailangan ko.'
            },
            allowedTools: [],
            isEndOfListen: true,
            choices: []
          }
        }
      },
      {
        id: 'ms_grace',
        name: 'Ms. Grace',
        roleLabel: 'Biology Instructor',
        stressProfile: 'Adaptive Normal Coping',
        playablePFA: false,
        triageCategory: 'coping_normal',
        position: { x: 64, y: 76 },
        defaultEmotion: 'calm',
        avatarPreset: { skin: '#E0AC69', hair: '#334155', shirt: '#059669', hairStyle: 'short' },
        lookCues: [
          'Calmly checking off her class roster in the shade away from the smoke',
          'Speaking in an even voice while reminding students to drink water',
          'No signs of physical symptoms, disorientation, or panic'
        ],
        triageFeedback: {
          medical_urgent: 'Ms. Grace has no smoke exposure or medical symptoms.',
          pfa_needed: 'Ms. Grace is steady, clear-headed, and managing her class well, no active PFA intervention needed.',
          coping_normal: 'Correct! Recognizing adaptive coping keeps campus response resources focused where they matter most.'
        }
      }
    ]
  }
];

const LEARNING_MODULES = [
  {
    id: 'pfa_foundations',
    number: '01',
    duration: '2 min',
    accent: 'teal',
    title: { en: 'PFA Foundations & Scope', taglish: 'Mga Prinsipyo at Saklaw ng PFA' },
    subtitle: {
      en: 'Look · Listen · Link: what campus staff can safely do',
      taglish: 'Look · Listen · Link: ang ligtas na papel ng bawat campus staff'
    },
    summary: {
      en: 'Psychological First Aid (PFA) is humane, practical, and supportive care right after a crisis. Every member of the academic community, guards, janitors, admin, and teachers, can practice it safely.',
      taglish:
        'Ang Psychological First Aid (PFA) ay makatao at praktikal na pag-alalay pagkatapos ng sakuna. Kahit sino sa campus, guard, janitorial, admin, o guro, ay maaaring magbigay ng ligtas na PFA.'
    },
    keyPoints: [
      {
        tag: { en: '1 · LOOK', taglish: '1 · LOOK (Magmasid)' },
        heading: { en: 'Safety & Urgent Needs First', taglish: 'Kaligtasan at Medikal Muna' },
        body: {
          en: 'Check if the area is safe. Always address bleeding, asthma, or smoke inhalation before emotional support.',
          taglish: 'Siguraduhing ligtas ang lugar. Laging unahin ang sugat, hirap sa paghinga, o smoke inhalation bago ang usapang emosyonal.'
        }
      },
      {
        tag: { en: '2 · LISTEN', taglish: '2 · LISTEN (Makinig)' },
        heading: { en: 'Calm Presence Without Pressure', taglish: 'Kalmadong Presensya Nang Walang Pilit' },
        body: {
          en: 'Introduce your campus role gently, listen without interrupting, and never force anyone to recount traumatic details.',
          taglish: 'Magpakilala nang mahinahon, makinig nang hindi sumasabat, at huwag pilitin ang tao na ikuwento ang nakakatakot na detalye.'
        }
      },
      {
        tag: { en: '3 · LINK', taglish: '3 · LINK (Iugnay)' },
        heading: { en: 'Practical Help & Boundaries', taglish: 'Praktikal na Tulong at Tamang Referral' },
        body: {
          en: 'Connect constituents to verified headcount desks, water, loved ones, or counselors. PFA is NOT clinical therapy.',
          taglish: 'Ikonekta sila sa verified na impormasyon, tubig, pamilya, o counselor. Ang PFA ay HINDI therapy o pagda-diagnose.'
        }
      }
    ],
    comparisons: [
      {
        avoid: { en: 'Acting like a therapist or diagnosing PTSD in the field', taglish: 'Pag-diagnose ng PTSD o pag-aasta na parang therapist' },
        useInstead: { en: 'Offering steady presence and warm referral to campus counselors', taglish: 'Kalmadong alalay at maayos na pag-refer sa guidance counselor' },
        why: {
          en: 'Respecting your scope prevents unintended harm and gets complex cases to licensed specialists.',
          taglish: 'Ang pagkilala sa hangganan ng PFA ay umiiwas sa pinsala at nagdadala ng mabibigat na kaso sa propesyonal.'
        }
      }
    ],
    quickCheck: {
      question: {
        en: 'Which statement best describes Psychological First Aid for academic staff?',
        taglish: 'Alin sa mga sumusunod ang pinakatamang paglalarawan ng PFA para sa campus staff?'
      },
      options: [
        {
          id: 'a',
          text: {
            en: 'Asking affected students to describe every scary detail immediately.',
            taglish: 'Pagpapakuwento sa estudyante ng bawat nakakatakot na detalye agad.'
          },
          isCorrect: false,
          explanation: {
            en: 'Forced retelling right after a disaster can worsen trauma responses.',
            taglish: 'Ang sapilitang pagpapakuwento ng trauma pagkatapos ng sakuna ay maaaring magpalala ng distress.'
          }
        },
        {
          id: 'b',
          text: {
            en: 'Providing calm, practical care, lowering distress, and linking people to verified support.',
            taglish: 'Pagbibigay ng kalmadong alalay, pagpapababa ng kaba, at pag-uugnay sa tamang tulong.'
          },
          isCorrect: true,
          explanation: {
            en: 'Correct! PFA focuses on safety, calm presence, practical help, and empowering next steps.',
            taglish: 'Tama! Nakatuon ang PFA sa kaligtasan, kalmadong presensya, praktikal na tulong, at maayos na referral.'
          }
        }
      ]
    },
    practiceScenarioId: 'campus_earthquake_01'
  },
  {
    id: 'reading_cues',
    number: '02',
    duration: '2 min',
    accent: 'sky',
    title: { en: 'Spotting Distress Signals', taglish: 'Pagkilala sa mga Palatandaan ng Distress' },
    subtitle: {
      en: 'Loud panic, quiet shock, defensive anger, and medical red flags',
      taglish: 'Malakas na panic, tahimik na shock, galit na may takot, at medical red flags'
    },
    summary: {
      en: 'Distress does not look identical on everyone. Training your eyes to distinguish medical red flags, hyperarousal, quiet shutdown, and adaptive coping prevents missed help.',
      taglish:
        'Hindi pare-pareho ang hitsura ng distress. Mahalagang makita ang pagkakaiba ng medical emergency, panic, tahimik na pagkatulala, at normal na pag-cope.'
    },
    keyPoints: [
      {
        tag: { en: 'URGENT MEDICAL', taglish: 'UNAHIN ANG MEDIKAL' },
        heading: { en: 'Physical Red Flags', taglish: 'Pisikal na Red Flags' },
        body: {
          en: 'Active bleeding, pale dizziness, audible wheezing/bluish lips, or soot + hoarse cough ALWAYS go to Medics first.',
          taglish: 'Pagdurugo, pamumutla/pagkahilo, hika/asul na labi, o uling at paos na ubo: laging Medics muna bago PFA.'
        }
      },
      {
        tag: { en: 'QUIET SHUTDOWN', taglish: 'TAHIMIK NA SHOCK' },
        heading: { en: 'Easy to Overlook', taglish: 'Madalas Hindi Napapansin' },
        body: {
          en: 'Blank staring, stillness, or not reacting to whistles signals dissociation/shock needing gentle grounding.',
          taglish: 'Pagkatulala, hindi paggalaw, o kawalan ng reaksyon sa paligid ay palatandaan ng shock.'
        }
      },
      {
        tag: { en: 'DEFENSIVE ANGER', taglish: 'GALIT NA MAY TAKOT' },
        heading: { en: 'Fear in Disguise', taglish: 'Takot na Nakakubli sa Galit' },
        body: {
          en: 'Shouting parents are often terrified about their children. Non-defensive validation de-escalates faster than arguing.',
          taglish: 'Ang sumisigaw na magulang ay kadalasang sobrang natatakot para sa anak. Ang kalmadong tugon ang nakakapagpababa ng tensyon.'
        }
      },
      {
        tag: { en: 'NORMAL COPING', taglish: 'NORMAL NA PAG-COPE' },
        heading: { en: 'Respect Resilience', taglish: 'Igalang ang Katatagan' },
        body: {
          en: 'Looking tired while drinking water, talking clearly, and helping peers is healthy adaptive coping.',
          taglish: 'Ang pagiging pagod habang maayos namang nakakakilos at nakakatulong ay normal na pag-cope.'
        }
      }
    ],
    comparisons: [],
    quickCheck: {
      question: {
        en: 'A security guard has soot on his collar and a hoarse cough while saying "I\'m fine." What comes first?',
        taglish: 'May uling sa kwelyo at paos ang ubo ng guard pero sabi niya "Okay lang ako." Ano ang dapat unahin?'
      },
      options: [
        {
          id: 'a',
          text: { en: 'Move on to crying students since he said he is fine.', taglish: 'Puntahan na lang ang umiiyak na estudyante dahil sabi niya okay siya.' },
          isCorrect: false,
          explanation: {
            en: 'Duty-driven responders often minimize urgent symptoms. Soot and hoarseness signal possible smoke inhalation.',
            taglish: 'Madalas minamaliit ng staff ang sariling sintomas. Red flag ng smoke inhalation ang uling at paos na ubo.'
          }
        },
        {
          id: 'b',
          text: { en: 'Immediate medical triage at First Aid for possible smoke inhalation.', taglish: 'Unahin agad ang medikal na pagsusuri sa First Aid para sa smoke inhalation.' },
          isCorrect: true,
          explanation: {
            en: 'Spot on! Urgent medical needs always come first, even when colleagues insist they are okay.',
            taglish: 'Tama! Laging nauuna ang urgent medical need kahit sinasabi ng kasamahan na kaya pa niya.'
          }
        }
      ]
    },
    practiceScenarioId: 'campus_fire_03'
  },
  {
    id: 'trigger_watch',
    number: '03',
    duration: '3 min',
    accent: 'rose',
    title: { en: 'Trigger Watch: Say This, Not That', taglish: 'Iwas-Trigger: Ano ang Sasabihin at Iiwasan' },
    subtitle: {
      en: 'Avoid well-meaning phrases that accidentally worsen distress',
      taglish: 'Iwasan ang mga linyang mukhang nakakatulong pero nakakapagpalala ng kaba'
    },
    summary: {
      en: 'Many triggering responses come from good intentions. Review each comparison card below to see why common phrases escalate panic or shame, and what works better.',
      taglish:
        'Maraming nakaka-trigger na linya ay galing sa mabuting intensyon. Tingnan kung bakit nakakasama ang ilang karaniwang salita at ano ang mas ligtas na ipalit.'
    },
    keyPoints: [],
    comparisons: [
      {
        avoid: { en: '"Calm down! You\'re overreacting."', taglish: '"Kumalma ka nga! OA ka na."' },
        useInstead: { en: '"That was really scary. I\'m right here, let\'s take one slow breath."', taglish: '"Nakakatakot talaga iyon. Nandito lang ako, huminga tayo nang mabagal."' },
        why: {
          en: 'Commanding someone to calm down invalidates an involuntary survival response.',
          taglish: 'Ang pag-utos na kumalma ay nagpaparamdam na mali ang takot nila at nagpapataas ng panic.'
        }
      },
      {
        avoid: { en: '"At least you\'re alive, others have it worse!"', taglish: '"At least buhay ka, mas malala pa ang iba!"' },
        useInstead: { en: '"It makes complete sense that you\'re shaken right now."', taglish: '"Natural lang na mabigla at manginig ka ngayon."' },
        why: {
          en: 'Toxic positivity layers guilt and shame on top of fear.',
          taglish: 'Ang toxic positivity ay nagdaragdag ng hiya at konsensya sa ibabaw ng takot.'
        }
      },
      {
        avoid: { en: '"I 100% promise your family is safe."', taglish: '"Promise, 100% ligtas na ang pamilya mo."' },
        useInstead: { en: '"I won\'t guess, let\'s check the verified Info Desk together."', taglish: '"Ayaw kong manghula, tingnan natin nang sabay sa verified Info Desk."' },
        why: {
          en: 'Unverified promises destroy trust if accurate news differs or takes time.',
          taglish: 'Ang pangakong walang basehan ay sumisira ng tiwala kapag iba ang lumabas na balita.'
        }
      },
      {
        avoid: { en: '"Lower your voice or I won\'t help you!"', taglish: '"Hinaan mo boses mo kung gusto mong matulungan!"' },
        useInstead: { en: '"I hear how worried you are for your child. Let\'s check her log together."', taglish: '"Ramdam ko ang pag-aalala mo sa anak mo. I-check natin nang sabay ang section niya."' },
        why: {
          en: 'Power struggles escalate conflict; validating fear beneath anger dissolves tension.',
          taglish: 'Ang pagsasabayan ng galit ay nagpapalala ng gulo; ang pagkilala sa takot ang nagpapakalma.'
        }
      }
    ],
    quickCheck: {
      question: {
        en: 'A panicked student asks, "What if my sister\'s building collapsed?!" Which response avoids triggering panic or false trust?',
        taglish: 'Tanong ng kinakabahang estudyante, "Paano kung gumuho ang building ng kapatid ko?!" Alin ang pinakaligtas na sagot?'
      },
      options: [
        {
          id: 'a',
          text: {
            en: '"I hear how worried you are. I don\'t have that list yet, so let\'s walk to the Info Desk together when you\'re ready."',
            taglish: '"Natural lang na mag-alala ka. Wala pa sa akin ang listahan, kaya samahan kita sa Info Desk pag handa ka na."'
          },
          isCorrect: true,
          explanation: {
            en: 'Great! Honest information + validating fear + empowering a safe step is gold-standard PFA.',
            taglish: 'Magaling! Tapat na impormasyon, pagkilala sa takot, at malinaw na hakbang ang pinakamabisang PFA.'
          }
        },
        {
          id: 'b',
          text: {
            en: '"Don\'t worry, I\'m 100% sure that building didn\'t even get a scratch!"',
            taglish: '"Huwag kang mag-alala, 100% siguradong ni walang gasgas ang building na iyon!"'
          },
          isCorrect: false,
          explanation: {
            en: 'Unverified guarantees risk shattering trust if any damage or delay is reported.',
            taglish: 'Delikado ang magbigay ng garantiyang hindi pa beripikado dahil maaari itong makasira ng tiwala.'
          }
        }
      ]
    },
    practiceScenarioId: 'campus_typhoon_02'
  },
  {
    id: 'grounding_care',
    number: '04',
    duration: '2 min',
    accent: 'indigo',
    title: { en: 'Grounding Tools & Staff Self-Care', taglish: 'Grounding Tools at Pangangalaga sa Sarili' },
    subtitle: {
      en: 'Non-verbal stabilization techniques and caring for campus helpers',
      taglish: 'Mga hindi pasalitang paraan ng pagpapakalma at pag-aalaga sa kapwa staff'
    },
    summary: {
      en: 'Sometimes the strongest Psychological First Aid uses few words: lowering noise, offering water, sitting in calm silence, or pacing slow breaths, while caring for fellow responders too.',
      taglish:
        'Minsan ang pinakamabisang PFA ay hindi kailangan ng maraming salita: paglipat sa tahimik, pag-aalok ng tubig, kalmadong katahimikan, at pag-aalaga sa kapwa staff.'
    },
    keyPoints: [
      {
        tag: { en: 'PACED BREATHING', taglish: 'PACED BREATHING' },
        heading: { en: 'Model, Do Not Command', taglish: 'Sabayan, Huwag Utusan' },
        body: {
          en: 'Invite a hyperventilating person to match a steady 4s Inhale · 2s Hold · 4s Exhale rhythm together.',
          taglish: 'Anyayahan ang hinihingal na sumabay sa 4s hinga · 2s pigil · 4s buga imbes na utusan lang.'
        }
      },
      {
        tag: { en: '5-4-3-2-1 GROUNDING', taglish: 'SENSORY GROUNDING' },
        heading: { en: 'Anchor Shock to the Present', taglish: 'Ibalik ang Isip sa Kasalukuyan' },
        body: {
          en: 'For blank staring or fogginess, gently invite them to notice solid things they can see, feel, and hear right now.',
          taglish: 'Para sa natulala, marahang ipapansin ang mga bagay na nakikita, nararamdaman, at naririnig ngayon.'
        }
      },
      {
        tag: { en: 'ACTIVE SILENCE', taglish: 'KALMADONG KATAHIMIKAN' },
        heading: { en: 'Presence Without Pressure', taglish: 'Presensya Nang Walang Pilit' },
        body: {
          en: 'Sitting calmly beside a shocked or crying person communicates safety without forcing conversation.',
          taglish: 'Ang tahimik na pag-upo sa tabi ng naiiyak o nabigla ay nagpaparamdam ng suporta nang walang pilit.'
        }
      },
      {
        tag: { en: 'PEER & SELF-CARE', taglish: 'ALALAY SA KAPWA STAFF' },
        heading: { en: 'Helpers Are Survivors Too', taglish: 'Tao Rin ang mga Tumutulong' },
        body: {
          en: 'Faculty, guards, janitors, and admin staff also worry about their own families. Relieve duty guilt and rotate breaks.',
          taglish: 'May sariling pamilya ring inaalala ang campus staff. Magtulungan sa pahinga at huminto saglit kapag kailangan.'
        }
      }
    ],
    comparisons: [],
    quickCheck: {
      question: {
        en: 'When is "Active Silence" especially helpful during Psychological First Aid?',
        taglish: 'Kailan lalong nakakatulong ang "Active Silence" o tahimik na pakikiupo sa PFA?'
      },
      options: [
        {
          id: 'a',
          text: {
            en: 'When someone is in quiet shock, tearful, or struggling to gather thoughts.',
            taglish: 'Kapag ang tao ay natulala sa shock, umiiyak, o nahihirapang mag-ipon ng sasabihin.'
          },
          isCorrect: true,
          explanation: {
            en: 'Exactly right! Unhurried silence removes pressure and communicates steady human safety.',
            taglish: 'Tama! Tinatanggal ng kalmadong katahimikan ang bigat na sumagot agad.'
          }
        },
        {
          id: 'b',
          text: {
            en: 'Only when you forget what to say and want to walk away quickly.',
            taglish: 'Kapag nakalimutan mo lang ang sasabihin at gusto mo nang umalis agad.'
          },
          isCorrect: false,
          explanation: {
            en: 'Active Silence is intentional, attentive presence, staying calm and ready at their pace.',
            taglish: 'Ang Active Silence ay sinasadyang pakikinig, nananatiling kalmado at handang umalalay.'
          }
        }
      ]
    },
    practiceScenarioId: 'campus_typhoon_02'
  }
];

/**
 * ============================================================================
 * 3. HELPER FUNCTIONS (BILINGUAL + LIVE BEHAVIORAL & MOOD DESCRIPTORS)
 * ============================================================================
 */
function resolveText(val, lang = 'en') {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.en || '';
}

function getLiveBehavior({ emotion, distress, escalationTriggered, lastToolUsed, usedTools }) {
  if (escalationTriggered) {
    return {
      tone: 'danger',
      moodWord: { en: 'Overwhelmed · Pulling Away', taglish: 'Nabigla nang Sobra · Lumalayo' },
      breathing: { en: 'Gasping / Rapid chest heave', taglish: 'Mabilis at putol-putol ang hinga' },
      posture: { en: 'Turning away, shoulders rigid', taglish: 'Tumatalikod, naninigas ang balikat' },
      voiceGaze: { en: 'Breaking voice, avoiding eye contact', taglish: 'Nanginginig ang boses, umiiwas ng tingin' }
    };
  }

  if (emotion === 'angry') {
    return {
      tone: 'danger',
      moodWord:
        distress >= 75
          ? { en: 'Agitated · Shouting from Fear', taglish: 'Balisa · Sumisigaw sa Takot' }
          : { en: 'Defensive · Tense & Guarded', taglish: 'Defensibo · Tensyonado Pa' },
      breathing: { en: 'Heavy, sharp exhales', taglish: 'Mabigat at mabilis ang paghinga' },
      posture: { en: 'Jaw clenched, pacing / gripping object', taglish: 'Nakasimangot, nakakuyom ang kamay' },
      voiceGaze: { en: 'Raised urgent tone, intense stare', taglish: 'Malakas ang boses, matalim ang tingin' }
    };
  }

  if (emotion === 'panicked' || emotion === 'overwhelmed' || distress >= 75) {
    const breathImproved = lastToolUsed === 'breathing';
    return {
      tone: 'danger',
      moodWord: breathImproved
        ? { en: 'Slowing Down · Still Shaken', taglish: 'Bahagyang Bumabagal · Nanginginig Pa' }
        : { en: 'Hyperventilating · Acute Panic', taglish: 'Hinihingal · Matinding Panic' },
      breathing: breathImproved
        ? { en: 'Attempting deeper exhales with you', taglish: 'Sinusubukang sumabay sa mabagal na hinga' }
        : { en: 'Rapid, shallow chest breathing', taglish: 'Mabilis at mababaw na paghinga' },
      posture: usedTools.includes('quiet_spot')
        ? { en: 'Less flinching away from noise, hands trembling', taglish: 'Hindi na gaano nabibigla sa ingay, nanginginig pa' }
        : { en: 'Hunched tightly, trembling hands', taglish: 'Nakabaluktot, nanginginig ang kamay' },
      voiceGaze: { en: 'Darting eyes, rushed fractured speech', taglish: 'Palingon-lingon, nagmamadaling pagsasalita' }
    };
  }

  if (emotion === 'blank') {
    const grounded = lastToolUsed === 'sensory_grounding' || lastToolUsed === 'silence';
    return {
      tone: 'muted',
      moodWord: grounded
        ? { en: 'Re-orienting · Slowly Responding', taglish: 'Dahan-dahang Nagigising sa Paligid' }
        : { en: 'Frozen · Blank Stare (Shock)', taglish: 'Natulala · Tahimik na Shock' },
      breathing: { en: 'Very quiet, shallow pauses', taglish: 'Mahina at halos hindi mapansing paghinga' },
      posture: { en: 'Still, limp grip on belongings', taglish: 'Hindi gumagalaw, nakakapit lang sa gamit' },
      voiceGaze: grounded
        ? { en: 'Blinking slowly, glancing toward you', taglish: 'Dahan-dahang kumukurap at tumitingin sa iyo' }
        : { en: 'Distant unfocused stare, delayed answers', taglish: 'Malayo ang tingin, mabagal sumagot' }
    };
  }

  if (emotion === 'anxious' || distress >= 42) {
    return {
      tone: 'warning',
      moodWord:
        lastToolUsed === 'water' || lastToolUsed === 'silence'
          ? { en: 'Catching Breath · Opening Up', taglish: 'Nakakahinga na · Nakikinig na' }
          : { en: 'Anxious · Shaken but Listening', taglish: 'Kinakabahan · Nakikinig Naman' },
      breathing: { en: 'Uneven, gradually slowing down', taglish: 'Unti-unting bumabagal ang paghinga' },
      posture: { en: 'Shoulders softening, occasional fidgeting', taglish: 'Medyo lumuluwag na ang balikat' },
      voiceGaze: { en: 'Soft, hesitant voice; making brief eye contact', taglish: 'Mahina pero malinaw na boses, tumitingin na' }
    };
  }

  return {
    tone: 'calm',
    moodWord: { en: 'Stabilized · Grounded & Ready', taglish: 'Kalmado · Handa nang Humakbang' },
    breathing: { en: 'Steady, unhurried breaths', taglish: 'Pantay at maluwag na paghinga' },
    posture: { en: 'Relaxed shoulders, steady stance', taglish: 'Relaks ang balikat, matatag na tindig' },
    voiceGaze: { en: 'Clear voice, warm steady eye contact', taglish: 'Malinaw na boses, kalmadong tingin' }
  };
}

/**
 * ============================================================================
 * 4. ANIMATIONS, LOADING SPLASH SCREEN & VISUAL COMPONENTS
 * ============================================================================
 */
function PfaAnimationStyles() {
  return (
    <style>{`
      @keyframes pfaBreatheCalm {
        0%, 100% { transform: translateY(0px) scaleY(1); }
        50% { transform: translateY(-2.5px) scaleY(1.012); }
      }
      @keyframes pfaBreatheFast {
        0%, 100% { transform: translateY(0px) scaleY(1); }
        50% { transform: translateY(-4.5px) scaleY(1.028); }
      }
      @keyframes pfaTremble {
        0%, 100% { transform: translate(0px, 0px); }
        25% { transform: translate(-1.3px, 0.5px); }
        50% { transform: translate(1.3px, -0.5px); }
        75% { transform: translate(-0.8px, -0.5px); }
      }
      @keyframes pfaRainFall {
        0% { transform: translate(18px, -24px); opacity: 0; }
        20% { opacity: 0.55; }
        85% { opacity: 0.45; }
        100% { transform: translate(-28px, 64px); opacity: 0; }
      }
      @keyframes pfaSmokeDrift {
        0% { transform: translate(0px, 8px) scale(0.92); opacity: 0.2; }
        50% { transform: translate(12px, -10px) scale(1.08); opacity: 0.45; }
        100% { transform: translate(24px, -26px) scale(1.18); opacity: 0; }
      }
      @keyframes pfaFloatSoft {
        0%, 100% { transform: translateY(0px); opacity: 0.45; }
        50% { transform: translateY(-8px); opacity: 0.85; }
      }
      @keyframes pfaAuraPulse {
        0% { transform: scale(0.88); opacity: 0.55; }
        100% { transform: scale(1.32); opacity: 0; }
      }
      @keyframes pfaFadeUp {
        0% { opacity: 0; transform: translateY(10px); }
        100% { opacity: 1; transform: translateY(0px); }
      }
      .pfa-breathe-calm { animation: pfaBreatheCalm 4.4s ease-in-out infinite; transform-origin: bottom center; }
      .pfa-breathe-fast { animation: pfaBreatheFast 1.05s ease-in-out infinite; transform-origin: bottom center; }
      .pfa-tremble { animation: pfaTremble 0.42s ease-in-out infinite; }
      .pfa-rain-1 { animation: pfaRainFall 1.3s linear infinite; }
      .pfa-rain-2 { animation: pfaRainFall 1.6s linear 0.45s infinite; }
      .pfa-rain-3 { animation: pfaRainFall 1.15s linear 0.85s infinite; }
      .pfa-smoke-1 { animation: pfaSmokeDrift 5.5s ease-in-out infinite; }
      .pfa-smoke-2 { animation: pfaSmokeDrift 6.8s ease-in-out 1.8s infinite; }
      .pfa-float-soft { animation: pfaFloatSoft 4.2s ease-in-out infinite; }
      .pfa-aura-pulse { animation: pfaAuraPulse 2.4s ease-out infinite; }
      .pfa-fade-up { animation: pfaFadeUp 0.45s ease-out both; }
    `}</style>
  );
}

/**
 * Serene Loading Page integrating Logo A on the signature warm-paper canvas
 */
function LoadingSplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 2300;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setFadingOut(true);
        setTimeout(() => onComplete(), 420);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [onComplete]);

  const statusLabel =
    progress < 38
      ? 'Preparing calm learning space...'
      : progress < 75
      ? 'Loading Campus DRRM & PFA modules...'
      : 'Ready · Look · Listen · Link';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #FDFCF8 0%, #F5F2E9 65%, #ECE8DC 100%)'
      }}
    >
      {/* Soft breathing sunlight aura behind Logo A */}
      <div className="relative flex flex-col items-center pfa-fade-up">
        <div
          className="absolute -top-6 w-52 h-52 rounded-full blur-3xl opacity-45 pointer-events-none pfa-breathe-calm"
          style={{ background: 'radial-gradient(circle, #F2BA68 0%, transparent 70%)' }}
        />

        <div className="relative z-10">
          <SayKventuresLogoA scale={1.08} />
        </div>

        {/* Minimalist Loading Progress Bar */}
        <div className="mt-10 w-60 sm:w-72 space-y-2.5 text-center relative z-10">
          <div className="h-1.5 w-full rounded-full bg-[#DCE4E4] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #71909A 0%, #88AE9F 60%, #E8B568 100%)'
              }}
            />
          </div>
          <p className="text-xs font-medium text-[#5A6762] tracking-wide">{statusLabel}</p>
        </div>

        <button
          onClick={() => {
            setFadingOut(true);
            setTimeout(() => onComplete(), 200);
          }}
          className="mt-7 text-[11px] font-semibold text-[#71909A] hover:text-[#4B666E] transition-colors px-3 py-1 rounded-full hover:bg-black/5"
        >
          Enter now →
        </button>
      </div>
    </div>
  );
}

function CharacterAvatar({ preset, emotion = 'calm', size = 120, distress = 30 }) {
  const isAngry = emotion === 'angry';
  const isPanicked = !isAngry && (emotion === 'panicked' || emotion === 'overwhelmed' || distress >= 75);
  const isAnxious = !isAngry && !isPanicked && (emotion === 'anxious' || (distress >= 45 && distress < 75));
  const isBlank = emotion === 'blank';
  const isCalm = !isAngry && !isPanicked && !isAnxious && !isBlank;
  const animClass = isPanicked ? 'pfa-breathe-fast' : isCalm ? 'pfa-breathe-calm' : '';

  return (
    <div
      className="relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-b from-stone-100 to-stone-200 border border-stone-300/80 shadow-inner overflow-hidden"
      style={{ width: size, height: size }}
      aria-label={`Character expression: ${emotion}`}
    >
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isAngry
            ? 'bg-orange-500/20'
            : isPanicked
            ? 'bg-rose-500/15'
            : isAnxious
            ? 'bg-amber-400/15'
            : isBlank
            ? 'bg-slate-400/20'
            : 'bg-teal-400/15'
        }`}
      />
      <svg viewBox="0 0 120 120" className={`w-full h-full relative z-10 ${animClass}`}>
        <path d="M20 122 C20 92, 36 84, 60 84 C84 84, 100 92, 100 122 Z" fill={preset.shirt} />
        <rect x="51" y="72" width="18" height="18" rx="6" fill={preset.skin} />
        {preset.hairStyle === 'long' && (
          <path d="M28 50 C25 85, 30 98, 40 96 L80 96 C90 98, 95 85, 92 50 Z" fill={preset.hair} />
        )}
        {preset.hairStyle === 'bun' && <circle cx="60" cy="20" r="13" fill={preset.hair} />}
        <ellipse cx="60" cy="52" rx="25" ry="28" fill={preset.skin} />
        <path
          d="M34 46 C34 26, 48 20, 60 20 C72 20, 86 26, 86 46 C82 36, 70 33, 60 34 C48 33, 38 36, 34 46 Z"
          fill={preset.hair}
        />
        {isAngry && (
          <>
            <path d="M42 40 L55 45" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <path d="M78 40 L65 45" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </>
        )}
        {isPanicked && (
          <>
            <path d="M43 43 Q49 38 54 42" stroke="#1E293B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M66 42 Q71 38 77 43" stroke="#1E293B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </>
        )}
        {isAnxious && (
          <>
            <path d="M44 43 Q49 40 54 42" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M66 42 Q71 40 76 43" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )}
        {(isBlank || isCalm) && (
          <>
            <path d="M44 43 L54 43" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M66 43 L76 43" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )}
        {isPanicked ? (
          <>
            <circle cx="49" cy="51" r="4.3" fill="#FFFFFF" />
            <circle cx="49" cy="51" r="2.1" fill="#0F172A" />
            <circle cx="71" cy="51" r="4.3" fill="#FFFFFF" />
            <circle cx="71" cy="51" r="2.1" fill="#0F172A" />
          </>
        ) : isBlank ? (
          <>
            <circle cx="49" cy="52" r="2.6" fill="#334155" />
            <circle cx="71" cy="52" r="2.6" fill="#334155" />
            <line x1="45" y1="49" x2="53" y2="49" stroke="#475569" strokeWidth="1.5" />
            <line x1="67" y1="49" x2="75" y2="49" stroke="#475569" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <circle cx="49" cy="51" r="2.8" fill="#0F172A" />
            <circle cx="71" cy="51" r="2.8" fill="#0F172A" />
          </>
        )}
        {preset.glasses && (
          <g stroke="#334155" strokeWidth="1.8" fill="rgba(255,255,255,0.2)">
            <rect x="41" y="45" width="16" height="11" rx="3" />
            <rect x="63" y="45" width="16" height="11" rx="3" />
            <line x1="57" y1="50" x2="63" y2="50" />
          </g>
        )}
        {isAngry && <path d="M51 68 Q60 62 69 68" stroke="#7F1D1D" strokeWidth="2.8" fill="none" strokeLinecap="round" />}
        {isPanicked && <ellipse cx="60" cy="66" rx="5.5" ry="4" fill="#7F1D1D" />}
        {isAnxious && <path d="M53 67 Q60 63 67 67" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinecap="round" />}
        {isBlank && <line x1="54" y1="66" x2="66" y2="66" stroke="#475569" strokeWidth="2" strokeLinecap="round" />}
        {isCalm && <path d="M53 65 Q60 70 67 65" stroke="#0F766E" strokeWidth="2.2" fill="none" strokeLinecap="round" />}
        {isPanicked && (
          <path d="M82 36 C82 36 86 42 84 45 C82 47 80 45 80 43 C80 41 82 36 82 36 Z" fill="#38BDF8" />
        )}
      </svg>
    </div>
  );
}

function ScenarioTileArt({ theme }) {
  if (theme === 'typhoon') {
    return (
      <svg viewBox="0 0 180 92" className="w-full h-22 rounded-xl overflow-hidden">
        <defs>
          <linearGradient id="tileTyphoonBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#D5E3EE" />
          </linearGradient>
        </defs>
        <rect width="180" height="92" fill="url(#tileTyphoonBg)" />
        <path d="M84 50 L126 28 L168 50 L168 80 L84 80 Z" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="114" y="54" width="24" height="26" rx="3" fill="#CBD5E1" />
        <circle cx="126" cy="42" r="4" fill="#F2BA68" />
        <path d="M0 70 Q32 62 64 70 T128 70 T180 70 L180 92 L0 92 Z" fill="#71909A" fillOpacity="0.4" />
        <g stroke="#4E7282" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.45">
          <line x1="28" y1="14" x2="18" y2="34" />
          <line x1="56" y1="18" x2="46" y2="38" />
          <line x1="82" y1="10" x2="72" y2="30" />
        </g>
      </svg>
    );
  }
  if (theme === 'fire') {
    return (
      <svg viewBox="0 0 180 92" className="w-full h-22 rounded-xl overflow-hidden">
        <defs>
          <linearGradient id="tileFireBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBEFD7" />
            <stop offset="100%" stopColor="#DCEEE4" />
          </linearGradient>
        </defs>
        <rect width="180" height="92" fill="url(#tileFireBg)" />
        <rect x="16" y="38" width="54" height="42" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
        <rect x="24" y="46" width="12" height="10" rx="2" fill="#E8A955" fillOpacity="0.7" />
        <rect x="42" y="46" width="12" height="10" rx="2" fill="#CBD5E1" />
        <circle cx="36" cy="26" r="10" fill="#94A3B8" fillOpacity="0.3" />
        <circle cx="50" cy="18" r="12" fill="#94A3B8" fillOpacity="0.22" />
        <path d="M0 74 Q90 66 180 74 L180 92 L0 92 Z" fill="#88AE9F" fillOpacity="0.45" />
        <rect x="136" y="46" width="4" height="30" fill="#64748B" />
        <circle cx="138" cy="38" r="15" fill="#7CA897" fillOpacity="0.75" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 92" className="w-full h-22 rounded-xl overflow-hidden">
      <defs>
        <linearGradient id="tileQuakeBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E1F0EC" />
          <stop offset="100%" stopColor="#EFECE2" />
        </linearGradient>
      </defs>
      <rect width="180" height="92" fill="url(#tileQuakeBg)" />
      <path d="M22 42 Q90 12 158 42" stroke="#71909A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <line x1="34" y1="38" x2="34" y2="76" stroke="#64748B" strokeWidth="3" />
      <line x1="146" y1="38" x2="146" y2="76" stroke="#64748B" strokeWidth="3" />
      <rect x="20" y="70" width="140" height="12" rx="6" fill="#88AE9F" fillOpacity="0.28" />
      <path
        d="M54 58 L72 58 L78 48 L85 66 L92 44 L99 62 L105 58 L126 58"
        stroke="#527674"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * ============================================================================
 * 5. INTERACTIVE CONVERSATIONAL SCENE FRAME (ENVIRONMENT + PORTRAIT + DISCOURSE)
 * ============================================================================
 */
function ConversationSceneFrame({
  theme,
  person,
  emotion,
  distress,
  trust,
  fieldMode,
  escalationTriggered,
  usedTools,
  lastToolUsed,
  liveBehavior,
  turnNumber,
  npcText,
  contextNote,
  actionLog,
  roleBadge,
  language,
  t
}) {
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const typingTimerRef = useRef(null);

  const movedQuiet = usedTools.includes('quiet_spot');
  const hasWater = usedTools.includes('water');
  const calmingAura =
    lastToolUsed === 'breathing' || lastToolUsed === 'silence' || lastToolUsed === 'sensory_grounding';

  const displayFullText = escalationTriggered
    ? language === 'taglish'
      ? 'Tama na po, iwanan niyo na lang muna ako! Lalo lang akong nahihirapang huminga...'
      : "Stop, please just leave me alone! You're making this harder..."
    : npcText;

  useEffect(() => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setTypedText('');
    setIsTyping(true);
    let index = 0;
    typingTimerRef.current = setInterval(() => {
      index += 2;
      if (index >= displayFullText.length) {
        setTypedText(displayFullText);
        setIsTyping(false);
        clearInterval(typingTimerRef.current);
      } else {
        setTypedText(displayFullText.slice(0, index));
      }
    }, 16);
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, [displayFullText]);

  const finishTypingNow = () => {
    if (!isTyping) return;
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setTypedText(displayFullText);
    setIsTyping(false);
  };

  const isAngry = emotion === 'angry';
  const isPanicked =
    escalationTriggered || (!isAngry && (emotion === 'panicked' || emotion === 'overwhelmed' || distress >= 75));
  const isAnxious =
    !escalationTriggered && !isAngry && !isPanicked && (emotion === 'anxious' || distress >= 45);
  const isBlank = !escalationTriggered && emotion === 'blank';
  const isCalm = !isAngry && !isPanicked && !isAnxious && !isBlank;

  const portraitMotionClass = isPanicked
    ? 'pfa-breathe-fast'
    : isAnxious && (person.id === 'ate_liza' || person.id === 'jomar')
    ? 'pfa-tremble'
    : isBlank
    ? ''
    : 'pfa-breathe-calm';

  const preset = person.avatarPreset;
  const recentExchange = actionLog.length > 0 ? actionLog[actionLog.length - 1] : null;

  const envBgClass =
    theme === 'typhoon'
      ? movedQuiet
        ? 'from-slate-800 via-indigo-950/90 to-slate-900'
        : 'from-slate-900 via-sky-950 to-slate-900'
      : theme === 'fire'
      ? movedQuiet
        ? 'from-emerald-950 via-teal-950 to-slate-900'
        : 'from-stone-900 via-amber-950/85 to-slate-900'
      : movedQuiet
      ? 'from-teal-950 via-slate-900 to-emerald-950'
      : 'from-slate-900 via-slate-800 to-teal-950';

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 shadow-lg overflow-hidden">
      {/* Animated Environmental Scene Viewport */}
      <div
        className={`relative w-full min-h-[260px] sm:min-h-[295px] bg-gradient-to-b ${envBgClass} transition-colors duration-1000 overflow-hidden select-none`}
      >
        <svg viewBox="0 0 900 340" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          {theme === 'typhoon' ? (
            <>
              <rect x="0" y="245" width="900" height="95" fill="#0F172A" fillOpacity="0.55" />
              <ellipse cx="450" cy="40" rx="260" ry="95" fill="#FDE68A" fillOpacity={movedQuiet ? '0.16' : '0.09'} />
              <rect x="65" y="65" width="24" height="190" fill="#334155" fillOpacity="0.65" />
              <rect x="810" y="65" width="24" height="190" fill="#334155" fillOpacity="0.65" />
              <path d="M0 70 L900 70 L900 92 L0 92 Z" fill="#1E293B" fillOpacity="0.7" />
              <g stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" strokeOpacity={movedQuiet ? '0.2' : '0.5'}>
                <line x1="120" y1="30" x2="95" y2="85" className="pfa-rain-1" />
                <line x1="210" y1="10" x2="185" y2="65" className="pfa-rain-2" />
                <line x1="310" y1="45" x2="285" y2="100" className="pfa-rain-3" />
                <line x1="620" y1="20" x2="595" y2="75" className="pfa-rain-1" />
                <line x1="740" y1="40" x2="715" y2="95" className="pfa-rain-2" />
                <line x1="835" y1="15" x2="810" y2="70" className="pfa-rain-3" />
              </g>
            </>
          ) : theme === 'fire' ? (
            <>
              <rect x="0" y="242" width="900" height="98" fill="#064E3B" fillOpacity="0.48" />
              <rect x="40" y="110" width="190" height="135" rx="6" fill="#292524" fillOpacity="0.7" />
              <rect x="62" y="132" width="32" height="24" rx="2" fill="#F59E0B" fillOpacity="0.25" />
              <rect x="114" y="132" width="32" height="24" rx="2" fill="#78716C" fillOpacity="0.35" />
              <circle cx="115" cy="95" r="34" fill="#CBD5E1" fillOpacity={movedQuiet ? '0.08' : '0.18'} className="pfa-smoke-1" />
              <circle cx="165" cy="72" r="42" fill="#E2E8F0" fillOpacity={movedQuiet ? '0.06' : '0.14'} className="pfa-smoke-2" />
              <circle cx="790" cy="70" r="105" fill="#10B981" fillOpacity={movedQuiet ? '0.28' : '0.16'} />
              <circle cx="715" cy="40" r="70" fill="#34D399" fillOpacity={movedQuiet ? '0.2' : '0.12'} />
            </>
          ) : (
            <>
              <path d="M-20 95 Q450 -10 920 95" stroke="#64748B" strokeWidth="7" fill="none" strokeOpacity="0.45" />
              <path d="M-20 112 Q450 12 920 112" stroke="#475569" strokeWidth="3" fill="none" strokeOpacity="0.35" />
              <rect x="75" y="70" width="22" height="185" fill="#334155" fillOpacity="0.6" />
              <rect x="805" y="70" width="22" height="185" fill="#334155" fillOpacity="0.6" />
              <rect x="0" y="246" width="900" height="94" fill="#0F172A" fillOpacity="0.45" />
              <g opacity={movedQuiet ? '0.15' : '0.45'} fill="#475569">
                <rect x="105" y="195" width="175" height="12" rx="3" />
                <rect x="115" y="213" width="165" height="12" rx="3" />
                <rect x="125" y="231" width="155" height="12" rx="3" />
              </g>
              <ellipse cx="450" cy="95" rx="300" ry="110" fill="#5EEAD4" fillOpacity={movedQuiet ? '0.16' : '0.08'} />
              <circle cx="810" cy="115" r="78" fill="#14B8A6" fillOpacity={movedQuiet ? '0.26' : '0.14'} />
              <circle cx="290" cy="135" r="3" fill="#E2E8F0" className="pfa-float-soft" />
              <circle cx="625" cy="110" r="2.5" fill="#CCFBF1" className="pfa-float-soft" />
            </>
          )}
        </svg>

        {/* Top Scene HUD */}
        <div className="relative z-20 flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold">
                Conversation #{turnNumber}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md text-[11px] font-bold border ${
                  liveBehavior.tone === 'danger'
                    ? 'bg-rose-500/25 text-rose-100 border-rose-300/40'
                    : liveBehavior.tone === 'warning'
                    ? 'bg-amber-500/25 text-amber-100 border-amber-300/40'
                    : liveBehavior.tone === 'muted'
                    ? 'bg-slate-500/35 text-slate-100 border-slate-300/35'
                    : 'bg-emerald-500/25 text-emerald-100 border-emerald-300/40'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    liveBehavior.tone === 'danger'
                      ? 'bg-rose-400 animate-ping'
                      : liveBehavior.tone === 'warning'
                      ? 'bg-amber-300'
                      : liveBehavior.tone === 'muted'
                      ? 'bg-slate-300'
                      : 'bg-emerald-300'
                  }`}
                />
                {t(liveBehavior.moodWord)}
              </span>
            </div>
            {movedQuiet && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-300/30 text-teal-100 text-[10px] font-semibold">
                <VolumeX className="w-3 h-3" /> Quieter / Sheltered Spot
              </div>
            )}
          </div>

          {!fieldMode ? (
            <div className="bg-slate-950/50 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2.5 w-full sm:w-52 space-y-2">
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-200 mb-1">
                  <span>Distress</span>
                  <span>{distress}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      distress >= 75 ? 'bg-rose-400' : distress >= 45 ? 'bg-amber-400' : 'bg-teal-400'
                    }`}
                    style={{ width: `${distress}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-200 mb-1">
                  <span>Trust</span>
                  <span>{trust}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 rounded-full transition-all duration-700" style={{ width: `${trust}%` }} />
                </div>
              </div>
            </div>
          ) : (
            <div className="px-3 py-1.5 rounded-full bg-indigo-500/25 backdrop-blur-md border border-indigo-300/35 text-indigo-100 text-[11px] font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Field Mode · Read Human Cues
            </div>
          )}
        </div>

        {/* Expressive Animated Character Portrait */}
        <div className="relative z-10 flex items-end justify-center pt-1 pb-0 h-[185px] sm:h-[210px]">
          {calmingAura && (
            <div className="absolute bottom-6 w-44 h-44 rounded-full border-2 border-teal-300/50 pfa-aura-pulse pointer-events-none" />
          )}
          <div
            className={`absolute bottom-0 w-60 h-44 rounded-full blur-3xl transition-colors duration-700 pointer-events-none ${
              isAngry
                ? 'bg-orange-500/25'
                : isPanicked
                ? 'bg-rose-500/25'
                : isBlank
                ? 'bg-slate-400/20'
                : isCalm
                ? 'bg-teal-400/25'
                : 'bg-amber-400/20'
            }`}
          />

          <svg viewBox="0 0 220 210" className={`w-48 sm:w-56 h-full relative z-10 drop-shadow-2xl ${portraitMotionClass}`}>
            <path
              d={
                isPanicked
                  ? 'M32 215 C36 154, 62 138, 110 138 C158 138, 184 154, 188 215 Z'
                  : 'M24 215 C28 158, 58 144, 110 144 C162 144, 192 158, 196 215 Z'
              }
              fill={preset.shirt}
            />
            <path d="M88 142 L110 164 L132 142" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="95" y="114" width="30" height="34" rx="12" fill={preset.skin} />
            <ellipse cx="110" cy="134" rx="15" ry="6" fill="rgba(15,23,42,0.12)" />
            {preset.hairStyle === 'long' && (
              <path d="M54 78 C46 135, 56 164, 72 162 L148 162 C164 164, 174 135, 166 78 Z" fill={preset.hair} />
            )}
            {preset.hairStyle === 'bun' && <circle cx="110" cy="28" r="22" fill={preset.hair} />}
            <ellipse cx="66" cy="84" rx="6" ry="10" fill={preset.skin} />
            <ellipse cx="154" cy="84" rx="6" ry="10" fill={preset.skin} />
            <ellipse cx="110" cy="82" rx="44" ry="49" fill={preset.skin} />
            <path d="M64 72 C64 36, 88 26, 110 26 C132 26, 156 36, 156 72 C148 54, 128 48, 110 50 C92 48, 72 54, 64 72 Z" fill={preset.hair} />
            {isAngry && (
              <>
                <path d="M77 62 L100 71" stroke="#1E293B" strokeWidth="4.2" fill="none" strokeLinecap="round" />
                <path d="M143 62 L120 71" stroke="#1E293B" strokeWidth="4.2" fill="none" strokeLinecap="round" />
              </>
            )}
            {isPanicked && (
              <>
                <path d="M79 66 Q89 58 99 64" stroke="#1E293B" strokeWidth="3.6" fill="none" strokeLinecap="round" />
                <path d="M121 64 Q131 58 141 66" stroke="#1E293B" strokeWidth="3.6" fill="none" strokeLinecap="round" />
              </>
            )}
            {isAnxious && (
              <>
                <path d="M80 67 Q90 62 99 65" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
                <path d="M121 65 Q130 62 140 67" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              </>
            )}
            {(isBlank || isCalm) && (
              <>
                <path d="M80 66 Q90 64 99 66" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M121 66 Q130 64 140 66" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
              </>
            )}
            {isPanicked ? (
              <>
                <circle cx="90" cy="80" r="8" fill="#FFFFFF" />
                <circle cx="90" cy="80" r="3.6" fill="#0F172A" />
                <circle cx="130" cy="80" r="8" fill="#FFFFFF" />
                <circle cx="130" cy="80" r="3.6" fill="#0F172A" />
              </>
            ) : isBlank ? (
              <>
                <circle cx="90" cy="82" r="4.5" fill="#334155" />
                <circle cx="130" cy="82" r="4.5" fill="#334155" />
                <line x1="81" y1="77" x2="99" y2="77" stroke="#475569" strokeWidth="2.4" />
                <line x1="121" y1="77" x2="139" y2="77" stroke="#475569" strokeWidth="2.4" />
              </>
            ) : (
              <>
                <circle cx="90" cy="80" r="4.8" fill="#0F172A" />
                <circle cx="91.5" cy="78.5" r="1.4" fill="#FFFFFF" />
                <circle cx="130" cy="80" r="4.8" fill="#0F172A" />
                <circle cx="131.5" cy="78.5" r="1.4" fill="#FFFFFF" />
              </>
            )}
            <path d="M110 84 L108 95 L113 96" stroke="rgba(15,23,42,0.22)" strokeWidth="2" fill="none" strokeLinecap="round" />
            {preset.glasses && (
              <g stroke="#334155" strokeWidth="2.6" fill="rgba(255,255,255,0.16)">
                <rect x="75" y="70" width="29" height="19" rx="5" />
                <rect x="116" y="70" width="29" height="19" rx="5" />
                <line x1="104" y1="79" x2="116" y2="79" />
              </g>
            )}
            {isAngry && <path d="M94 111 Q110 100 126 111" stroke="#7F1D1D" strokeWidth="4" fill="none" strokeLinecap="round" />}
            {isPanicked && <ellipse cx="110" cy="108" rx="9" ry="7" fill="#7F1D1D" />}
            {isAnxious && <path d="M97 109 Q110 103 123 109" stroke="#475569" strokeWidth="3.2" fill="none" strokeLinecap="round" />}
            {isBlank && <line x1="99" y1="108" x2="121" y2="108" stroke="#475569" strokeWidth="3" strokeLinecap="round" />}
            {isCalm && <path d="M96 105 Q110 115 124 105" stroke="#0F766E" strokeWidth="3.4" fill="none" strokeLinecap="round" />}
            {isPanicked && (
              <path d="M148 56 C148 56 155 66 151 71 C148 74 144 71 144 68 C144 64 148 56 148 56 Z" fill="#38BDF8" />
            )}
            {isAnxious && (person.id === 'ate_liza' || person.id === 'clara') && (
              <circle cx="86" cy="91" r="3.2" fill="#7DD3FC" fillOpacity="0.85" />
            )}
            {hasWater && (
              <g transform="translate(158, 158)" className="pfa-fade-up">
                <rect x="0" y="6" width="24" height="30" rx="4" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
                <rect x="3" y="15" width="18" height="17" rx="2" fill="#38BDF8" fillOpacity="0.65" />
              </g>
            )}
          </svg>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
      </div>

      {/* Observable Body-Language Cues Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 sm:px-5 py-3 bg-[#F7F5EE] border-b border-stone-200 text-xs">
        <div className="flex items-start gap-2">
          <Wind className="w-3.5 h-3.5 text-[#5E848E] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px] block">Breathing</span>
            <span className="text-stone-700">{t(liveBehavior.breathing)}</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Activity className="w-3.5 h-3.5 text-[#5E848E] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px] block">Posture & Hands</span>
            <span className="text-stone-700">{t(liveBehavior.posture)}</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Eye className="w-3.5 h-3.5 text-[#5E848E] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px] block">Voice & Gaze</span>
            <span className="text-stone-700">{t(liveBehavior.voiceGaze)}</span>
          </div>
        </div>
      </div>

      {/* Conversational Discourse Panel */}
      <div className="p-4 sm:p-5 space-y-3 bg-white">
        {recentExchange && (
          <div className="flex justify-end pfa-fade-up">
            <div className="max-w-[88%] rounded-2xl rounded-br-sm bg-[#EEF4F5] border border-[#D4E2E6] px-3.5 py-2 text-xs text-slate-700">
              <span className="font-bold text-[#52747D] block mb-0.5">
                You ({roleBadge}) {recentExchange.type === 'tool' ? '· Action' : ''}
              </span>
              <span className="leading-relaxed">{recentExchange.label}</span>
            </div>
          </div>
        )}

        {/* Constituent Speech Box (Click to reveal typewriter immediately) */}
        <div
          onClick={finishTypingNow}
          className="cursor-pointer rounded-2xl rounded-bl-sm bg-[#FAF9F5] border border-stone-200/90 p-4 transition-colors hover:border-stone-300"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div>
              <span className="font-bold text-stone-900 text-sm">{person.name}</span>
              <span className="text-xs text-stone-500 ml-2">{person.roleLabel}</span>
            </div>
            {actionLog.length > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowHistory((v) => !v);
                }}
                className="text-[11px] font-semibold text-[#5E848E] hover:text-[#416068] inline-flex items-center gap-1"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                {showHistory ? 'Hide Discourse' : `Discourse (${actionLog.length})`}
              </button>
            )}
          </div>
          <p className="text-xs italic text-stone-500 mb-2">{contextNote}</p>
          <p className="text-[15px] sm:text-base text-stone-800 leading-relaxed font-medium">
            “{typedText}
            {isTyping && <span className="inline-block w-1.5 h-4 bg-[#71909A] ml-0.5 align-middle animate-pulse" />}”
          </p>
        </div>

        {/* Expandable Discourse Log */}
        {showHistory && actionLog.length > 0 && (
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3 max-h-40 overflow-y-auto space-y-2 text-xs">
            {actionLog.map((item, idx) => (
              <div key={idx} className="flex items-start justify-between gap-2 pb-1.5 border-b border-stone-200/70 last:border-0 last:pb-0">
                <div className="text-stone-700">
                  <span className="font-bold text-stone-500 mr-1.5">#{idx + 1}</span>
                  {item.label}
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.isTrigger ? 'bg-rose-100 text-rose-700' : 'bg-teal-100 text-teal-800'
                  }`}
                >
                  {item.tagLabel}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 6. INTERACTIVE MODALS (BREATHING, 5-4-3-2-1 GROUNDING, PFA POCKET GUIDE)
 * ============================================================================
 */
function PacedBreathingModal({ personName, onComplete, onClose }) {
  const [phase, setPhase] = useState('inhale');
  const [count, setCount] = useState(4);
  const [cyclesDone, setCyclesDone] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) return prev - 1;
        if (phase === 'inhale') {
          setPhase('hold');
          return 2;
        }
        if (phase === 'hold') {
          setPhase('exhale');
          return 4;
        }
        setCyclesDone((c) => c + 1);
        setPhase('inhale');
        return 4;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const phaseText =
    phase === 'inhale'
      ? 'Breathe In Gently...'
      : phase === 'hold'
      ? 'Hold Softly...'
      : 'Exhale Slowly...';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl border border-stone-200 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5E848E]">Paced Breathing · 4-2-4</span>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-stone-600">
          Model slow breathing beside <strong>{personName}</strong>, invite them to follow your steady pace.
        </p>
        <div className="py-6 flex items-center justify-center">
          <div
            className={`w-36 h-36 rounded-full flex flex-col items-center justify-center transition-all duration-1000 border-4 ${
              phase === 'inhale'
                ? 'scale-110 bg-[#E6F1EE] border-[#71909A]'
                : phase === 'hold'
                ? 'scale-110 bg-[#FBF3E4] border-[#E8B568]'
                : 'scale-90 bg-[#EDF4F6] border-[#88AE9F]'
            }`}
          >
            <span className="text-3xl font-bold text-stone-800">{count}</span>
            <span className="text-xs font-semibold text-stone-600 mt-1">{phaseText}</span>
          </div>
        </div>
        <p className="text-xs text-stone-500">Completed cycles: {cyclesDone} / 2</p>
        <button
          onClick={onComplete}
          className="w-full py-3 rounded-xl font-bold text-sm text-white bg-[#5B7D87] hover:bg-[#496770] transition-colors"
        >
          {cyclesDone >= 1 ? 'Complete Grounding Breath' : 'Finish Early & Return'}
        </button>
      </div>
    </div>
  );
}

function SensoryGroundingModal({ personName, onComplete, onClose }) {
  const steps = [
    { num: 3, sense: 'SEE', prompt: 'Name 3 steady things you can see right now (trees, chairs, open sky).' },
    { num: 2, sense: 'FEEL', prompt: 'Notice 2 physical supports (your feet firmly on the ground, the bench beneath you).' },
    { num: 1, sense: 'HEAR', prompt: 'Notice 1 calm, ordinary sound in the present moment (my voice, distant wind).' }
  ];
  const [checked, setChecked] = useState([]);

  const toggle = (idx) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5E848E]">3-2-1 Sensory Grounding</span>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-stone-600">
          Gently anchor <strong>{personName}</strong> back to present safety without rushing them. Tap each step as you guide them:
        </p>
        <div className="space-y-2.5">
          {steps.map((s, idx) => {
            const done = checked.includes(idx);
            return (
              <button
                key={s.sense}
                onClick={() => toggle(idx)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                  done ? 'bg-teal-50 border-teal-300' : 'bg-stone-50 border-stone-200 hover:border-stone-300'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    done ? 'bg-teal-600 text-white' : 'bg-white border border-stone-300 text-stone-700'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <div>
                  <span className="text-xs font-bold text-stone-800 block">{s.sense}</span>
                  <span className="text-xs text-stone-600">{s.prompt}</span>
                </div>
              </button>
            );
          })}
        </div>
        <button
          onClick={onComplete}
          disabled={checked.length === 0}
          className="w-full py-3 rounded-xl font-bold text-sm text-white bg-[#5B7D87] hover:bg-[#496770] disabled:opacity-40 transition-colors"
        >
          Apply Sensory Grounding
        </button>
      </div>
    </div>
  );
}

function PfaPocketGuideModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-stone-200 space-y-5">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2.5">
            <SayKventuresSideBySideLogo iconSize={30} wordmarkHeight={18} />
            <span className="text-xs font-semibold text-stone-400">| Field Pocket Guide</span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-[#F7F5EE] border border-stone-200">
            <span className="font-bold text-[#52747D] block mb-1">1. LOOK</span>
            <p className="text-stone-600">Ensure safety. Triage bleeding, asthma, or smoke inhalation to Medics BEFORE PFA.</p>
          </div>
          <div className="p-3 rounded-2xl bg-[#F7F5EE] border border-stone-200">
            <span className="font-bold text-[#52747D] block mb-1">2. LISTEN</span>
            <p className="text-stone-600">Introduce your campus role, stay calm, allow silence, and never force retelling.</p>
          </div>
          <div className="p-3 rounded-2xl bg-[#F7F5EE] border border-stone-200">
            <span className="font-bold text-[#52747D] block mb-1">3. LINK</span>
            <p className="text-stone-600">Connect to water, verified Info Desk logs, quiet shelter, or licensed counselors.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
            <span className="font-bold text-emerald-800 block">Helpful PFA Habits</span>
            <p className="text-emerald-900/90">• Offer small choices (“Want to sit somewhere quieter?”)</p>
            <p className="text-emerald-900/90">• Be honest about what you know vs. don’t know</p>
            <p className="text-emerald-900/90">• Validate fear beneath defensive anger</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1.5">
            <span className="font-bold text-rose-800 block">Trigger Risks to Avoid</span>
            <p className="text-rose-900/90">• “Calm down!” or “At least nobody died”</p>
            <p className="text-rose-900/90">• Unverified promises (“100% safe!”)</p>
            <p className="text-rose-900/90">• Interrogating or diagnosing like therapy</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl font-bold text-sm text-white bg-[#5B7D87] hover:bg-[#496770] transition-colors"
        >
          Back to Simulator
        </button>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 7. INTERACTIVE LEARNING MODULE READER MODAL
 * ============================================================================
 */
function LearningModuleModal({ module, language, isCompleted, onMarkComplete, onPracticeScenario, onClose }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [revealedCards, setRevealedCards] = useState({});
  const t = (val) => resolveText(val, language);

  const handleChooseOption = (opt) => {
    setSelectedOption(opt);
    if (opt.isCorrect && !isCompleted) {
      onMarkComplete(module.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 shadow-2xl border border-stone-200 space-y-5">
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E848E]">
              Module {module.number} · {module.duration}
            </span>
            <h3 className="text-xl font-bold text-stone-900 mt-0.5">{t(module.title)}</h3>
            <p className="text-xs text-stone-500 mt-1">{t(module.subtitle)}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-100 text-stone-500">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-stone-700 leading-relaxed bg-[#F7F5EE] p-4 rounded-2xl border border-stone-200/80">
          {t(module.summary)}
        </p>

        {module.keyPoints.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {module.keyPoints.map((kp, i) => (
              <div key={i} className="p-3.5 rounded-2xl border border-stone-200 bg-white space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5E848E]">{t(kp.tag)}</span>
                <h4 className="text-sm font-bold text-stone-800">{t(kp.heading)}</h4>
                <p className="text-xs text-stone-600 leading-relaxed">{t(kp.body)}</p>
              </div>
            ))}
          </div>
        )}

        {module.comparisons.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Interactive Trigger Watch: Tap a card to reveal why
            </h4>
            {module.comparisons.map((comp, idx) => {
              const open = !!revealedCards[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setRevealedCards((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="w-full text-left p-3.5 rounded-2xl border border-stone-200 hover:border-[#71909A] transition-all bg-stone-50/70 space-y-2"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-900">
                      <span className="font-bold text-[10px] uppercase block text-rose-700 mb-0.5">Avoid</span>
                      {t(comp.avoid)}
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-900">
                      <span className="font-bold text-[10px] uppercase block text-emerald-700 mb-0.5">Say Instead</span>
                      {t(comp.useInstead)}
                    </div>
                  </div>
                  {open ? (
                    <p className="text-xs text-stone-600 pt-1 border-t border-stone-200">
                      <strong className="text-[#52747D]">Why: </strong>
                      {t(comp.why)}
                    </p>
                  ) : (
                    <span className="text-[11px] font-semibold text-[#5E848E] inline-block">Tap to see explanation →</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Recall Quick Check */}
        <div className="rounded-2xl bg-[#EEF4F5] border border-[#D1E0E4] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#466770] uppercase tracking-wider">
            <Lightbulb className="w-4 h-4" /> Quick Knowledge Check
          </div>
          <p className="text-sm font-semibold text-stone-800">{t(module.quickCheck.question)}</p>
          <div className="space-y-2">
            {module.quickCheck.options.map((opt) => {
              const picked = selectedOption?.id === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleChooseOption(opt)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                    picked
                      ? opt.isCorrect
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold'
                        : 'bg-rose-50 border-rose-400 text-rose-900'
                      : 'bg-white border-stone-200 hover:border-[#71909A] text-stone-700'
                  }`}
                >
                  {t(opt.text)}
                </button>
              );
            })}
          </div>
          {selectedOption && (
            <div
              className={`p-3 rounded-xl text-xs leading-relaxed ${
                selectedOption.isCorrect
                  ? 'bg-emerald-100/80 text-emerald-900 border border-emerald-300'
                  : 'bg-amber-50 text-amber-900 border border-amber-300'
              }`}
            >
              {t(selectedOption.explanation)}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <button
            onClick={() => {
              onMarkComplete(module.id);
              onClose();
            }}
            className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-50"
          >
            {isCompleted ? 'Completed ✓' : 'Mark Complete & Close'}
          </button>
          <button
            onClick={() => {
              onMarkComplete(module.id);
              onPracticeScenario(module.practiceScenarioId);
            }}
            className="px-5 py-2.5 rounded-xl bg-[#5B7D87] hover:bg-[#496770] text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            Practice in Scenario <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 8. ERROR BOUNDARY FOR STABILITY
 * ============================================================================
 */
class SimulatorErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center p-6 text-center">
          <div className="bg-white rounded-3xl p-8 max-w-md border border-stone-200 shadow-sm space-y-4">
            <SayKventuresLogoB size={64} className="mx-auto" />
            <h2 className="text-lg font-bold text-stone-800">Something interrupted the session</h2>
            <p className="text-sm text-stone-600">You can safely reset back to the SayKventures home screen.</p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="px-5 py-2.5 rounded-xl bg-[#5B7D87] text-white font-bold text-sm"
            >
              Reload Session
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * ============================================================================
 * 9. MAIN APPLICATION (SAYKVENTURES)
 * ============================================================================
 */
function SayKventuresApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [stage, setStage] = useState('HOME'); // HOME | LOOK | LISTEN | LINK | DEBRIEF
  const [homeTab, setHomeTab] = useState('train'); // train | learn
  const [language, setLanguage] = useState('en'); // en | taglish
  const [fieldMode, setFieldMode] = useState(false);
  const [showScopeNotice, setShowScopeNotice] = useState(false);

  const [selectedRoleId, setSelectedRoleId] = useState('faculty');
  const [selectedScenarioId, setSelectedScenarioId] = useState('campus_earthquake_01');

  // Learning Hub State
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);

  // LOOK Stage State
  const [selectedConstituentId, setSelectedConstituentId] = useState(null);
  const [triageResults, setTriageResults] = useState({});
  const [completedEncounters, setCompletedEncounters] = useState([]);

  // LISTEN Stage State
  const [activePersonId, setActivePersonId] = useState(null);
  const [currentNodeId, setCurrentNodeId] = useState(null);
  const [distress, setDistress] = useState(70);
  const [trust, setTrust] = useState(25);
  const [turnNumber, setTurnNumber] = useState(1);
  const [actionLog, setActionLog] = useState([]);
  const [usedTools, setUsedTools] = useState([]);
  const [lastToolUsed, setLastToolUsed] = useState(null);
  const [silenceCountdown, setSilenceCountdown] = useState(0);
  const [escalationTriggered, setEscalationTriggered] = useState(false);

  // Modals
  const [showBreathingModal, setShowBreathingModal] = useState(false);
  const [showSensoryModal, setShowSensoryModal] = useState(false);
  const [showPocketGuide, setShowPocketGuide] = useState(false);

  // LINK & DEBRIEF State
  const [selectedLinkStation, setSelectedLinkStation] = useState(null);
  const [traineeName, setTraineeName] = useState('');
  const [copiedReport, setCopiedReport] = useState(false);

  const t = (val) => resolveText(val, language);
  const selectedRole = STAFF_ROLES.find((r) => r.id === selectedRoleId) || STAFF_ROLES[0];
  const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];
  const activePerson = scenario.constituents.find((c) => c.id === activePersonId) || null;
  const activeNode = activePerson && currentNodeId ? activePerson.dialogueNodes?.[currentNodeId] : null;
  const activeLesson = LEARNING_MODULES.find((m) => m.id === activeLessonId) || null;

  // Active Silence Countdown Timer
  useEffect(() => {
    if (silenceCountdown <= 0) return;
    const timer = setTimeout(() => {
      setSilenceCountdown((prev) => {
        if (prev <= 1) {
          applyToolEffect('silence', 'Active Silence (Calm Presence)', -12, +14, 'Allowed unhurried quiet presence without pressuring them to talk.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [silenceCountdown]);

  const startScenario = (scenarioIdToRun = selectedScenarioId) => {
    setSelectedScenarioId(scenarioIdToRun);
    setSelectedConstituentId(null);
    setStage('LOOK');
  };

  const handleTriageChoice = (personId, category) => {
    setTriageResults((prev) => ({
      ...prev,
      [`${scenario.id}:${personId}`]: category
    }));
  };

  const startListenEncounter = (person) => {
    setActivePersonId(person.id);
    setCurrentNodeId(person.startNode);
    setDistress(person.initialStats.distress);
    setTrust(person.initialStats.trust);
    setTurnNumber(1);
    setActionLog([]);
    setUsedTools([]);
    setLastToolUsed(null);
    setEscalationTriggered(false);
    setSelectedLinkStation(null);
    setStage('LISTEN');
  };

  const applyToolEffect = (toolId, label, distressDelta, trustDelta, feedback) => {
    if (usedTools.includes(toolId)) return;
    setUsedTools((prev) => [...prev, toolId]);
    setLastToolUsed(toolId);
    setDistress((d) => Math.max(5, Math.min(100, d + distressDelta)));
    setTrust((tr) => Math.max(0, Math.min(100, tr + trustDelta)));
    setActionLog((prev) => [
      ...prev,
      {
        type: 'tool',
        label,
        tagLabel: 'Non-Verbal PFA Tool',
        isTrigger: false,
        feedback,
        distressDelta,
        trustDelta
      }
    ]);
  };

  const handleDialogueChoice = (choice) => {
    const resolvedChoiceText = t(choice.text).replace('{ROLE_INTRO}', t(selectedRole.introPhrase));
    const nextDistress = Math.max(5, Math.min(100, distress + choice.effects.distress));
    const nextTrust = Math.max(0, Math.min(100, trust + choice.effects.trust));
    const isTrigger = choice.pfaTag.startsWith('TRIGGER');

    setDistress(nextDistress);
    setTrust(nextTrust);
    setLastToolUsed(null);
    setTurnNumber((n) => n + 1);
    setActionLog((prev) => [
      ...prev,
      {
        type: 'dialogue',
        label: resolvedChoiceText,
        tagLabel: choice.tagLabel,
        isTrigger,
        feedback: choice.feedback,
        distressDelta: choice.effects.distress,
        trustDelta: choice.effects.trust
      }
    ]);

    if (nextDistress >= 98) {
      setEscalationTriggered(true);
    } else {
      setCurrentNodeId(choice.nextNode);
    }
  };

  const finishLinkAndDebrief = (stationId) => {
    setSelectedLinkStation(stationId);
    const key = `${scenario.id}:${activePerson.id}`;
    setCompletedEncounters((prev) => (prev.includes(key) ? prev : [...prev, key]));
    setStage('DEBRIEF');
  };

  const buildDebriefReportText = () => {
    const triggersCount = actionLog.filter((a) => a.isTrigger).length;
    const stationObj = LINK_STATIONS.find((s) => s.id === selectedLinkStation);
    return [
      'SAYKVENTURES: Sayantipikong Pagpapaunlad ng Kasanayan sa Sikolohiya ng Pakikitungo sa Panahon ng Panganib',
      '========================================================================',
      `Trainee: ${traineeName || 'Campus Personnel Participant'}`,
      `Campus Role: ${selectedRole.title}`,
      `Scenario: ${scenario.title}`,
      `Constituent Supported: ${activePerson?.name} (${activePerson?.stressProfile})`,
      `Outcome: ${escalationTriggered ? 'Escalated (Needs Retry)' : 'Stabilized & Linked'} | Final Distress: ${distress}% | Trust: ${trust}%`,
      `Linked Station: ${stationObj ? stationObj.name : 'Not Linked'}`,
      `Trigger Watchouts Encountered: ${triggersCount}`,
      `Learning Modules Completed: ${completedLessons.length} / ${LEARNING_MODULES.length}`,
      '--- Key Exchanges ---',
      ...actionLog.map((a, i) => `${i + 1}. [${a.tagLabel}] ${a.label}\n   -> ${a.feedback}`)
    ].join('\n');
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildDebriefReportText());
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2200);
    } catch {
      setCopiedReport(false);
    }
  };

  const totalPlayableEncounters = SCENARIOS.reduce(
    (sum, s) => sum + s.constituents.filter((c) => c.playablePFA).length,
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-800 flex flex-col">
      <PfaAnimationStyles />

      {/* Loading Splash Screen integrating Logo A */}
      {showSplash && <LoadingSplashScreen onComplete={() => setShowSplash(false)} />}

      {/* Compact Navigation Header using Logo B + Logo C side by side */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/90 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            onClick={() => setStage('HOME')}
            className="flex items-center hover:opacity-85 transition-opacity focus:outline-none"
            title="Return to SayKventures Home"
          >
            <SayKventuresSideBySideLogo iconSize={38} wordmarkHeight={22} />
          </button>

          {/* Compact Stage Pill Indicator when in a scenario */}
          {stage !== 'HOME' && (
            <div className="hidden md:flex items-center gap-1.5 text-[11px] font-bold bg-white border border-stone-200 px-3 py-1.5 rounded-full">
              {['LOOK', 'LISTEN', 'LINK', 'DEBRIEF'].map((st, idx) => (
                <React.Fragment key={st}>
                  <span className={stage === st ? 'text-[#4F737D]' : 'text-stone-400'}>{st}</span>
                  {idx < 3 && <ChevronRight className="w-3 h-3 text-stone-300" />}
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage((l) => (l === 'en' ? 'taglish' : 'en'))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-[#71909A] text-xs font-semibold text-stone-700 transition-colors"
              title="Switch English / Taglish"
            >
              <Languages className="w-3.5 h-3.5 text-[#5E848E]" />
              <span>{language === 'en' ? 'EN' : 'Taglish'}</span>
            </button>
            <button
              onClick={() => setShowPocketGuide(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-[#71909A] text-xs font-semibold text-stone-700 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#5E848E]" />
              <span className="hidden sm:inline">PFA Guide</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* ================================================================
            STAGE 0: MINIMALIST TILE-BASED HOMEPAGE (LEARN PFA & TRAIN)
            ================================================================ */}
        {stage === 'HOME' && (
          <div className="space-y-7 pfa-fade-up">
            {/* Calm Minimalist Header with Logo B + Logo C + Short Subtitle */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center justify-center">
                <SayKventuresSideBySideLogo iconSize={52} wordmarkHeight={30} />
              </div>
              <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                {language === 'taglish'
                  ? 'Sayantipikong Pagpapaunlad ng Kasanayan sa Sikolohiya ng Pakikitungo sa Panahon ng Panganib'
                  : 'Campus Psychological First Aid Learning & Disaster Response Simulator'}
              </p>

              {/* Calm Dual Hub Switcher: Learn PFA vs. Train Scenarios */}
              <div className="inline-flex p-1 rounded-2xl bg-[#EFECE3] border border-stone-200/80 mt-2">
                <button
                  onClick={() => setHomeTab('learn')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all ${
                    homeTab === 'learn'
                      ? 'bg-white text-[#466770] shadow-sm'
                      : 'text-stone-600 hover:text-stone-800'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  Learn PFA
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-[#E8F1F0] text-[#466770]">
                    {completedLessons.length}/{LEARNING_MODULES.length}
                  </span>
                </button>
                <button
                  onClick={() => setHomeTab('train')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all ${
                    homeTab === 'train'
                      ? 'bg-white text-[#466770] shadow-sm'
                      : 'text-stone-600 hover:text-stone-800'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  Train Scenarios
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-[#E8F1F0] text-[#466770]">
                    {completedEncounters.length}/{totalPlayableEncounters}
                  </span>
                </button>
              </div>
            </div>

            {/* TAB 1: LEARN PFA MICRO-LESSONS (TILE GRID) */}
            {homeTab === 'learn' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {LEARNING_MODULES.map((mod) => {
                    const done = completedLessons.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        onClick={() => setActiveLessonId(mod.id)}
                        className="group text-left bg-white rounded-3xl p-5 border border-stone-200/90 hover:border-[#71909A] hover:shadow-md transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E848E]">
                              Lesson {mod.number} · {mod.duration}
                            </span>
                            {done ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Done
                              </span>
                            ) : (
                              <span className="text-[11px] font-semibold text-stone-400 group-hover:text-[#5E848E]">
                                Open →
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-stone-900 group-hover:text-[#476871] transition-colors">
                            {t(mod.title)}
                          </h3>
                          <p className="text-xs text-stone-500 leading-relaxed">{t(mod.subtitle)}</p>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#5E848E]">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>Includes interactive check & scenario link</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: TRAIN SCENARIOS (CLEAN TILES + ROLE TILES + DOCK) */}
            {homeTab === 'train' && (
              <div className="space-y-6">
                {/* 3 Illustrated Scenario Tiles */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      1 · Choose Campus Scenario
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {SCENARIOS.map((sc) => {
                      const active = sc.id === selectedScenarioId;
                      const playable = sc.constituents.filter((c) => c.playablePFA);
                      const doneCount = playable.filter((c) =>
                        completedEncounters.includes(`${sc.id}:${c.id}`)
                      ).length;

                      return (
                        <button
                          key={sc.id}
                          onClick={() => setSelectedScenarioId(sc.id)}
                          className={`text-left bg-white rounded-3xl p-3.5 border-2 transition-all space-y-3 ${
                            active
                              ? 'border-[#71909A] shadow-md ring-2 ring-[#71909A]/15'
                              : 'border-stone-200/80 hover:border-stone-300'
                          }`}
                        >
                          <ScenarioTileArt theme={sc.theme} />
                          <div className="px-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm text-stone-900">{sc.shortLabel}</span>
                              <div className="flex items-center gap-1" title={`${doneCount}/${playable.length} completed`}>
                                {playable.map((p) => (
                                  <span
                                    key={p.id}
                                    className={`w-2 h-2 rounded-full ${
                                      completedEncounters.includes(`${sc.id}:${p.id}`)
                                        ? 'bg-emerald-500'
                                        : 'bg-stone-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-[11px] text-stone-500 line-clamp-2">{sc.title.split(': ')[1]?.trim() || sc.title}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 4 Compact Role Icon Tiles */}
                <section className="space-y-2.5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    2 · Select Your Campus Role
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {STAFF_ROLES.map((role) => {
                      const active = role.id === selectedRoleId;
                      const IconComp =
                        role.id === 'guard'
                          ? Shield
                          : role.id === 'faculty'
                          ? GraduationCap
                          : role.id === 'admin'
                          ? Building2
                          : Users;

                      return (
                        <button
                          key={role.id}
                          onClick={() => setSelectedRoleId(role.id)}
                          className={`text-left p-3.5 rounded-2xl border-2 transition-all space-y-2 ${
                            active
                              ? 'bg-[#EEF4F5] border-[#71909A]'
                              : 'bg-white border-stone-200/80 hover:border-stone-300'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                              active ? 'bg-[#5B7D87] text-white' : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-stone-900">{role.title}</div>
                            <div className="text-[11px] text-stone-500 line-clamp-2 mt-0.5">{role.strengthNote}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Unified Bottom Action Dock */}
                <div className="bg-white rounded-3xl border border-stone-200 p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setFieldMode((f) => !f)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors inline-flex items-center gap-2 ${
                        fieldMode
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-800'
                          : 'bg-[#F7F5EE] border-stone-200 text-stone-700'
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" />
                      {fieldMode ? 'Field Mode (Meters Hidden)' : 'Guided Mode (Meters Visible)'}
                    </button>
                    <button
                      onClick={() => setShowSplash(true)}
                      className="text-xs font-semibold text-stone-500 hover:text-[#5E848E] px-2 py-1"
                    >
                      View Logo A Intro
                    </button>
                  </div>

                  <button
                    onClick={() => startScenario(selectedScenarioId)}
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#5B7D87] hover:bg-[#496770] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Start {scenario.shortLabel} Drill
                  </button>
                </div>
              </div>
            )}

            {/* Quiet Collapsible Scope Notice */}
            <div className="text-center pt-1">
              <button
                onClick={() => setShowScopeNotice((v) => !v)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-500 hover:text-stone-700"
              >
                <Info className="w-3.5 h-3.5" />
                Training Scope & Ethical Notice
                {showScopeNotice ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
              {showScopeNotice && (
                <p className="mt-2 max-w-2xl mx-auto text-xs text-stone-500 bg-white border border-stone-200 rounded-2xl p-3.5 leading-relaxed">
                  SayKventures is a Psychological First Aid (WHO Look-Listen-Link) educational simulation for academic personnel. It is not clinical therapy or a substitute for certified crisis care. You may pause or return home at any time.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ================================================================
            STAGE 1: LOOK (OBSERVATION & TRIAGE MAP)
            ================================================================ */}
        {stage === 'LOOK' && (
          <div className="space-y-5 pfa-fade-up">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <button
                  onClick={() => setStage('HOME')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5E848E] hover:underline mb-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> All Scenarios
                </button>
                <h1 className="text-lg sm:text-xl font-bold text-stone-900">{scenario.title}</h1>
              </div>
              <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-semibold text-stone-600">
                Role: {selectedRole.badge}
              </span>
            </div>

            <p className="text-sm text-stone-600 bg-white p-4 rounded-2xl border border-stone-200 leading-relaxed">
              {t(scenario.incidentSummary)}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Interactive Evacuation Scene Map */}
              <div className="lg:col-span-7 bg-gradient-to-br from-[#ECEEE6] via-[#F4F3EC] to-[#E2ECE9] rounded-3xl border border-stone-300/80 relative min-h-[340px] sm:min-h-[390px] overflow-hidden shadow-inner">
                {scenario.landmarks.map((lm, i) => (
                  <div
                    key={i}
                    className={`absolute ${lm.pos} px-2.5 py-1 rounded-full border text-[11px] font-bold shadow-xs ${lm.style}`}
                  >
                    {lm.label}
                  </div>
                ))}

                {scenario.constituents.map((person) => {
                  const selected = selectedConstituentId === person.id;
                  const triaged = triageResults[`${scenario.id}:${person.id}`];
                  const isCorrectTriage = triaged === person.triageCategory;
                  const donePFA = completedEncounters.includes(`${scenario.id}:${person.id}`);

                  return (
                    <button
                      key={person.id}
                      onClick={() => setSelectedConstituentId(person.id)}
                      style={{ left: `${person.position.x}%`, top: `${person.position.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform ${
                        selected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                      }`}
                    >
                      <div
                        className={`relative rounded-2xl p-1 transition-all ${
                          selected
                            ? 'ring-4 ring-[#71909A] bg-white shadow-lg'
                            : 'bg-white/90 shadow-md border border-stone-200'
                        }`}
                      >
                        <CharacterAvatar
                          preset={person.avatarPreset}
                          emotion={person.defaultEmotion}
                          size={62}
                          distress={person.initialStats?.distress || 40}
                        />
                        {donePFA && (
                          <span className="absolute -top-2 -right-2 bg-emerald-600 text-white rounded-full p-0.5 shadow">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                        {!donePFA && triaged && (
                          <span
                            className={`absolute -top-2 -right-2 rounded-full p-0.5 text-white shadow ${
                              isCorrectTriage ? 'bg-teal-600' : 'bg-amber-500'
                            }`}
                          >
                            {isCorrectTriage ? <Check className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                          </span>
                        )}
                      </div>
                      <span className="mt-1.5 px-2.5 py-0.5 rounded-full bg-white/95 border border-stone-200 text-[11px] font-bold text-stone-800 shadow-xs whitespace-nowrap">
                        {person.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Observation & Triage Inspector Card */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200 p-5 flex flex-col justify-between shadow-sm">
                {!selectedConstituentId ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF4F5] text-[#5B7D87] flex items-center justify-center">
                      <Eye className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-stone-800">Tap a constituent on the map</h3>
                    <p className="text-xs text-stone-500 max-w-xs">
                      Observe their physical and emotional cues carefully before deciding whether they need Medics, PFA, or are coping normally.
                    </p>
                  </div>
                ) : (
                  (() => {
                    const p = scenario.constituents.find((c) => c.id === selectedConstituentId);
                    const picked = triageResults[`${scenario.id}:${p.id}`];
                    const isRight = picked === p.triageCategory;

                    return (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3.5">
                          <CharacterAvatar
                            preset={p.avatarPreset}
                            emotion={p.defaultEmotion}
                            size={68}
                            distress={p.initialStats?.distress || 40}
                          />
                          <div>
                            <h3 className="font-bold text-base text-stone-900">{p.name}</h3>
                            <p className="text-xs text-stone-500">{p.roleLabel}</p>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E848E]">
                            Observed Cues (LOOK)
                          </span>
                          <ul className="space-y-1.5 text-xs text-stone-700 bg-[#FAF8F4] p-3.5 rounded-2xl border border-stone-200/80">
                            {p.lookCues.map((cue, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-[#71909A] font-bold">•</span>
                                <span>{cue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                            Your Triage Assessment
                          </span>
                          <div className="grid grid-cols-1 gap-2">
                            {[
                              { id: 'medical_urgent', label: 'Urgent Medical Aid First', icon: Stethoscope },
                              { id: 'pfa_needed', label: 'Needs Psychological First Aid', icon: HeartHandshake },
                              { id: 'coping_normal', label: 'Coping Normally (Monitor Only)', icon: CheckCircle2 }
                            ].map((opt) => {
                              const Icon = opt.icon;
                              const active = picked === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  onClick={() => handleTriageChoice(p.id, opt.id)}
                                  className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 transition-all ${
                                    active
                                      ? 'bg-[#EEF4F5] border-[#71909A] text-[#3F5F68]'
                                      : 'bg-white border-stone-200 hover:border-stone-300 text-stone-700'
                                  }`}
                                >
                                  <Icon className="w-4 h-4 shrink-0 text-[#5E848E]" />
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {picked && (
                          <div
                            className={`p-3.5 rounded-2xl text-xs leading-relaxed border ${
                              isRight
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                : 'bg-amber-50 border-amber-200 text-amber-900'
                            }`}
                          >
                            {p.triageFeedback[picked]}
                          </div>
                        )}

                        {p.playablePFA && (
                          <button
                            onClick={() => startListenEncounter(p)}
                            className="w-full py-3 rounded-xl bg-[#5B7D87] hover:bg-[#496770] text-white font-bold text-xs inline-flex items-center justify-center gap-2 shadow-sm"
                          >
                            <Ear className="w-4 h-4" />
                            Approach & Begin LISTEN Conversation
                          </button>
                        )}
                      </div>
                    );
                  })()
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            STAGE 2: LISTEN (ANIMATED CONVERSATION FRAME + PFA TOOLKIT)
            ================================================================ */}
        {stage === 'LISTEN' && activePerson && activeNode && (
          <div className="space-y-4 max-w-3xl mx-auto pfa-fade-up">
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => setStage('LOOK')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5E848E] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Evacuation Map
              </button>
              <span className="text-xs font-semibold text-stone-500">
                Stage 2 · LISTEN ({activePerson.stressProfile})
              </span>
            </div>

            <ConversationSceneFrame
              theme={scenario.theme}
              person={activePerson}
              emotion={activeNode.emotion}
              distress={distress}
              trust={trust}
              fieldMode={fieldMode}
              escalationTriggered={escalationTriggered}
              usedTools={usedTools}
              lastToolUsed={lastToolUsed}
              liveBehavior={getLiveBehavior({
                emotion: activeNode.emotion,
                distress,
                escalationTriggered,
                lastToolUsed,
                usedTools
              })}
              turnNumber={turnNumber}
              npcText={t(activeNode.npcText)}
              contextNote={activeNode.contextNote}
              actionLog={actionLog}
              roleBadge={selectedRole.badge}
              language={language}
              t={t}
            />

            {/* Non-Verbal PFA Action Toolkit */}
            {!escalationTriggered && !activeNode.isEndOfListen && activeNode.allowedTools?.length > 0 && (
              <div className="bg-white rounded-2xl border border-stone-200 p-3.5 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                  Non-Verbal PFA Toolkit
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeNode.allowedTools.includes('quiet_spot') && (
                    <button
                      disabled={usedTools.includes('quiet_spot')}
                      onClick={() =>
                        applyToolEffect(
                          'quiet_spot',
                          'Moved to a quieter / sheltered spot away from noise',
                          -12,
                          +10,
                          'Lowering environmental noise and crowding immediately relieves sensory overload.'
                        )
                      }
                      className="px-3 py-2 rounded-xl border border-stone-200 hover:border-[#71909A] bg-[#FAF8F4] text-xs font-semibold text-stone-700 disabled:opacity-45 inline-flex items-center gap-1.5"
                    >
                      <VolumeX className="w-3.5 h-3.5 text-[#5E848E]" /> Move to Quieter Spot
                    </button>
                  )}
                  {activeNode.allowedTools.includes('water') && (
                    <button
                      disabled={usedTools.includes('water')}
                      onClick={() =>
                        applyToolEffect(
                          'water',
                          'Offered bottled drinking water gently',
                          -8,
                          +10,
                          'Meeting immediate physical comfort (hydration) signals practical care and safety.'
                        )
                      }
                      className="px-3 py-2 rounded-xl border border-stone-200 hover:border-[#71909A] bg-[#FAF8F4] text-xs font-semibold text-stone-700 disabled:opacity-45 inline-flex items-center gap-1.5"
                    >
                      <Droplets className="w-3.5 h-3.5 text-sky-600" /> Offer Water
                    </button>
                  )}
                  {activeNode.allowedTools.includes('breathing') && (
                    <button
                      disabled={usedTools.includes('breathing')}
                      onClick={() => setShowBreathingModal(true)}
                      className="px-3 py-2 rounded-xl border border-stone-200 hover:border-[#71909A] bg-[#FAF8F4] text-xs font-semibold text-stone-700 disabled:opacity-45 inline-flex items-center gap-1.5"
                    >
                      <Wind className="w-3.5 h-3.5 text-teal-600" /> Guided Paced Breathing
                    </button>
                  )}
                  {activeNode.allowedTools.includes('sensory_grounding') && (
                    <button
                      disabled={usedTools.includes('sensory_grounding')}
                      onClick={() => setShowSensoryModal(true)}
                      className="px-3 py-2 rounded-xl border border-stone-200 hover:border-[#71909A] bg-[#FAF8F4] text-xs font-semibold text-stone-700 disabled:opacity-45 inline-flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> 3-2-1 Sensory Grounding
                    </button>
                  )}
                  {activeNode.allowedTools.includes('silence') && (
                    <button
                      disabled={usedTools.includes('silence') || silenceCountdown > 0}
                      onClick={() => setSilenceCountdown(4)}
                      className="px-3 py-2 rounded-xl border border-stone-200 hover:border-[#71909A] bg-[#FAF8F4] text-xs font-semibold text-stone-700 disabled:opacity-45 inline-flex items-center gap-1.5"
                    >
                      <PauseCircle className="w-3.5 h-3.5 text-amber-600" />
                      {silenceCountdown > 0 ? `Holding Calm Silence (${silenceCountdown}s)...` : 'Active Silence (4s)'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Dialogue Responses or Transition Button */}
            {escalationTriggered ? (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 space-y-3 text-center">
                <AlertTriangle className="w-7 h-7 text-rose-600 mx-auto" />
                <h3 className="font-bold text-rose-900">Distress Escalated</h3>
                <p className="text-xs text-rose-800 max-w-md mx-auto">
                  {activePerson.name} became overwhelmed and pulled away. Review the debrief to see what triggered the escalation, or retry with a calmer approach.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => startListenEncounter(activePerson)}
                    className="px-4 py-2.5 rounded-xl bg-white border border-rose-300 text-rose-800 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retry Conversation
                  </button>
                  <button
                    onClick={() => setStage('DEBRIEF')}
                    className="px-4 py-2.5 rounded-xl bg-rose-700 text-white text-xs font-bold"
                  >
                    View Debrief
                  </button>
                </div>
              </div>
            ) : activeNode.isEndOfListen ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-emerald-900 text-sm">
                    {activePerson.name} feels steadier and supported.
                  </h3>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Proceed to Stage 3 (LINK) to connect them with the right campus emergency station.
                  </p>
                </div>
                <button
                  onClick={() => setStage('LINK')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs inline-flex items-center gap-1.5"
                >
                  Proceed to LINK <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                  Choose How You Respond
                </span>
                {activeNode.choices.map((choice) => (
                  <button
                    key={choice.id}
                    onClick={() => handleDialogueChoice(choice)}
                    className="w-full text-left p-4 rounded-2xl bg-white border border-stone-200 hover:border-[#71909A] hover:bg-[#F5F9FA] transition-all text-sm text-stone-800 leading-relaxed shadow-xs"
                  >
                    “{t(choice.text).replace('{ROLE_INTRO}', t(selectedRole.introPhrase))}”
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================
            STAGE 3: LINK (CONNECT TO PRACTICAL SUPPORT / REFERRAL)
            ================================================================ */}
        {stage === 'LINK' && activePerson && (
          <div className="max-w-2xl mx-auto space-y-5 pfa-fade-up">
            <div className="bg-white rounded-3xl border border-stone-200 p-5 flex items-center gap-4">
              <CharacterAvatar preset={activePerson.avatarPreset} emotion="calm" size={68} distress={distress} />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E848E]">Stage 3 · LINK</span>
                <h2 className="text-lg font-bold text-stone-900">
                  Where should you link {activePerson.name} next?
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Choose the campus station that best addresses their immediate practical or professional care need.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {LINK_STATIONS.map((station) => (
                <button
                  key={station.id}
                  onClick={() => finishLinkAndDebrief(station.id)}
                  className="text-left p-4 rounded-2xl bg-white border border-stone-200 hover:border-[#71909A] hover:shadow-sm transition-all flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-bold text-sm text-stone-900">{station.name}</h3>
                    <p className="text-xs text-stone-500 mt-1">{station.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            STAGE 4: DEBRIEF & WORKSHOP EXPORT REPORT
            ================================================================ */}
        {stage === 'DEBRIEF' && activePerson && (
          <div className="max-w-3xl mx-auto space-y-5 pfa-fade-up">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-[#5E848E]" />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E848E]">
                      After-Action PFA Debrief
                    </span>
                    <h2 className="text-xl font-bold text-stone-900">
                      {activePerson.name} · {scenario.shortLabel}
                    </h2>
                  </div>
                </div>
                <SayKventuresSideBySideLogo iconSize={30} wordmarkHeight={17} />
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-2xl bg-[#FAF8F4] border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">Final Distress</span>
                  <span className="text-lg font-bold text-stone-900">{distress}%</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF8F4] border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">Final Trust</span>
                  <span className="text-lg font-bold text-stone-900">{trust}%</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF8F4] border border-stone-200">
                  <span className="text-[11px] text-stone-500 block">Trigger Risks</span>
                  <span className="text-lg font-bold text-stone-900">
                    {actionLog.filter((a) => a.isTrigger).length}
                  </span>
                </div>
              </div>

              {/* Link Assessment */}
              {selectedLinkStation && (
                <div
                  className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                    activePerson.acceptableLinkStations?.includes(selectedLinkStation)
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  <strong className="block mb-1">
                    Link Assessment ({LINK_STATIONS.find((s) => s.id === selectedLinkStation)?.name}):
                  </strong>
                  {activePerson.linkExplanation}
                </div>
              )}

              {/* Moment-by-Moment Breakdown */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Moment-by-Moment PFA Review
                </h3>
                {actionLog.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                      entry.isTrigger ? 'bg-rose-50/70 border-rose-200' : 'bg-stone-50 border-stone-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-stone-800">Step {idx + 1}: {entry.tagLabel}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          entry.isTrigger ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {entry.isTrigger ? 'Trigger Watchout' : 'Supportive PFA'}
                      </span>
                    </div>
                    <p className="text-stone-600 italic">“{entry.label}”</p>
                    <p className="text-stone-700 pt-1">{entry.feedback}</p>
                  </div>
                ))}
              </div>

              {/* Recommended Micro-Lesson Link */}
              <div className="p-4 rounded-2xl bg-[#EEF4F5] border border-[#D4E2E6] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-stone-700">
                  <strong className="text-[#466770] block">Recommended Learning Refresher</strong>
                  {actionLog.some((a) => a.isTrigger)
                    ? 'Review Lesson 03: Trigger Watch (Say This, Not That) to reinforce safer phrasing.'
                    : 'Great job! Review Lesson 04: Grounding Tools & Staff Self-Care next.'}
                </div>
                <button
                  onClick={() =>
                    setActiveLessonId(actionLog.some((a) => a.isTrigger) ? 'trigger_watch' : 'grounding_care')
                  }
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#B8CDD3] text-xs font-bold text-[#466770] hover:bg-stone-50"
                >
                  Open Lesson
                </button>
              </div>

              {/* Workshop Export Controls */}
              <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  value={traineeName}
                  onChange={(e) => setTraineeName(e.target.value)}
                  placeholder="Participant name (for workshop log)"
                  className="px-3 py-2 rounded-xl border border-stone-300 text-xs bg-[#FAF8F4] w-full sm:w-60 focus:outline-none focus:border-[#71909A]"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleCopyReport}
                    className="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-stone-700 inline-flex items-center gap-1.5"
                  >
                    {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedReport ? 'Copied!' : 'Copy Report'}
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-stone-700 inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print / PDF
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3">
              <button
                onClick={() => startListenEncounter(activePerson)}
                className="px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Replay Encounter
              </button>
              <button
                onClick={() => setStage('LOOK')}
                className="px-5 py-2.5 rounded-xl bg-[#5B7D87] hover:bg-[#496770] text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                Return to Evacuation Scene <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Quiet Footer with Logo B + Logo C Side by Side */}
      <footer className="border-t border-stone-200/80 py-4 px-4 text-center">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[11px] text-stone-400">
          <SayKventuresSideBySideLogo iconSize={22} wordmarkHeight={13} className="opacity-80" />
          <span>WHO Look · Listen · Link Academic DRRM Training Simulator</span>
        </div>
      </footer>

      {/* Active Modals */}
      {showBreathingModal && activePerson && (
        <PacedBreathingModal
          personName={activePerson.name}
          onClose={() => setShowBreathingModal(false)}
          onComplete={() => {
            setShowBreathingModal(false);
            applyToolEffect(
              'breathing',
              'Guided Paced Breathing (4-2-4)',
              -16,
              +12,
              'Modeling slow, rhythmic breathing helps down-regulate acute hyperventilation without sounding commanding.'
            );
          }}
        />
      )}

      {showSensoryModal && activePerson && (
        <SensoryGroundingModal
          personName={activePerson.name}
          onClose={() => setShowSensoryModal(false)}
          onComplete={() => {
            setShowSensoryModal(false);
            applyToolEffect(
              'sensory_grounding',
              '3-2-1 Sensory Grounding Exercise',
              -15,
              +14,
              'Sensory grounding gently reconnects a shocked or overwhelmed person to present physical safety.'
            );
          }}
        />
      )}

      {showPocketGuide && <PfaPocketGuideModal onClose={() => setShowPocketGuide(false)} />}

      {activeLesson && (
        <LearningModuleModal
          module={activeLesson}
          language={language}
          isCompleted={completedLessons.includes(activeLesson.id)}
          onClose={() => setActiveLessonId(null)}
          onMarkComplete={(id) =>
            setCompletedLessons((prev) => (prev.includes(id) ? prev : [...prev, id]))
          }
          onPracticeScenario={(scId) => {
            setActiveLessonId(null);
            startScenario(scId);
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <SimulatorErrorBoundary>
      <SayKventuresApp />
    </SimulatorErrorBoundary>
  );
}