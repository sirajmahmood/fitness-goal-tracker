import { User, Goal, ProgressLog, Nudge } from '../types';

const KEYS = {
  USER: 'fit81_user',
  GOAL: 'fit81_goal',
  LOGS: 'fit81_logs',
  NUDGES: 'fit81_nudges',
  USERS_DB: 'fit81_users_db',
};

export const storageService = {
  // Auth
  getUser: (): User | null => {
    const raw = localStorage.getItem(KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  },
  setUser: (user: User) => localStorage.setItem(KEYS.USER, JSON.stringify(user)),
  clearUser: () => localStorage.removeItem(KEYS.USER),

  // Users DB (mock)
  getUsersDb: (): Record<string, { password: string; user: User }> => {
    const raw = localStorage.getItem(KEYS.USERS_DB);
    return raw ? JSON.parse(raw) : {};
  },
  saveToUsersDb: (email: string, password: string, user: User) => {
    const db = storageService.getUsersDb();
    db[email] = { password, user };
    localStorage.setItem(KEYS.USERS_DB, JSON.stringify(db));
  },

  // Goal
  getGoal: (userId: string): Goal | null => {
    const raw = localStorage.getItem(KEYS.GOAL + '_' + userId);
    return raw ? JSON.parse(raw) : null;
  },
  setGoal: (goal: Goal) =>
    localStorage.setItem(KEYS.GOAL + '_' + goal.userId, JSON.stringify(goal)),
  clearGoal: (userId: string) => localStorage.removeItem(KEYS.GOAL + '_' + userId),

  // Logs
  getLogs: (userId: string): ProgressLog[] => {
    const raw = localStorage.getItem(KEYS.LOGS + '_' + userId);
    return raw ? JSON.parse(raw) : [];
  },
  saveLogs: (userId: string, logs: ProgressLog[]) =>
    localStorage.setItem(KEYS.LOGS + '_' + userId, JSON.stringify(logs)),
  addLog: (log: ProgressLog) => {
    const logs = storageService.getLogs(log.userId);
    logs.unshift(log);
    storageService.saveLogs(log.userId, logs);
  },

  // Nudges
  getNudges: (userId: string): Nudge[] => {
    const raw = localStorage.getItem(KEYS.NUDGES + '_' + userId);
    return raw ? JSON.parse(raw) : [];
  },
  saveNudges: (userId: string, nudges: Nudge[]) =>
    localStorage.setItem(KEYS.NUDGES + '_' + userId, JSON.stringify(nudges)),
  addNudge: (nudge: Nudge) => {
    const nudges = storageService.getNudges(nudge.userId);
    nudges.unshift(nudge);
    storageService.saveNudges(nudge.userId, nudges.slice(0, 50));
  },
};
