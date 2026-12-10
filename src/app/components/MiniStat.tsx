export function MiniStat({ label, value }: { label: string; value: string }) {
  return <div className="card flex items-center justify-between p-4"><p className="text-xs text-[#77848d]">{label}</p><p className="text-xl font-semibold">{value}</p></div>
}
