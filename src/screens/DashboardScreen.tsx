import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Goal } from '../types';
import { useProgressLogs } from '../hooks/useProgressLogs';
import { useStreak } from '../hooks/useStreak';
import { useNudges } from '../hooks/useNudges';
import { nudgeService } from '../services/nudgeService';
import StatsCard from '../components/StatsCard';
import ProgressBar from '../components/ProgressBar';
import NudgeCard from '../components/NudgeCard';
import ActivityItem from '../components/ActivityItem';
import { formatDisplay, todayString } from '../utils/dateUtils';
import { getStreakBadge } from '../utils/streakUtils';

interface Props {
  user: User;
  goal: Goal | null;
  onLogout: () => void;
}

export default function DashboardScreen({ user, goal, onLogout }: Props) {
  const navigate = useNavigate();
  const { logs, getWeeklyStats } = useProgressLogs(user.id);
  const { current: currentStreak, longest: longestStreak } = useStreak(logs);
  const { latestNudge } = useNudges(user.id);

  const weeklyStats = useMemo(
    () => goal ? getWeeklyStats(goal.targetValue, goal.unit) : { workoutsThisWeek: 0, minutesThisWeek: 0, progressPercent: 0 },
    [logs, goal]
  );

  const dashboardNudgeText = useMemo(() => {
    if (latestNudge) return latestNudge.text;
    if (!goal) return `Welcome to Fit81, ${user.name.split(' ')[0]}! Set a goal and start your streak.`;
    return nudgeService.getDashboardNudge(user, goal, { ...weeklyStats, streak: currentStreak });
  }, [latestNudge, goal, user, currentStreak, weeklyStats]);

  const badge = getStreakBadge(currentStreak);
  const firstName = user.name.split(' ')[0];
  const recentLogs = logs.slice(0, 3);

  const goalTypeLabel: Record<string, string> = {
    lose_weight: 'Lose Weight', build_strength: 'Build Strength',
    improve_endurance: 'Improve Endurance', stay_active: 'Stay Active', general_fitness: 'General Fitness',
  };
  const unitLabel: Record<string, string> = {
    workouts_per_week: 'workouts/wk', minutes_per_week: 'min/wk', pounds: 'lbs', miles: 'mi',
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-sm">F</span>
            </div>
            <span className="font-black text-slate-800 text-lg">Fit<span className="text-brand-600">81</span></span>
          </div>
          <button onClick={onLogout} className="text-sm text-slate-500 hover:text-slate-700 font-medium">
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-5 space-y-5">
        {/* Welcome */}
        <div>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{formatDisplay(todayString())}</p>
          <h1 className="text-2xl font-black text-slate-800 mt-0.5">
            Hey, {firstName} 👋
          </h1>
          {badge && (
            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border mt-2 ${badge.color}`}>
              🔥 {badge.label} · {currentStreak} day streak
            </span>
          )}
        </div>

        {/* AI Nudge */}
        <NudgeCard text={dashboardNudgeText} timestamp={latestNudge?.timestamp} />

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatsCard label="Current Streak" value={`${currentStreak} day${currentStreak !== 1 ? 's' : ''}`} sub={`Best: ${longestStreak}`} icon="🔥" accent="bg-orange-50 text-orange-500" />
          <StatsCard label="Weekly Progress" value={`${Math.round(weeklyStats.progressPercent)}%`} sub="toward weekly goal" icon="📈" accent="bg-green-50 text-green-600" />
          <StatsCard label="Workouts This Week" value={weeklyStats.workoutsThisWeek} sub="sessions logged" icon="💪" accent="bg-brand-50 text-brand-600" />
          <StatsCard label="Minutes This Week" value={weeklyStats.minutesThisWeek} sub="total active minutes" icon="⏱" accent="bg-purple-50 text-purple-600" />
        </div>

        {/* Goal Progress */}
        {goal && (
          <div className="card">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-0.5">Active Goal</p>
                <h3 className="font-bold text-slate-800">{goal.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{goalTypeLabel[goal.type]} · Target: {goal.targetValue} {unitLabel[goal.unit]}</p>
              </div>
              <button onClick={() => navigate(`/goal/${goal.id}`)} className="text-xs text-brand-600 font-semibold hover:underline ml-3">
                View
              </button>
            </div>
            <ProgressBar percent={weeklyStats.progressPercent} label="This Week" />
            <p className="text-xs text-slate-400 mt-2">
              {weeklyStats.progressPercent < 100
                ? `${goal.targetValue - weeklyStats.workoutsThisWeek > 0 ? goal.targetValue - weeklyStats.workoutsThisWeek : 0} more ${unitLabel[goal.unit]} to hit your weekly goal`
                : '✅ Weekly goal crushed. Keep the streak alive!'}
            </p>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => navigate('/progress/new')}
            className="card flex flex-col items-center gap-2 py-4 hover:bg-brand-50 hover:border-brand-100 transition-colors cursor-pointer text-center"
          >
            <span className="text-2xl">➕</span>
            <span className="text-xs font-semibold text-slate-600">Log Progress</span>
          </button>
          <button
            onClick={() => goal ? navigate(`/goal/${goal.id}`) : navigate('/goal/new')}
            className="card flex flex-col items-center gap-2 py-4 hover:bg-slate-50 transition-colors cursor-pointer text-center"
          >
            <span className="text-2xl">🎯</span>
            <span className="text-xs font-semibold text-slate-600">{goal ? 'View Goal' : 'Set Goal'}</span>
          </button>
          <button
            onClick={() => goal ? navigate(`/goal/${goal.id}`) : navigate('/goal/new')}
            className="card flex flex-col items-center gap-2 py-4 hover:bg-slate-50 transition-colors cursor-pointer text-center"
          >
            <span className="text-2xl">✏️</span>
            <span className="text-xs font-semibold text-slate-600">Edit Goal</span>
          </button>
        </div>

        {/* Recent Activity */}
        {recentLogs.length > 0 && (
          <div className="card">
            <h3 className="font-bold text-slate-800 mb-1">Recent Activity</h3>
            <p className="text-xs text-slate-400 mb-3">Your last {recentLogs.length} session{recentLogs.length !== 1 ? 's' : ''}</p>
            {recentLogs.map((log) => <ActivityItem key={log.id} log={log} />)}
          </div>
        )}

        {recentLogs.length === 0 && (
          <div className="card text-center py-8">
            <p className="text-3xl mb-2">🏃</p>
            <p className="font-semibold text-slate-700">No workouts logged yet</p>
            <p className="text-sm text-slate-400 mt-1">Log your first session to start your streak.</p>
            <button onClick={() => navigate('/progress/new')} className="btn-primary mt-4">
              Log Your First Workout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
