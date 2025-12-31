
import { UserProfile } from '../types';

const STORAGE_KEY = 'greentrack_users';

export const mockApi = {
  async signup(data: any): Promise<{ success: boolean; user?: UserProfile; error?: string }> {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));

    const users = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const identity = data.accountType === 'corporate' 
      ? `corp:${data.company.toLowerCase()}` 
      : `user:${data.username.toLowerCase()}`;

    if (users[identity]) {
      return { success: false, error: 'Bu kullanıcı/kurum zaten kayıtlı.' };
    }

    // Fixed: Added the missing 'level' property required by UserProfile interface
    const newUser: UserProfile = {
      identity,
      accountType: data.accountType,
      name: data.name || data.company,
      username: data.username,
      company: data.company,
      email: data.corpEmail,
      sustainabilityScore: 40 + Math.floor(Math.random() * 20),
      level: 1,
      impactKg: 0,
      streakDays: 1,
      tasksCompleted: 0,
      xp: 0,
      credits: 0,
      badges: ['Yeni Üye']
    };

    users[identity] = { ...newUser, password: data.password };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

    return { success: true, user: newUser };
  },

  async login(data: any): Promise<{ success: boolean; user?: UserProfile; error?: string }> {
    await new Promise(r => setTimeout(r, 800));
    
    const users = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const identity = data.accountType === 'corporate' 
      ? `corp:${data.company.toLowerCase()}` 
      : `user:${data.username.toLowerCase()}`;

    const stored = users[identity];
    if (stored && stored.password === data.password) {
      const { password, ...userProfile } = stored;
      return { success: true, user: userProfile as UserProfile };
    }

    return { success: false, error: 'Hatalı kullanıcı adı veya şifre.' };
  },

  async submitContact(data: { name: string; email: string; message: string }): Promise<{ success: boolean }> {
    await new Promise(r => setTimeout(r, 1000));
    console.log('Contact message received:', data);
    return { success: true };
  }
};
