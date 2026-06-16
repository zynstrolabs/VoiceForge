// VoiceForge Shared Types
// Used across web app, API routes, and contracts

export type UserRole = "CREATOR" | "SUPPORTER" | "DEVELOPER" | "ADMIN";
export type SubmissionType = "PODCAST" | "MONOLOGUE" | "VIDEO" | "WRITTEN_IDEA" | "CODE_PROJECT" | "RESEARCH" | "ART" | "VOICE_NOTE";
export type SubmissionStatus = "PENDING" | "PUBLISHED" | "FEATURED" | "ARCHIVED" | "REJECTED";
export type SkillLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";
export type SupportType = "MENTORSHIP" | "FUNDING" | "COLLABORATION" | "EQUIPMENT" | "TRAINING" | "NETWORK";

export interface User {
  id: string;
  name: string;
  username: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  bio?: string;
  country?: string;
  language: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
}

export interface CreatorProfile {
  id: string;
  userId: string;
  age?: number;
  sector: string[];
  totalViews: number;
  totalSupport: number;
  aiScore?: number;
  aiSummary?: string;
}

export interface Submission {
  id: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  type: SubmissionType;
  sector: string[];
  mediaUrl?: string;
  transcript?: string;
  language: string;
  status: SubmissionStatus;
  isPublic: boolean;
  viewCount: number;
  likeCount: number;
  tags: string[];
  aiAnalysis?: AIAnalysis;
  createdAt: string;
}

export interface AIAnalysis {
  id: string;
  submissionId: string;
  clarityScore?: number;
  impactScore?: number;
  originalityScore?: number;
  skillScore?: number;
  overallScore?: number;
  strengths: string[];
  improvements: string[];
  resources?: Array<{ title: string; url: string; type: string }>;
  nextSteps: string[];
  suggestedSectors: string[];
  suggestedSupport: string[];
}

export interface Match {
  id: string;
  submissionId: string;
  senderId: string;
  receiverId: string;
  status: "PENDING" | "ACCEPTED" | "DECLINED" | "COMPLETED";
  aiMatchScore?: number;
  message?: string;
  supportType: SupportType;
  createdAt: string;
}

export interface UserSkill {
  id: string;
  skillId: string;
  skillName: string;
  category: string;
  level: SkillLevel;
  verified: boolean;
  endorsements: number;
}

export interface ReputationRecord {
  id: string;
  userId: string;
  action: string;
  points: number;
  stellarTxHash?: string;
  createdAt: string;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
}

// AI Coach types
export interface AICoachRequest {
  submissionId: string;
  type: SubmissionType;
  content: string; // transcript or text
  userProfile?: Partial<User & CreatorProfile>;
}

export interface AICoachResponse {
  analysis: AIAnalysis;
  personalizedMessage: string;
}

// Sector options
export const SECTORS = [
  "Agriculture",
  "Health & Medicine",
  "Education",
  "Environment & Climate",
  "Fintech & Finance",
  "Technology",
  "Arts & Culture",
  "Governance & Policy",
  "Infrastructure",
  "Youth & Children",
  "Gender & Inclusion",
  "Other",
] as const;

export type Sector = typeof SECTORS[number];
