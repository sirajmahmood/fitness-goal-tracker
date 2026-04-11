import { useState, useCallback } from 'react';
import { Goal, GoalType, GoalUnit } from '../types';
import { storageService } from '../services/storageService';
import { v4 as uuidv4 } from 'uuid';
import { todayString } from '../utils/dateUtils';

const DEMO_GOAL: Omit<Goal, 'id' | 'userId' | 'createdAt'> = {
  title: 'Build a Consistent Fitness Habit',
  type: 'general_fitness',
  targetValue: 4,
  unit: 'workouts_per_week',
  startDate: todayString(),
  targetDate: new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0],
  notes: 'Demo goal — edit it anytime.',
};

export function useGoal(userId: string | undefined) {
  const [goal, setGoalState] = useState<Goal | null>(() =>
    userId ? storageService.getGoal(userId) : null
  );

  const saveGoal = useCallback((data: Omit<Goal, 'id' | 'userId' | 'createdAt'>, uid: string) => {
    const newGoal: Goal = {
      ...data,
      id: uuidv4(),
      userId: uid,
      createdAt: new Date().toISOString(),
    };
    storageService.setGoal(newGoal);
    setGoalState(newGoal);
    return newGoal;
  }, []);

  const createDemoGoal = useCallback((uid: string) => {
    return saveGoal(DEMO_GOAL, uid);
  }, [saveGoal]);

  const updateGoal = useCallback((updates: Partial<Omit<Goal, 'id' | 'userId' | 'createdAt'>>) => {
    if (!goal) return;
    const updated = { ...goal, ...updates };
    storageService.setGoal(updated);
    setGoalState(updated);
  }, [goal]);

  const deleteGoal = useCallback((uid: string) => {
    storageService.clearGoal(uid);
    setGoalState(null);
  }, []);

  const refreshGoal = useCallback((uid: string) => {
    setGoalState(storageService.getGoal(uid));
  }, []);

  return { goal, saveGoal, createDemoGoal, updateGoal, deleteGoal, refreshGoal };
}
