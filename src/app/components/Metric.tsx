import type { ReactNode } from 'react'

export function Metric({ icon, label, value, note, warn }: { icon: ReactNode; label: string; value: string; note: string; warn?: boolean }) {
  return <div className="card p-5"><div className="flex items-start justify-between"><div className={`grid size-10 place-items-center rounded-xl ${warn ? 'bg-[#f3e9e7] text-[#9a625b]' : 'bg-[#e9eff3] text-[#5d788f]'}`}>{icon}</div><span className="text-[10px] text-[#9aa2a8]">Este trimestre</span></div><p className="mt-5 text-[11px] font-medium text-[#7d8890]">{label}</p><div className="mt-1 flex items-end justify-between"><p className="text-3xl font-semibold tracking-[-.04em]">{value}</p><p className="mb-1 text-[10px] text-[#8b959d]">{note}</p></div></div>
}
