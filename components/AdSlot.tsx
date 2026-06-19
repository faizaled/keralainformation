type Props = {
  label: string;
  className?: string;
};

export default function AdSlot({ label, className = "" }: Props) {
  return (
    <div
      className={`border border-dashed border-slate-300 bg-slate-50 rounded-2xl p-6 text-center text-sm text-slate-400 ${className}`}
    >
      {label}
    </div>
  );
}