interface Props {
  text: string;
  timestamp?: string;
}

export default function NudgeCard({ text, timestamp }: Props) {
  return (
    <div className="relative bg-gradient-to-br from-brand-600 to-brand-700 rounded-2xl p-5 text-white shadow-lg overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-6 -translate-x-4" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">⚡</span>
          <span className="text-xs font-semibold text-brand-100 uppercase tracking-widest">Today's AI Nudge</span>
        </div>
        <p className="text-base font-medium leading-relaxed">{text}</p>
        {timestamp && (
          <p className="text-xs text-brand-200 mt-3">
            {new Date(timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </p>
        )}
      </div>
    </div>
  );
}
