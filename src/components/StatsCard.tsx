interface Props {
  label: string;
  value: string | number;
  sub?: string;
  icon?: string;
  accent?: string;
}

export default function StatsCard({ label, value, sub, icon, accent = 'bg-brand-50 text-brand-600' }: Props) {
  return (
    <div className="card flex flex-col gap-1">
      {icon && (
        <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-1 ${accent}`}>
          {icon}
        </span>
      )}
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      {sub && <p className="text-xs text-slate-400">{sub}</p>}
    </div>
  );
}
