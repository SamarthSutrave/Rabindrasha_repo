export interface MediaPhoto {
  url: string;
  caption?: string;
  alt?: string;
}

export interface MediaVideo {
  url: string;
  title?: string;
  thumbnailUrl?: string;
}

export interface CareerRole {
  id: string;
  title: string;
  company: string;
  employmentType: string;
  workplaceType?: "On-site" | "Hybrid" | "Remote";
  period: string; // MM/YYYY – Present or MM/YYYY – MM/YYYY
  duration?: string;
  location?: string;
  logoUrl?: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published?: boolean;
}

export type AffiliationCategory =
  | "POP Position"
  | "Advisor Position"
  | "Advisory Board"
  | "Academic Affiliation"
  | "Industry Affiliation"
  | "Other Position";

export interface RoleAffiliation {
  id: string;
  organization: string;
  designation: string;
  category: AffiliationCategory;
  description: string;
  duration: string; // MM/YYYY – Present or MM/YYYY – MM/YYYY
  status: "Current" | "Previous";
  location?: string;
  workplaceType?: string;
  logoUrl?: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  grade: string;
  specialisation?: string[];
  associatedArea?: string;
  activities?: string[];
  badge?: string;
  logoUrl?: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  organization: string;
  status: string;
  objective: string;
  simulationEnvironment: string;
  keyHighlights: string[];
  technologies: string[];
  imageUrl?: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export interface DomainCategory {
  title: string;
  description: string;
  iconName: string;
  items: string[];
  accentColor: string;
  photos?: MediaPhoto[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuingBody: string;
  issueDate: string; // MM/YYYY
  expiration: string;
  categories: string[];
  credentialId: string;
  documentUrl?: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // MM/YYYY
  organizer: string;
  location: string;
  role: string;
  shortDescription: string;
  keyDetails: string[];
  photos: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export interface SportsActivity {
  id: string;
  title: string;
  date: string; // MM/YYYY
  description: string;
  achievements?: string;
  photos: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export type InsightCategory =
  | "Blog"
  | "Article"
  | "Publication"
  | "News"
  | "Technology Insight"
  | "LinkedIn Insight";

export interface InsightItem {
  id: string;
  title: string;
  date: string; // MM/YYYY
  category: InsightCategory;
  coverPhoto: string;
  description: string;
  content?: string;
  externalUrl?: string;
  readTime?: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  date: string; // MM/YYYY
  details: string;
  category: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  published: boolean;
}

export interface VideoPost {
  id: string;
  title: string;
  youtubeUrl: string;
  description?: string;
  category: string;
  date: string; // MM/YYYY
  order: number;
  published: boolean;
}

export interface BrandProfileOverrides {
  roleTitle?: string;
  shortRole?: string;
  currentOrganization?: string;
  currentLocation?: string;
  bioIntro?: string;
  cardSummary?: string;
}

export interface UnifiedMediaEntry {
  id: string;
  type: "photo" | "video";
  url: string;
  title: string;
  caption?: string;
  thumbnailUrl?: string;
  sectionCategory:
    | "Videos"
    | "Events"
    | "Sports"
    | "Projects"
    | "Achievements"
    | "Insights"
    | "Roles"
    | "Career"
    | "Certifications";
  date: string;
  year: string;
}

export interface BookingSettings {
  workingDays: number[]; // 0=Sun..6=Sat, default [1,2,3,4,5]
  startHour: number; // 24h in hostTimezone, e.g. 9
  endHour: number; // 24h in hostTimezone, e.g. 18
  slotDurationMinutes: number; // 30 or 45 or 60
  bufferMinutes: number;
  hostTimezone: string; // "Asia/Kolkata"
  advanceDays: number; // e.g. 30
}

export interface AppointmentBooking {
  id: string;
  token: string;
  name: string;
  email: string;
  organization?: string;
  purpose: string;
  date: string; // YYYY-MM-DD
  startTimeUtc: string; // ISO UTC
  endTimeUtc: string; // ISO UTC
  visitorTimezone: string;
  status: "confirmed" | "cancelled";
  googleEventId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CmsDatabase {
  brandOverrides?: BrandProfileOverrides;
  experience: CareerRole[];
  rolesAndAffiliations: RoleAffiliation[];
  education: EducationItem[];
  projects: ProjectItem[];
  events: EventItem[];
  sports: SportsActivity[];
  insights: InsightItem[];
  videos: VideoPost[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  bookingSettings: BookingSettings;
  updatedAt: string;
}
