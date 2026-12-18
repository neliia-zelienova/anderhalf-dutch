import { Language } from "./word.js";

export enum UserRole {
    USER = 'user',
    ADMIN = 'admin'
}

export interface UserSettings {
  timezone: string;
  language: Language;
  dailyLimit?: number;
  minNewPerDay?: number;
  leechThreshold?: number;
}

export interface User {
  id: string;
  email: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  role: UserRole;
  settings?: UserSettings;
}