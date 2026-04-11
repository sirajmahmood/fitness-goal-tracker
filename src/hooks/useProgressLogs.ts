import { useState, useCallback } from 'react';
import { ProgressLog, ActivityType, Intensity, Mood } from '../types';
import { storageService } from '../services/storageService';
import { v4 as uuidv4 } from 'uuid';
import { isThisWeek, todayString } from '../utils/dateUtils';

export function useProgressLogs(userId: string | undefined) {
  const [logs, setLogs] = useState<ProgressLog[]>(() =>
    userId ? storageService.getLogs(userId) : []
  );

  const addLog = useCallback((
    data: {
      workoutTitle: string;
      activityType: ActivityType;
      duration: number;
      intensity: Intensity;
      mood: Mood;
      notes?: string;
      date?: string;
    },
    goalId: string,
    uid: string
  ): ProgressLog => {
    const log: ProgressLog = {
      id: uuidv4(),
      userId: uid,
      goalId,
      date: data.date || todayString(),
      workoutTitle: data.workoutTitle,
      activityType: data.activityType,
      duration: data.duration,
      intensity: data.intensity,
      mood: data.mood,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    };
    storageService.addLog(log);
    setLogs((prev) => [log, ...prev]);
    return log;
  }, []);

  const getWeeklyStats = useCallback((targetValue: number, unit: string) => {
    const weekLogs = logs.filter((l) => isThisWeek(l.date));
    const workoutsThisWeek = weekLogs.length;
    const minutesThisWeek = weekLogs.reduce((sum, l) => sum + l.duration, 0);

    let progressPercent = 0;
    if (unit === 'workouts_per_week') {
      progressPercent = Math.min(100, (workoutsThisWeek / targetValue) * 100);
    } else if (unit === 'minutes_per_week') {
      progressPercent = Math.min(100, (minutesThisWeek / targetValue) * 100);
    } else {
      progressPercent = Math.min(100, (logs.length / Math.max(1, targetValue)) * 100);
    }

    return { workoutsThisWeek, minutesThisWeek, progressPercent };
  }, [logs]);

  const refreshLogs = useCallback((uid: string) => {
    setLogs(storageService.getLogs(uid));
  }, []);

  return { logs, addLog, getWeeklyStats, refreshLogs };
}
