import { ProgressLog, ActivityType, Mood } from '../types';
import { formatShort } from '../utils/dateUtils';

const activityIcons: Record<ActivityType, string> = {
  walking: '🚶',
  running: '🏃',
  strength_training: '💪',
  yoga: '🧘',
  hiit: '🔥',
  stretching: '🤸',
  other: '⚡',
};

const moodEmoji: Record<Mood, string> = {
  energized: '⚡',
  good: '😊',
  tired: '😴',
  proud: '🏆',
  neutral: '😐',
};

const activityLabel: Record<ActivityType, string> = {
  walking: 'Walking',
  running: 'Running',
  strength_training: 'Strength',
  yoga: 'Yoga',
  hiit: 'HIIT',
  stretching: 'Stretching',
  other: 'Workout',
};

interface Props {
  log: ProgressLog;
}

export default function ActivityItem({ log }: Props) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0">
      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
        {activityIcons[log.activityType]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-slate-800 text-sm truncate">{log.workoutTitle || activityLabel[log.activityType]}</p>
        <p className="text-xs text-slate-400">
          {activityLabel[log.activityType]} · {log.duration} min · {log.intensity}
        </p>
      </div>
      <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
        <span className="text-sm">{moodEmoji[log.mood]}</span>
        <span className="text-xs text-slate-400">{formatShort(log.date)}</span>
      </div>
    </div>
  );
}
