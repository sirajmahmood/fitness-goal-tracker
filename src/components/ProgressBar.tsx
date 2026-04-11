interface Props {
  percent: number;
  label?: string;
  color?: string;
}

export default function ProgressBar({ percent, label, color = 'bg-brand-500' }: Props) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-sm mb-1.5">
          <span className="text-slate-600 font-medium">{label}</span>
          <span className="text-slate-500 font-semibold">{Math.round(clamped)}%</span>
        </div>
      )}
      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
        <div
          className={`${color} h-full rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
