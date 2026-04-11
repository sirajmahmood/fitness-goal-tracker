import { useState, useCallback } from 'react';
import { Nudge, User, Goal, ProgressLog } from '../types';
import { storageService } from '../services/storageService';
import { nudgeService } from '../services/nudgeService';
import { v4 as uuidv4 } from 'uuid';

export function useNudges(userId: string | undefined) {
  const [nudges, setNudges] = useState<Nudge[]>(() =>
    userId ? storageService.getNudges(userId) : []
  );

  const generateNudge = useCallback((
    user: User,
    goal: Goal,
    latestLog: ProgressLog,
    stats: { streak: number; progressPercent: number }
  ): Nudge => {
    const text = nudgeService.getMotivationalNudge(user, goal, latestLog, stats);
    const nudge: Nudge = {
      id: uuidv4(),
      userId: user.id,
      text,
      timestamp: new Date().toISOString(),
      logId: latestLog.id,
    };
    storageService.addNudge(nudge);
    setNudges((prev) => [nudge, ...prev]);
    return nudge;
  }, []);

  const latestNudge = nudges[0] || null;

  return { nudges, latestNudge, generateNudge };
}
