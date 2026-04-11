import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Goal, ActivityType, Intensity, Mood } from '../types';
import { useProgressLogs } from '../hooks/useProgressLogs';
import { useStreak } from '../hooks/useStreak';
import { useNudges } from '../hooks/useNudges';
import { todayString } from '../utils/dateUtils';

const activities: { value: ActivityType; label: string; icon: string }[] = [
  { value: 'walking', label: 'Walking', icon: '🚶' },
  { value: 'running', label: 'Running', icon: '🏃' },
  { value: 'strength_training', label: 'Strength Training', icon: '💪' },
  { value: 'yoga', label: 'Yoga', icon: '🧘' },
  { value: 'hiit', label: 'HIIT', icon: '🔥' },
  { value: 'stretching', label: 'Stretching', icon: '🤸' },
  { value: 'other', label: 'Other', icon: '⚡' },
];

const intensities: { value: Intensity; label: string; color: string }[] = [
  { value: 'light', label: 'Light', color: 'bg-green-100 text-green-700 border-green-200' },
  { value: 'moderate', label: 'Moderate', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { value: 'hard', label: 'Hard', color: 'bg-red-100 text-red-700 border-red-200' },
];

const moods: { value: Mood; label: string; emoji: string }[] = [
  { value: 'energized', label: 'Energized', emoji: '⚡' },
  { value: 'good', label: 'Good', emoji: '😊' },
  { value: 'tired', label: 'Tired', emoji: '😴' },
  { value: 'proud', label: 'Proud', emoji: '🏆' },
  { value: 'neutral', label: 'Neutral', emoji: '😐' },
];

interface Props {
  user: User;
  goal: Goal | null;
}

export default function ProgressLogScreen({ user, goal }: Props) {
  const navigate = useNavigate();
  const { logs, addLog, getWeeklyStats } = useProgressLogs(user.id);
  const { current: streak } = useStreak(logs);
  const { generateNudge } = useNudges(user.id);
  const [success, setSuccess] = useState(false);
  const [nudgeText, setNudgeText] = useState('');

  const [form, setForm] = useState({
    workoutTitle: '',
    activityType: 'strength_training' as ActivityType,
    duration: '',
    intensity: 'moderate' as Intensity,
    mood: 'good' as Mood,
    notes: '',
    date: todayString(),
  });

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal) { navigate('/goal/new'); return; }

    const log = addLog({ ...form, duration: Number(form.duration) }, goal.id, user.id);

    const weeklyStats = getWeeklyStats(goal.targetValue, goal.unit);
    const nudge = generateNudge(user, goal, log, { streak: streak + 1, progressPercent: weeklyStats.progressPercent });
    setNudgeText(nudge.text);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center space-y-4">
          <div className="text-5xl mb-2">🎉</div>
          <h2 className="text-2xl font-black text-slate-800">Workout Logged!</h2>
          <div className="bg-gradient-to-br from-brand-600 to-brand-700 rounded-2xl p-5 text-white text-left">
            <div className="flex items-center gap-2 mb-2">
              <span>⚡</span>
              <span className="text-xs font-semibold text-brand-100 uppercase tracking-widest">Your Nudge</span>
            </div>
            <p className="font-medium leading-relaxed">{nudgeText}</p>
          </div>
          <button onClick={() => navigate('/dashboard')} className="btn-primary w-full">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-8">
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-700">
            ← Back
          </button>
          <h1 className="font-bold text-slate-800">Log Workout</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-5">
        <form onSubmit={handleSubmit} className="card space-y-5">
          <div>
            <label className="label">Workout Title</label>
            <input className="input" placeholder="e.g. Morning Run, Chest Day..." value={form.workoutTitle} onChange={(e) => update('workoutTitle', e.target.value)} required />
          </div>

          <div>
            <label className="label">Activity Type</label>
            <div className="grid grid-cols-4 gap-2">
              {activities.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => update('activityType', a.value)}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-xs font-medium transition-all duration-150 ${form.activityType === a.value ? 'bg-brand-50 border-brand-300 text-brand-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  <span className="text-xl">{a.icon}</span>
                  <span className="text-center leading-tight">{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Duration (minutes)</label>
              <input className="input" type="number" min="1" max="300" placeholder="30" value={form.duration} onChange={(e) => update('duration', e.target.value)} required />
            </div>
            <div>
              <label className="label">Date</label>
              <input className="input" type="date" value={form.date} onChange={(e) => update('date', e.target.value)} required />
            </div>
          </div>

          <div>
            <label className="label">Intensity</label>
            <div className="flex gap-2">
              {intensities.map((i) => (
                <button
                  key={i.value}
                  type="button"
                  onClick={() => update('intensity', i.value)}
                  className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-150 ${form.intensity === i.value ? i.color + ' ring-2 ring-offset-1 ring-current' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                >
                  {i.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Mood After Workout</label>
            <div className="flex gap-2 flex-wrap">
              {moods.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => update('mood', m.value)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all duration-150 ${form.mood === m.value ? 'bg-brand-50 border-brand-300 text-brand-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  <span>{m.emoji}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Notes <span className="text-slate-400 font-normal">(optional)</span></label>
            <textarea className="input resize-none" rows={2} placeholder="How did it feel? Anything notable?" value={form.notes} onChange={(e) => update('notes', e.target.value)} />
          </div>

          <button type="submit" className="btn-primary w-full">
            Save Workout
          </button>
        </form>
      </div>
    </div>
  );
}
