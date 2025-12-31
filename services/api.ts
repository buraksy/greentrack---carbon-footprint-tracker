
import { UserProfile, ESGMetrics } from '../types';
import { db } from './db';

const defaultESGMetrics: ESGMetrics = {
  environmental: {
    scope1: 240,
    scope2: 180,
    scope3: 550,
    energyRenewable: 35,
    waterIntensity: 12.4,
    wasteRecycled: 82
  },
  social: {
    genderDiversity: 42,
    trainingHoursPerEmployee: 24,
    safetyIncidentRate: 0.05,
    employeeSatisfaction: 4.2
  },
  governance: {
    boardIndependence: 60,
    ethicsCompliance: 100,
    dataSecurityScore: 95
  }
};

export const api = {
  async auth(mode: 'login' | 'signup', data: any): Promise<{ success: boolean; user?: UserProfile; error?: string }> {
    const isCorp = data.accountType === 'corporate';
    const identity = isCorp 
      ? `corp:${(data.company || '').toLowerCase()}` 
      : `user:${(data.username || '').toLowerCase()}`;

    if (mode === 'signup') {
      const existing = await db.findUser(identity);
      if (existing) return { success: false, error: 'Bu kullanıcı adı veya kurum zaten kayıtlı.' };
      
      const newUser: UserProfile = {
        identity,
        accountType: data.accountType,
        name: isCorp ? data.company : data.name,
        username: data.username,
        company: data.company,
        email: data.corpEmail || data.email,
        sustainabilityScore: isCorp ? 74 : 50,
        level: isCorp ? 3 : 1,
        impactKg: 0,
        streakDays: 1,
        tasksCompleted: 0,
        xp: isCorp ? 1000 : 0,
        credits: 0,
        badges: ['Yeni Üye', isCorp ? 'Sektör Öncüsü' : 'Yeşil Elçi'],
        esgMetrics: isCorp ? defaultESGMetrics : undefined
      };

      await db.saveUser({ ...newUser, password: data.password });
      return { success: true, user: newUser };
    } else {
      const user = await db.findUser(identity) as any;
      if (user && user.password === data.password) {
        const { password, ...safeUser } = user;
        if (safeUser.accountType === 'corporate' && !safeUser.esgMetrics) {
          safeUser.esgMetrics = defaultESGMetrics;
        }
        return { success: true, user: safeUser as UserProfile };
      }
      return { success: false, error: 'Kullanıcı adı veya şifre hatalı.' };
    }
  },

  async updateProgress(identity: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const user = await db.findUser(identity);
    if (!user) throw new Error('Kullanıcı bulunamadı');
    const updatedUser = { ...user, ...updates };
    await db.saveUser(updatedUser);
    return updatedUser;
  }
};
