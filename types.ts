
export type AuthMode = 'login' | 'signup' | 'none';
export type AccountType = 'individual' | 'corporate';

export interface ESGMetrics {
  environmental: {
    scope1: number;
    scope2: number;
    scope3: number;
    energyRenewable: number;
    waterIntensity: number;
    wasteRecycled: number;
  };
  social: {
    genderDiversity: number;
    trainingHoursPerEmployee: number;
    safetyIncidentRate: number;
    employeeSatisfaction: number;
  };
  governance: {
    boardIndependence: number;
    ethicsCompliance: number;
    dataSecurityScore: number;
  };
}

export interface UserProfile {
  identity: string;
  accountType: AccountType;
  name: string;
  username?: string;
  company?: string;
  email?: string;
  sector?: string; // NACE Kodu veya Sektör adı
  employeeCount?: number;
  sustainabilityScore: number;
  level: number; // 1-5 arası kurumsal sürdürülebilirlik seviyesi
  impactKg: number;
  streakDays: number;
  tasksCompleted: number;
  xp: number;
  credits: number;
  badges: string[];
  photoDataUrl?: string;
  esgMetrics?: ESGMetrics;
}

export type DashboardTab = 'overview' | 'tasks' | 'market' | 'esg-report' | 'achievements' | 'timeline' | 'settings';

// Added Testimonial interface to resolve import error in constants.tsx
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

// Added ChatMessage interface to resolve import errors in services/gemini.ts and components/EcologicalAdvisor.tsx
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
