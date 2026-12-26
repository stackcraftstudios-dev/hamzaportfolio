import { supabase } from './supabase'

export interface HeroSettings {
  name: string
  roles: string[]
  tagline: string
  location: string
  availability: string
  email: string
  phone: string
  phoneDial: string
  whatsapp: string
}

export interface AboutSettings {
  objective: string
  bio: string
  languages: { name: string; level: string }[]
  facts: { label: string; value: string }[]
}

export interface Stat {
  value: string
  label: string
}

export interface EducationItem {
  title: string
  org: string
  period: string
}

export interface CourseItem {
  title: string
  period: string
}

export interface ServiceItem {
  title: string
  desc: string
}

export interface Experience {
  id: number
  role: string
  company: string
  location: string | null
  period: string
  duration: string | null
  summary: string | null
  highlights: string[]
  sort_order: number
}

export interface Skill {
  id: number
  name: string
  category: string
  level: number
  sort_order: number
}

export interface PortfolioContent {
  hero: HeroSettings
  about: AboutSettings
  stats: Stat[]
  education: EducationItem[]
  courses: CourseItem[]
  services: ServiceItem[]
  experiences: Experience[]
  skills: Skill[]
  source: 'supabase' | 'local'
}

/** Local copy of the CV content — used as an offline fallback if Supabase is unreachable. */
export const FALLBACK: PortfolioContent = {
  hero: {
    name: 'Hamza Bin Zia',
    roles: ['Sales Executive', 'Trainer', 'Map Designer', 'Admin Professional'],
    tagline:
      'Operations-minded professional with hands-on experience across sales, training, map design and office administration — keeping people, records and workflows moving.',
    location: 'Rawalpindi, Punjab, Pakistan',
    availability: 'Open to new opportunities',
    email: 'hamzkhan8899@gmail.com',
    phone: '+92 330 5284999',
    phoneDial: '+923305284999',
    whatsapp: 'https://wa.me/923305284999',
  },
  about: {
    objective:
      'Seeking a position that will take full advantage of my practical experience in General Administration, Office Work, Front Desk Officer, Dispatch Clerk and Receptionist as well as offer me the opportunity for increasing levels of responsibility and professional growth in a challenging workplace.',
    bio: 'Groomed in the disciplined environment of a Pakistan Air Force family and educated at Fazaia Educational School / College, I bring structure, courtesy and follow-through to every workplace. My career so far spans sales, new-hire training, map design and day-to-day office administration.',
    languages: [
      { name: 'English', level: 'Speak, Write, Read' },
      { name: 'Urdu', level: 'Speak, Write, Read' },
      { name: 'Punjabi', level: 'Speak and Read' },
    ],
    facts: [
      { label: 'Location', value: 'Rawalpindi, PK' },
      { label: 'Experience', value: '3+ Years' },
      { label: 'Education', value: 'BS English (in progress)' },
      { label: 'Typing', value: '35 WPM' },
    ],
  },
  stats: [
    { value: '3+', label: 'Years of experience' },
    { value: '35', label: 'WPM English typing' },
    { value: '4', label: 'Roles in sales, training and admin' },
    { value: '3', label: 'Languages spoken' },
  ],
  education: [
    { title: 'BS (English) — In Progress', org: 'Virtual University (Private Candidate)', period: 'Since Mar 2026' },
    { title: 'Intermediate in Computer Science (ICS)', org: 'FBISE', period: 'Completed' },
    { title: 'Matriculation', org: 'FBISE', period: 'Completed' },
  ],
  courses: [
    { title: 'Social Media Management Course', period: 'Professional development' },
    { title: 'Basic Computer Support Course', period: 'Professional development' },
    { title: 'Photography Training and Practical Experience', period: '2025' },
  ],
  services: [
    {
      title: 'Office Administration',
      desc: 'Day-to-day office management, documentation and supervision of central registry operations.',
    },
    {
      title: 'Front Desk and Reception',
      desc: 'Professional receptionist and front-desk handling with courteous, confident public dealing.',
    },
    {
      title: 'Dispatch and Registry',
      desc: 'Incoming and outgoing mail via LCS, TCS, M&P and Post Office, managed end to end.',
    },
    {
      title: 'Records and Compliance',
      desc: 'Manual and PC-based file records, forms, vouchers, stationery, leave and attendance sheets.',
    },
  ],
  experiences: [
    {
      id: 1,
      role: 'Asstt Admin Manager (Intern)',
      company: 'EWI Co. Ltd POI',
      location: 'Rawalpindi',
      period: 'Aug 2026 — Present',
      duration: 'Current',
      summary:
        'Handling core office administration for an insurance-sector organisation: central registry, dispatch, records and front-desk operations.',
      highlights: [
        'Office management and documentation',
        'Central registry — incoming and outgoing mail (LCS, TCS, M&P, Post Office)',
        'Dispatch clerk, receptionist and front desk duties',
        'Files, forms, vouchers and stationery records',
        'Leave records and attendance sheets',
      ],
      sort_order: 1,
    },
    {
      id: 2,
      role: 'Sales Executive',
      company: 'RMS Global',
      location: 'Rawalpindi',
      period: '2 Years',
      duration: '2 Years',
      summary:
        'Front-line sales role building client relationships, meeting targets and reporting with MS Office and Excel.',
      highlights: [
        'Customer dealing and client relationship management',
        'Sales follow-ups, targets and reporting',
        'MS Office and Excel reporting',
      ],
      sort_order: 2,
    },
    {
      id: 3,
      role: 'Trainer for New Hiring',
      company: 'HECKTA CONNECT',
      location: 'Remote',
      period: '1.5 Years',
      duration: '1.5 Years',
      summary:
        'Designed and delivered onboarding for new hires, turning newcomers into productive team members quickly.',
      highlights: [
        'Onboarding and training of new hires',
        'Communication and public dealing',
        'Process documentation and team coordination',
      ],
      sort_order: 3,
    },
    {
      id: 4,
      role: 'Map Designer',
      company: 'Peak View',
      location: 'Remote',
      period: '8 Months',
      duration: '8 Months',
      summary:
        'Produced detailed map designs with a strong focus on accuracy, clarity and client requirements.',
      highlights: [
        'Map design and spatial data detailing',
        'Accuracy and visual clarity',
        'Coordination with project requirements',
      ],
      sort_order: 4,
    },
  ],
  skills: [
    { id: 1, name: 'English Communication', category: 'Soft Skills', level: 95, sort_order: 1 },
    { id: 2, name: 'Public Dealing and Client Relations', category: 'Soft Skills', level: 90, sort_order: 2 },
    { id: 3, name: 'Time Management', category: 'Soft Skills', level: 88, sort_order: 3 },
    { id: 4, name: 'Project Management', category: 'Soft Skills', level: 82, sort_order: 4 },
    { id: 5, name: 'MS Office and Excel', category: 'Tools', level: 90, sort_order: 5 },
    { id: 6, name: 'Data Entry (Text and Numeric)', category: 'Tools', level: 92, sort_order: 6 },
    { id: 7, name: 'English Typing — 35 WPM', category: 'Tools', level: 85, sort_order: 7 },
    { id: 8, name: 'Office Administration and Documentation', category: 'Domain', level: 90, sort_order: 8 },
    { id: 9, name: 'Record and File Management', category: 'Domain', level: 90, sort_order: 9 },
    { id: 10, name: 'Dispatch and Registry Operations', category: 'Domain', level: 88, sort_order: 10 },
    { id: 11, name: 'Social Media Management', category: 'Digital', level: 78, sort_order: 11 },
    { id: 12, name: 'Photography', category: 'Digital', level: 72, sort_order: 12 },
    { id: 13, name: 'Map Design', category: 'Digital', level: 76, sort_order: 13 },
  ],
  source: 'local',
}

/** Load live portfolio content from Supabase, falling back to the bundled CV copy. */
export async function fetchPortfolioContent(): Promise<PortfolioContent> {
  try {
    const [settingsRes, experiencesRes, skillsRes] = await Promise.all([
      supabase.from('hamza_settings').select('key, value'),
      supabase.from('hamza_experiences').select('*').order('sort_order', { ascending: true }),
      supabase.from('hamza_skills').select('*').order('sort_order', { ascending: true }),
    ])

    if (settingsRes.error || experiencesRes.error || skillsRes.error) {
      throw new Error(
        settingsRes.error?.message ??
          experiencesRes.error?.message ??
          skillsRes.error?.message ??
          'Unknown Supabase error',
      )
    }

    const settingsMap = new Map<string, unknown>()
    for (const row of settingsRes.data ?? []) {
      settingsMap.set(row.key as string, row.value)
    }

    const pick = <T,>(key: string, fallback: T): T =>
      (settingsMap.get(key) as T | undefined) ?? fallback

    return {
      hero: pick<HeroSettings>('hero', FALLBACK.hero),
      about: pick<AboutSettings>('about', FALLBACK.about),
      stats: pick<Stat[]>('stats', FALLBACK.stats),
      education: pick<EducationItem[]>('education', FALLBACK.education),
      courses: pick<CourseItem[]>('courses', FALLBACK.courses),
      services: pick<ServiceItem[]>('services', FALLBACK.services),
      experiences: (experiencesRes.data as Experience[]) ?? FALLBACK.experiences,
      skills: (skillsRes.data as Skill[]) ?? FALLBACK.skills,
      source: 'supabase',
    }
  } catch (error) {
    console.warn('[portfolio] Supabase unavailable, rendering bundled CV content.', error)
    return FALLBACK
  }
}
