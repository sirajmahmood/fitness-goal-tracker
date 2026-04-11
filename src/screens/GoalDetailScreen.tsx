import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Goal, GoalType, GoalUnit } from '../types';
import { useGoal } from '../hooks/useGoal';
import { useProgressLogs } from '../hooks/useProgressLogs';
import ProgressBar from '../components/ProgressBar';
import { formatShort, daysBetween, todayString } from '../utils/dateUtils';

const goalTypeLabel: Record<GoalType, string> = {
  lose_weight: 'Lose Weight', build_strength: 'Build Strength',
  improve_endurance: 'Improve Endurance', stay_active: 'Stay Active', general_fitness: 'General Fitness',
};
const unitLabel: Record<GoalUnit, string> = {
  workouts_per_week: 'workouts/wk', minutes_per_week: 'min/wk', pounds: 'lbs', miles: 'mi',
};
const goalTypes: { value: GoalType; label: string }[] = [
  { value: 'lose_weight', label: 'Lose Weight' }, { value: 'build_strength', label: 'Build Strength' },
  { value: 'improve_endurance', label: 'Improve Endurance' }, { value: 'stay_active', label: 'Stay Active' },
  { value: 'general_fitness', label: 'General Fitness' },
];
const units: { value: GoalUnit; label: string }[] = [
  { value: 'workouts_per_week', label: 'workouts per week' }, { value: 'minutes_per_week', label: 'minutes per week' },
  { value: 'pounds', label: 'pounds' }, { value: 'miles', label: 'miles' },
];

interface Props {
  user: User;
  goal: Goal;
}

export default function GoalDetailScreen({ user, goal }: Props) {
  const navigate = useNavigate();
  const { updateGoal, deleteGoal } = useGoal(user.id);
  const { logs, getWeeklyStats } = useProgressLogs(user.id);
  const [editing, setEditing] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [form, setForm] = useState({
    title: goal.title, type: goal.type, targetValue: String(goal.targetValue),
    unit: goal.unit, startDate: goal.startDate, targetDate: goal.targetDate, notes: goal.notes || '',
  });

  const weeklyStats = getWeeklyStats(goal.targetValue, goal.unit);
  const goalLogs = logs.filter((l) => l.goalId === goal.id);
  const daysRemaining = daysBetween(todayString(), goal.targetDate);
  const totalDays = daysBetween(goal.startDate, goal.targetDate);
  const timePercent = Math.min(100, (daysBetween(goal.startDate, todayString()) / Math.max(1, totalDays)) * 100);

  const avgPerWeek = goalLogs.length > 0
    ? (goalLogs.length / Math.max(1, Math.ceil(daysBetween(goal.startDate, todayString()) / 7))).toFixed(1)
    : '0';

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateGoal({ ...form, targetValue: Number(form.targetValue) });
    setEditing(false);
  };

  const handleDelete = () => {
    deleteGoal(user.id);
    navigate('/goal/new');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-8">
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-slate-700">← Back</button>
          <h1 className="font-bold text-slate-800">Goal Detail</h1>
          <button onClick={() => setEditing(!editing)} className="ml-auto text-brand-600 text-sm font-semibold">
            {editing ? 'Cancel' : 'Edit'}
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-5 space-y-4">
        {!editing ? (
          <>
            <div className="card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">{goalTypeLabel[goal.type]}</p>
                  <h2 className="text-xl font-black text-slate-800">{goal.title}</h2>
                </div>
              </div>
              {goal.notes && <p className="text-sm text-slate-500 bg-slate-50 rounded-xl p-3 mt-2">{goal.notes}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="card"><p className="text-2xl font-bold text-slate-800">{goal.targetValue}</p><p className="text-sm text-slate-500 mt-0.5">{unitLabel[goal.unit]}</p></div>
              <div className="card"><p className="text-2xl font-bold text-slate-800">{goalLogs.length}</p><p className="text-sm text-slate-500 mt-0.5">total sessions</p></div>
              <div className="card"><p className="text-2xl font-bold text-slate-800">{avgPerWeek}</p><p className="text-sm text-slate-500 mt-0.5">avg per week</p></div>
              <div className="card"><p className="text-2xl font-bold text-slate-800">{daysRemaining}</p><p className="text-sm text-slate-500 mt-0.5">days remaining</p></div>
            </div>

            <div className="card space-y-3">
              <ProgressBar percent={weeklyStats.progressPercent} label="This Week's Progress" />
              <ProgressBar percent={timePercent} label="Time Elapsed" color="bg-slate-400" />
            </div>

            <div className="card">
              <p className="text-sm font-semibold text-slate-600 mb-2">Timeline</p>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Start: {formatShort(goal.startDate)}</span>
                <span>Target: {formatShort(goal.targetDate)}</span>
              </div>
            </div>

            <button onClick={() => setShowDelete(true)} className="btn-danger w-full">
              Delete Goal
            </button>

            {showDelete && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
                <div className="card max-w-sm w-full">
                  <h3 className="font-bold text-slate-800 mb-2">Delete this goal?</h3>
                  <p className="text-sm text-slate-500 mb-4">This will remove your goal. Your progress logs will remain.</p>
                  <div className="flex gap-3">
                    <button onClick={handleDelete} className="btn-danger flex-1">Yes, Delete</button>
                    <button onClick={() => setShowDelete(false)} className="btn-secondary flex-1">Cancel</button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <form onSubmit={handleSave} className="card space-y-4">
            <div>
              <label className="label">Goal Title</label>
              <input className="input" value={form.title} onChange={(e) => update('title', e.target.value)} required />
            </div>
            <div>
              <label className="label">Goal Type</label>
              <select className="input" value={form.type} onChange={(e) => update('type', e.target.value as GoalType)}>
                {goalTypes.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Target Value</label>
                <input className="input" type="number" min="1" value={form.targetValue} onChange={(e) => update('targetValue', e.target.value)} required />
              </div>
              <div>
                <label className="label">Unit</label>
                <select className="input" value={form.unit} onChange={(e) => update('unit', e.target.value as GoalUnit)}>
                  {units.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Start Date</label>
                <input className="input" type="date" value={form.startDate} onChange={(e) => update('startDate', e.target.value)} required />
              </div>
              <div>
                <label className="label">Target Date</label>
                <input className="input" type="date" value={form.targetDate} onChange={(e) => update('targetDate', e.target.value)} required />
              </div>
            </div>
            <div>
              <label className="label">Notes</label>
              <textarea className="input resize-none" rows={2} value={form.notes} onChange={(e) => update('notes', e.target.value)} />
            </div>
            <button type="submit" className="btn-primary w-full">Save Changes</button>
          </form>
        )}
      </div>
    </div>
  );
}
