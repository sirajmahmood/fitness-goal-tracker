export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export type GoalType =
  | 'lose_weight'
  | 'build_strength'
  | 'improve_endurance'
  | 'stay_active'
  | 'general_fitness';

export type GoalUnit =
  | 'workouts_per_week'
  | 'minutes_per_week'
  | 'pounds'
  | 'miles';

export type Goal = {
  id: string;
  userId: string;
  title: string;
  type: GoalType;
  targetValue: number;
  unit: GoalUnit;
  startDate: string;
  targetDate: string;
  notes?: string;
  createdAt: string;
};

export type ActivityType =
  | 'walking'
  | 'running'
  | 'strength_training'
  | 'yoga'
  | 'hiit'
  | 'stretching'
  | 'other';

export type Intensity = 'light' | 'moderate' | 'hard';
export type Mood = 'energized' | 'good' | 'tired' | 'proud' | 'neutral';

export type ProgressLog = {
  id: string;
  userId: string;
  goalId: string;
  date: string;
  workoutTitle: string;
  activityType: ActivityType;
  duration: number;
  intensity: Intensity;
  mood: Mood;
  notes?: string;
  createdAt: string;
};

export type Nudge = {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
  logId?: string;
};

export type StreakBadge = {
  label: string;
  days: number;
  color: string;
};

export type WeeklyStats = {
  workoutsThisWeek: number;
  minutesThisWeek: number;
  progressPercent: number;
};
