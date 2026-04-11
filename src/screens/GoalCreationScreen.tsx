import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoalType, GoalUnit } from '../types';
import { useGoal } from '../hooks/useGoal';
import { todayString } from '../utils/dateUtils';

const goalTypes: { value: GoalType; label: string }[] = [
  { value: 'lose_weight', label: 'Lose Weight' },
  { value: 'build_strength', label: 'Build Strength' },
  { value: 'improve_endurance', label: 'Improve Endurance' },
  { value: 'stay_active', label: 'Stay Active' },
  { value: 'general_fitness', label: 'General Fitness' },
];

const units: { value: GoalUnit; label: string }[] = [
  { value: 'workouts_per_week', label: 'workouts per week' },
  { value: 'minutes_per_week', label: 'minutes per week' },
  { value: 'pounds', label: 'pounds' },
  { value: 'miles', label: 'miles' },
];

interface Props {
  userId: string;
}

export default function GoalCreationScreen({ userId }: Props) {
  const navigate = useNavigate();
  const { saveGoal, createDemoGoal } = useGoal(userId);

  const threeMonthsLater = new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    title: '',
    type: 'general_fitness' as GoalType,
    targetValue: '',
    unit: 'workouts_per_week' as GoalUnit,
    startDate: todayString(),
    targetDate: threeMonthsLater,
    notes: '',
  });

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveGoal({ ...form, targetValue: Number(form.targetValue) }, userId);
    navigate('/dashboard');
  };

  const handleSkip = () => {
    createDemoGoal(userId);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-slate-800">Set Your Goal</h1>
          <p className="text-slate-500 text-sm mt-1">Define what you are working toward. You can always change it.</p>
        </div>

        <form onSubmit={handleSave} className="card space-y-5">
          <div>
            <label className="label">Goal Title</label>
            <input className="input" placeholder="e.g. Run 5K without stopping" value={form.title} onChange={(e) => update('title', e.target.value)} required />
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
              <input className="input" type="number" min="1" placeholder="e.g. 4" value={form.targetValue} onChange={(e) => update('targetValue', e.target.value)} required />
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
            <label className="label">Notes <span className="text-slate-400 font-normal">(optional)</span></label>
            <textarea className="input resize-none" rows={2} placeholder="Why does this goal matter to you?" value={form.notes} onChange={(e) => update('notes', e.target.value)} />
          </div>

          <div className="flex gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1">Save Goal</button>
            <button type="button" onClick={handleSkip} className="btn-secondary">Skip with Demo</button>
          </div>
        </form>
      </div>
    </div>
  );
}
