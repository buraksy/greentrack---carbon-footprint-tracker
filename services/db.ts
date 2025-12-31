
import { UserProfile } from '../types';

const DELAY = 400; // Slightly faster for better UX

class MockDatabase {
  private prefix = 'gt_db_';

  private async wait() {
    return new Promise(resolve => setTimeout(resolve, DELAY));
  }

  private getTable<T>(name: string): T[] {
    const data = localStorage.getItem(this.prefix + name);
    return data ? JSON.parse(data) : [];
  }

  private setTable<T>(name: string, data: T[]) {
    localStorage.setItem(this.prefix + name, JSON.stringify(data));
  }

  // Users Table Operations
  async findUser(identity: string): Promise<UserProfile | null> {
    await this.wait();
    const users = this.getTable<UserProfile & { password?: string }>('users');
    return users.find(u => u.identity === identity) || null;
  }

  async saveUser(user: UserProfile & { password?: string }): Promise<void> {
    await this.wait();
    const users = this.getTable<UserProfile & { password?: string }>('users');
    const index = users.findIndex(u => u.identity === user.identity);
    if (index >= 0) {
      users[index] = { ...users[index], ...user };
    } else {
      users.push(user);
    }
    this.setTable('users', users);
  }

  async logActivity(identity: string, activity: string) {
    await this.wait();
    const logs = this.getTable<any>('logs');
    logs.push({ identity, activity, timestamp: new Date().toISOString() });
    this.setTable('logs', logs);
  }
}

export const db = new MockDatabase();
