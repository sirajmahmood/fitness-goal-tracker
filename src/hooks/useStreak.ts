import { useMemo } from 'react';
import { ProgressLog } from '../types';
import { computeStreak } from '../utils/streakUtils';

export function useStreak(logs: ProgressLog[]) {
  return useMemo(() => computeStreak(logs), [logs]);
}
