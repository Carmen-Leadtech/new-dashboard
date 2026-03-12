import { create } from 'zustand'

// ─── Types ────────────────────────────────────────────────
export type ApplicationStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected'
export type KitStatus = 'idle' | 'processing' | 'ready'
export type InterviewType = 'video' | 'phone' | 'in-person'

export interface ApplicationDocuments {
  cv: boolean
  coverLetter: boolean
  prepGuide: boolean
}

export interface Application {
  id: string
  company: string
  role: string
  status: ApplicationStatus
  matchPercent: number
  documents: ApplicationDocuments
  appliedAt: string
  logoInitial: string
  logoColor: string
  progressPercent: number
}

export interface Interview {
  id: string
  role: string
  company: string
  dateLabel: string
  time: string
  type: InterviewType
  link?: string
  round: string
  isToday: boolean
}

interface ApplicationStore {
  applications: Application[]
  upcomingInterviews: Interview[]
  kitStatus: KitStatus
  processingJobTitle: string
  processingCompany: string
  kitProgress: number

  // Actions
  addApplication: (app: Omit<Application, 'id'>) => void
  setKitStatus: (status: KitStatus) => void
  setProcessingJob: (title: string, company: string) => void
  setKitProgress: (progress: number) => void
  resetKit: () => void
}

// ─── Seed Data ────────────────────────────────────────────
const SEED_INTERVIEWS: Interview[] = [
  {
    id: 'i1',
    role: 'Senior Product Designer',
    company: 'Stripe',
    dateLabel: 'Today',
    time: '2:00 PM',
    type: 'video',
    link: 'https://meet.google.com',
    round: 'Final Round',
    isToday: true,
  },
  {
    id: 'i2',
    role: 'Head of UX Research',
    company: 'Notion',
    dateLabel: 'Tomorrow',
    time: '10:30 AM',
    type: 'phone',
    round: 'Technical Screen',
    isToday: false,
  },
]

const SEED_APPLICATIONS: Application[] = [
  {
    id: 'a1',
    company: 'Google',
    role: 'Senior Product Designer',
    status: 'Interview',
    matchPercent: 92,
    documents: { cv: true, coverLetter: true, prepGuide: true },
    appliedAt: '2026-03-05',
    logoInitial: 'G',
    logoColor: '#dbeafe',
    progressPercent: 75,
  },
  {
    id: 'a2',
    company: 'Spotify',
    role: 'Lead UX Designer',
    status: 'Offer',
    matchPercent: 88,
    documents: { cv: true, coverLetter: true, prepGuide: true },
    appliedAt: '2026-02-28',
    logoInitial: 'S',
    logoColor: '#dcfce7',
    progressPercent: 100,
  },
  {
    id: 'a3',
    company: 'Notion',
    role: 'Head of UX Research',
    status: 'Applied',
    matchPercent: 79,
    documents: { cv: true, coverLetter: false, prepGuide: false },
    appliedAt: '2026-03-10',
    logoInitial: 'N',
    logoColor: '#fef9c3',
    progressPercent: 30,
  },
]

// ─── Store ────────────────────────────────────────────────
export const useApplicationStore = create<ApplicationStore>((set) => ({
  applications: SEED_APPLICATIONS,
  upcomingInterviews: SEED_INTERVIEWS,
  kitStatus: 'idle',
  processingJobTitle: '',
  processingCompany: '',
  kitProgress: 0,

  addApplication: (app) =>
    set((state) => ({
      applications: [
        { ...app, id: `a${Date.now()}` },
        ...state.applications,
      ],
    })),

  setKitStatus: (status) => set({ kitStatus: status }),

  setProcessingJob: (title, company) =>
    set({ processingJobTitle: title, processingCompany: company }),

  setKitProgress: (progress) => set({ kitProgress: progress }),

  resetKit: () =>
    set({ kitStatus: 'idle', processingJobTitle: '', processingCompany: '', kitProgress: 0 }),
}))
