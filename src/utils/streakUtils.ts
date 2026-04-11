import { ProgressLog } from '../types';
import { toDateString } from './dateUtils';

export function computeStreak(logs: ProgressLog[]): { current: number; longest: number } {
  if (!logs.length) return { current: 0, longest: 0 };

  const uniqueDays = [...new Set(logs.map((l) => l.date))].sort((a, b) =>
    b.localeCompare(a)
  );

  const today = toDateString(new Date());
  const yesterday = toDateString(new Date(Date.now() - 86400000));

  // Current streak
  let current = 0;
  let expected = uniqueDays[0] === today || uniqueDays[0] === yesterday ? uniqueDays[0] : null;

  if (expected) {
    for (const day of uniqueDays) {
      if (day === expected) {
        current++;
        const prev = new Date(expected);
        prev.setDate(prev.getDate() - 1);
        expected = toDateString(prev);
      } else {
        break;
      }
    }
  }

  // Longest streak
  let longest = 0;
  let run = 1;
  const sorted = [...uniqueDays].sort();
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    prev.setDate(prev.getDate() + 1);
    if (toDateString(prev) === sorted[i]) {
      run++;
    } else {
      longest = Math.max(longest, run);
      run = 1;
    }
  }
  longest = Math.max(longest, run);

  return { current, longest };
}

export function getStreakBadge(streak: number): { label: string; color: string } | null {
  if (streak >= 30) return { label: 'Elite Consistency', color: 'text-purple-600 bg-purple-50 border-purple-200' };
  if (streak >= 14) return { label: 'Locked In', color: 'text-blue-600 bg-blue-50 border-blue-200' };
  if (streak >= 7) return { label: 'Strong Habit', color: 'text-green-600 bg-green-50 border-green-200' };
  if (streak >= 3) return { label: 'Building Momentum', color: 'text-orange-600 bg-orange-50 border-orange-200' };
  return null;
}
